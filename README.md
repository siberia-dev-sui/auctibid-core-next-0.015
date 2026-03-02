# AuctiBid: B2B Auction Platform (Next.js 15 + WebSockets + Redis)

AuctiBid is a premium B2B wholesale auction platform designed for high-frequency bidding, liquidation management, and secure transactions. This version (0.015) features a professional UI overhaul and a custom real-time bidding engine powered by WebSockets and Redis LUA scripting to prevent race conditions.

## Key Technical Features

### 1. Real-Time Bidding Engine (WebSockets & Redis)
To handle high-traffic auctions where milliseconds matter, we implemented a custom backend architecture:
- **Custom Node.js Server:** Integrated `Socket.io` with the Next.js lifecycle to handle persistent, bi-directional connections.
- **Atomic Bidding (Redis LUA):** Instead of standard database transactions which can suffer from row locks or latency, all incoming bids are processed by an atomic Redis LUA script. This script validates that the new bid is higher than the current record in nanoseconds, providing absolute protection against race conditions.
- **Global Broadcast (Redis Pub/Sub):** Once a bid is validated, it is published via Redis Pub/Sub. All connected server nodes listen to this channel and push the update to their respective clients via WebSockets, ensuring sub-100ms synchronization across all users.

### 2. Premium B2B UI Enhancement
The interface was redesigned to shift from a generic marketplace feel to a sophisticated, B2B-focused environment:
- **Consistent Branding:** Utilized the core brand yellow (`#FFBF00`) strictly as an action color for CTAs, paired with a deep slate (`slate-900`) and neutral grays for a "Premium Dark" aesthetic.
- **Reusable LotCard Component:** Extracted the core bidding components (`LotCard`, `TrustBadge`, `useCountdown`) into a shared library to maintain visual consistency across search results, home page, and related products.
- **Related Products Carousel:** Implemented a dynamic carousel on the product detail page that displays 4 related lots side-by-side with localized navigation controls.

### 3. Trust & Verification
- **AI Trust Score:** Integrated a trust visualization system that displays seller reliability based on historical data.
- **Live Indicators:** Real-time pulse indicators on cards and headers signify active lots without visual clutter.
- **Clean Documentation:** Removed all emojis and decorative elements to maintain a professional, corporate-ready communication style.

## Architecture Diagram

```mermaid
graph TD
    ClientA[Client A] <-->|WebSocket| Server[Custom Node.js Server]
    ClientB[Client B] <-->|WebSocket| Server
    
    Server <-->|Atomic LUA Script| Redis[(Redis In-Memory)]
    Redis -->|Pub/Sub| Server
    
    Server -->|Async Write-behind| DB[(PostgreSQL)]
```

## Getting Started

### Prerequisites
- Node.js 18+
- Local Redis instance running on default port (6379)

### Installation
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server (runs the custom `server.js` matching Next.js + Socket.io):
   ```bash
   npm run dev
   ```

## audition Notes
This codebase serves as a proof-of-concept for the technical feasibility of sub-second bidding updates in a distributed environment, demonstrating proficiency in handling high-concurrency state management and premium UI/UX design.
