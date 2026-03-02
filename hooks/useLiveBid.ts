import { useState, useEffect } from 'react';
import { io, Socket } from 'socket.io-client';

let socket: Socket | null = null;

export function useLiveBid(lotId: number, initialBid: number) {
    const [currentBid, setCurrentBid] = useState(initialBid);
    const [bidError, setBidError] = useState<string | null>(null);

    useEffect(() => {
        // Only initialize the socket once globally on the client side
        if (!socket) {
            socket = io(window.location.origin);
        }

        // 1. Join the isolated "room" tracking this specific lot
        socket.emit('JOIN_LOT', lotId);

        // 2. Listen to absolute synchronization (if Redis memory differs on load)
        const handleSync = (data: any) => {
            if (data.lotId === lotId) setCurrentBid(data.amount);
        };

        // 3. Listen to live, atomic, broadcasted new winning bids
        const handleNewBid = (data: any) => {
            if (data.lotId === lotId) {
                setCurrentBid(data.amount);
                setBidError(null);
            }
        };

        // 4. Listen for rejections (e.g., race condition lost)
        const handleRejected = (data: any) => {
            if (data.lotId === lotId) {
                setBidError(data.message || "Bid rejected.");
                setCurrentBid(data.currentRecord);
            }
        };

        socket.on('SYNC_BID', handleSync);
        socket.on('NEW_HIGHEST_BID', handleNewBid);
        socket.on('BID_REJECTED', handleRejected);

        return () => {
            socket?.off('SYNC_BID', handleSync);
            socket?.off('NEW_HIGHEST_BID', handleNewBid);
            socket?.off('BID_REJECTED', handleRejected);
        };
    }, [lotId]);

    const placeBid = (amount: number, user: string = "Current User") => {
        if (socket && amount > currentBid) {
            setBidError(null);
            socket.emit("PLACE_BID", { lotId, amount, user });
        } else {
            setBidError("Minimum bid not met.");
        }
    };

    return { currentBid, bidError, placeBid };
}
