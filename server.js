const { createServer } = require("node:http");
const next = require("next");
const { Server } = require("socket.io");
const Redis = require("ioredis");

const dev = process.env.NODE_ENV !== "production";
const hostname = "localhost";
const port = process.env.PORT || 3000;

const app = next({ dev, hostname, port });
const handler = app.getRequestHandler();

app.prepare().then(() => {
    const httpServer = createServer(handler);

    // Initialize Socket.io
    const io = new Server(httpServer, {
        cors: {
            origin: "*", // allow all in dev
        },
    });

    // Initialize Redis Clients (Pub, Sub, and Execution)
    const redisPublisher = new Redis();
    const redisSubscriber = new Redis();
    const redisClient = new Redis();

    /**
     * EL ÁRBITRO ATÓMICO (LUA SCRIPT)
     * Ensures absolute protection against Race Conditions.
     * If two users bid at the exact same millisecond, Redis runs this in a single thread.
     * Only the legitimately highest bid is saved.
     */
    const LUA_PLACE_BID = `
    local current_bid = tonumber(redis.call("GET", KEYS[1]) or "0")
    local new_bid = tonumber(ARGV[1])
    if new_bid > current_bid then
      redis.call("SET", KEYS[1], new_bid)
      return new_bid -- Success
    else
      return current_bid -- Rejected: New bid is lower or equal
    end
  `;

    // Define the custom Redis command via IORedis
    redisClient.defineCommand("atomicPlaceBid", {
        numberOfKeys: 1,
        lua: LUA_PLACE_BID,
    });

    // Redis Pub/Sub: Subscribe to real-time broadcast channel
    redisSubscriber.subscribe("BID_UPDATES");
    redisSubscriber.on("message", (channel, message) => {
        if (channel === "BID_UPDATES") {
            const data = JSON.parse(message);
            // Broadcast this instantly to ALL connected WebSockets globally
            io.emit("NEW_HIGHEST_BID", data);
        }
    });

    io.on("connection", (socket) => {
        console.log(`[WebSocket] Client Connected: ${socket.id}`);

        // User joins the room for a specific lot
        socket.on("JOIN_LOT", async (lotId) => {
            socket.join(`lot_${lotId}`);

            // Attempt to retrieve the current cached bid if it exists in memory
            const cachedBid = await redisClient.get(`lot:${lotId}:bid`);
            if (cachedBid) {
                // Sync the client with the exact instantaneous value
                socket.emit("SYNC_BID", { lotId, amount: Number(cachedBid) });
            }
            console.log(`[WebSocket] User joined Lot: ${lotId}`);
        });

        // The core real-time Bidding Action
        socket.on("PLACE_BID", async (payload) => {
            const { lotId, amount, user } = payload;
            const key = `lot:${lotId}:bid`;

            try {
                // Execute the atomic LUA script in Redis RAM
                const result = Number(await redisClient.atomicPlaceBid(key, amount));

                if (result === amount) {
                    // 🎉 Success: The bid beat the record. Publish to Everyone!
                    const update = {
                        lotId,
                        amount,
                        user: user || "Anonymous",
                        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
                        isHighest: true
                    };

                    redisPublisher.publish("BID_UPDATES", JSON.stringify(update));
                    console.log(`✅ [Redis] Bid accepted: Lot ${lotId} @ €${amount} by ${user}`);
                } else {
                    // 🛑 Race Condition Caught: User was too slow, another bid beat them
                    socket.emit("BID_REJECTED", {
                        lotId,
                        message: "Your bid was too low or you were out-bid before it arrived!",
                        currentRecord: result
                    });
                    console.log(`❌ [Redis] Bid rejected (Race Condition Prevented): Lot ${lotId} @ €${amount}`);
                }
            } catch (err) {
                console.error("Redis Error:", err);
            }
        });

        socket.on("disconnect", () => {
            console.log(`[WebSocket] Client Disconnected: ${socket.id}`);
        });
    });

    httpServer.once("error", (err) => {
        console.error("Next.js Server Error:", err);
        process.exit(1);
    });

    httpServer.listen(port, () => {
        console.log(`> AuctiBid Real-Time MVP Ready on http://${hostname}:${port}`);
        console.log(`> Attached WebSocket & Redis Engine`);
    });
});
