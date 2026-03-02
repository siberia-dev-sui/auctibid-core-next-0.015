"use client"

import { useState, useRef } from "react"
import { useParams } from "next/navigation"
import { ArrowLeft, Clock, Shield, Users, TrendingUp, MapPin, ChevronLeft, ChevronRight } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { AuctiBidLogo } from "@/components/AuctiBidLogo"
import { products, Product } from "@/lib/data"
import { LotCard, useCountdown, TrustBadge } from "@/components/LotCard"
import { useLiveBid } from "@/hooks/useLiveBid"

interface Bid {
  id: number | string
  user: string
  amount: number
  time: string
  isHighest?: boolean
}

const seedBids = (basePrice: number): Bid[] => [
  { id: 1, user: "Buyer_***182", amount: +(basePrice - 5).toFixed(2), time: "8 mins ago" },
  { id: 2, user: "WholePro_***44", amount: +(basePrice - 15).toFixed(2), time: "22 mins ago" },
  { id: 3, user: "LiqTrader", amount: +(basePrice - 28).toFixed(2), time: "1h 14m ago" },
]

const fallbackProduct: Product = {
  id: 0,
  lotRef: "#0000",
  name: "Wholesale Auction Lot",
  description: "Full description for this lot will be shown here when data is loaded.",
  currentBid: 99.00,
  unitPrice: 1.00,
  units: 100,
  unitLabel: "unit",
  image: "https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&h=600&fit=crop",
  rating: 4.5,
  reviews: 32,
  seller: "Verified Seller",
  location: "Europe",
  countryFlag: "",
  trustScore: 90,
  category: "Wholesale Liquidations",
  endsAt: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
  totalBids: 10,
}

export default function ProductPage() {
  const params = useParams()
  const productId = Number(params.id)
  const product: Product = products.find((p) => p.id === productId) ?? fallbackProduct

  const { currentBid: liveBid, bidError, placeBid } = useLiveBid(product.id, product.currentBid)
  const [userBid, setUserBid] = useState(+(product.currentBid + 5).toFixed(2))
  const { display, urgent } = useCountdown(product.endsAt)

  const bids = seedBids(liveBid)

  const handleBidSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    placeBid(userBid)
    // Update input box to suggest next increment purely for UI convenience
    setUserBid(+(userBid + 5).toFixed(2))
  }

  const unitCount = product.units
  const liveUnitPrice = (liveBid / unitCount).toFixed(2)

  // Find related products (same category, exclude current)
  const relatedBase = products
    .filter(p => p.category === product.category && p.id !== product.id)

  // If not enough in category, fill from other lots
  const relatedProducts = relatedBase.length >= 4
    ? relatedBase.slice(0, 6)
    : [
      ...relatedBase,
      ...products.filter(p => p.id !== product.id && !relatedBase.find(r => r.id === p.id))
    ].slice(0, 6)

  const [carouselIndex, setCarouselIndex] = useState(0)
  const visibleCount = 4
  const canPrev = carouselIndex > 0
  const canNext = carouselIndex + visibleCount < relatedProducts.length
  const visibleProducts = relatedProducts.slice(carouselIndex, carouselIndex + visibleCount)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 flex flex-col">
      {/* Header */}
      <header className="bg-slate-900 text-white sticky top-0 z-50 border-b border-slate-800">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center h-12">
              <AuctiBidLogo className="h-full w-auto" color="white" />
            </Link>
            <div className="flex items-center gap-1.5 text-xs font-bold tracking-widest border border-red-600 text-red-400 px-3 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
              LIVE AUCTION
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8">
        <Link href="/" className="inline-flex items-center text-xs text-slate-400 hover:text-slate-700 mb-6 transition-colors gap-1.5 font-medium tracking-wide uppercase">
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Live Lots
        </Link>

        {/* --- Main Product Section --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16">
          {/* Left: Image + Description */}
          <div className="space-y-5">
            <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-slate-200 relative">
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full aspect-video object-cover"
                />
                <div className="absolute top-4 left-4 flex items-center gap-1.5 bg-black/75 text-white text-[10px] font-bold px-2.5 py-1.5 rounded-full tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
                  LIVE
                </div>
                <div className={`absolute top-4 right-4 flex items-center gap-1.5 text-xs font-mono font-bold px-3 py-1.5 rounded-lg ${urgent ? "bg-red-600 text-white" : "bg-slate-900/85 text-white"}`}>
                  <Clock className="w-3.5 h-3.5" />
                  {display}
                </div>
              </div>
            </div>

            <Card className="border-slate-200 shadow-sm">
              <CardContent className="p-6">
                <h3 className="text-sm font-bold text-slate-900 mb-3 tracking-tight">Lot Description</h3>
                <p className="text-slate-500 leading-relaxed text-sm">{product.description}</p>

                <div className="mt-5 pt-4 border-t border-slate-100 grid grid-cols-2 gap-3 text-sm">
                  <div className="bg-slate-50 rounded-lg p-3">
                    <div className="text-[10px] text-slate-400 uppercase tracking-widest mb-1">Quantity</div>
                    <div className="font-bold text-slate-800 text-sm">{product.units.toLocaleString()} {product.unitLabel}s</div>
                  </div>
                  <div className="bg-slate-50 rounded-lg p-3">
                    <div className="text-[10px] text-slate-400 uppercase tracking-widest mb-1">Category</div>
                    <div className="font-bold text-slate-800 text-sm">{product.category}</div>
                  </div>
                  <div className="bg-slate-50 rounded-lg p-3 col-span-2">
                    <div className="text-[10px] text-slate-400 uppercase tracking-widest mb-1">Location</div>
                    <div className="font-bold text-slate-800 text-sm flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      {product.location}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right: Bidding Interface */}
          <div className="space-y-5">
            {/* Title */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="font-mono text-[10px] text-slate-400 border border-slate-200 px-2 py-0.5 rounded">Lot {product.lotRef}</span>
                <span className="text-[10px] text-slate-400 border border-slate-200 px-2 py-0.5 rounded">{product.category}</span>
              </div>
              <h1 className="text-2xl font-black text-slate-900 leading-tight mb-3 tracking-tight">{product.name}</h1>
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Shield className="w-3.5 h-3.5 text-slate-400" />
                <span>Seller: <span className="font-semibold text-slate-700">{product.seller}</span></span>
                <span>·</span>
                <span>Trust Score: <span className="font-bold text-slate-700">{product.trustScore}%</span></span>
              </div>
            </div>

            {/* Auction Status card */}
            <Card className="overflow-hidden border-slate-200 shadow-sm">
              {/* Timer bar */}
              <div className={`px-5 py-3 flex items-center justify-between ${urgent ? "bg-red-600" : "bg-slate-900"} text-white`}>
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wide">
                  <Clock className="w-3.5 h-3.5" />
                  Time Remaining
                </div>
                <span className="font-mono text-lg font-black tracking-wider">{display}</span>
              </div>

              <CardContent className="p-5 bg-white">
                <div className="flex justify-between items-end mb-5">
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase tracking-widest font-medium mb-1">Current Bid</p>
                    <div className="text-4xl font-black text-slate-900 transition-colors animate-pulse-once">€{liveBid.toFixed(2)}</div>
                    <div className="text-xs font-semibold text-amber-600 mt-1">
                      €{liveUnitPrice} / {product.unitLabel} &nbsp;·&nbsp; {product.units} {product.unitLabel}s
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] text-slate-400 mb-1 uppercase tracking-widest">Total Bids</div>
                    <div className="inline-flex items-center gap-1.5 bg-slate-100 rounded-md px-3 py-1.5 font-bold text-slate-700 text-sm">
                      <TrendingUp className="w-3.5 h-3.5 text-slate-400" />
                      {product.totalBids + (liveBid > product.currentBid ? 1 : 0)}
                    </div>
                  </div>
                </div>

                <form onSubmit={handleBidSubmit} className="space-y-3">
                  <div>
                    <label htmlFor="bid-amount" className="block text-[10px] font-semibold text-slate-500 mb-2 uppercase tracking-widest">
                      Your Bid — Min. €{(liveBid + 5).toFixed(2)}
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">€</span>
                      <Input
                        id="bid-amount"
                        type="number"
                        min={liveBid + 5}
                        step="1"
                        value={userBid || ""}
                        onChange={(e) => setUserBid(Number(e.target.value))}
                        className="pl-8 text-lg py-6 font-mono font-bold border-slate-200 focus:border-slate-400"
                      />
                    </div>
                  </div>
                  <Button type="submit" className="w-full bg-[#FFBF00] hover:bg-[#E6AC00] text-black font-black text-base py-6 shadow-none transition-colors rounded-lg tracking-wide">
                    Confirm Bid — €{Number(userBid || 0).toFixed(2)}
                  </Button>

                  {bidError && (
                    <div className="bg-red-50 text-red-600 border border-red-200 rounded-lg p-3 text-xs font-medium text-center">
                      {bidError}
                    </div>
                  )}

                  <p className="text-center text-[10px] text-slate-400">Funds held in escrow until delivery confirmed.</p>
                </form>
              </CardContent>
            </Card>

            {/* Trust block */}
            <div className="bg-slate-900 border border-slate-700 rounded-xl p-4 flex items-start gap-3">
              <div className="bg-slate-700 p-2 rounded-lg shrink-0">
                <Shield className="w-4 h-4 text-[#FFBF00]" />
              </div>
              <div>
                <h4 className="font-bold text-white text-sm mb-1 tracking-tight">AuctiBid Buyer Protection</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  This seller holds a verified AI Trust Score of <strong className="text-slate-200">{product.trustScore}%</strong>. Your payment is held securely in escrow until you confirm receipt matching the lot description.
                </p>
              </div>
            </div>

            {/* Bid History */}
            <Card className="border-slate-200 shadow-sm">
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-slate-900 text-sm tracking-tight">Bid Activity</h3>
                  <div className="flex items-center gap-1 text-[10px] text-slate-400">
                    <Users className="w-3 h-3" />
                    {bids.length + 1} participants
                  </div>
                </div>
                <div className="space-y-2">
                  {[
                    { id: "live", user: "You (pending)", amount: liveBid, time: "Just now", isHighest: true },
                    ...bids,
                  ].map((bid) => (
                    <div
                      key={bid.id}
                      className={`flex justify-between items-center px-3 py-2.5 rounded-lg border ${bid.isHighest ? "bg-amber-50 border-amber-200" : "bg-slate-50 border-transparent"}`}
                    >
                      <div className="flex flex-col">
                        <span className={`font-semibold text-xs ${bid.isHighest ? "text-amber-800" : "text-slate-600"}`}>{bid.user}</span>
                        <span className="text-[10px] text-slate-400">{bid.time}</span>
                      </div>
                      <span className={`font-black text-sm ${bid.isHighest ? "text-amber-700" : "text-slate-800"}`}>
                        €{bid.amount.toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* --- Related Lots Carousel --- */}
        {relatedProducts.length > 0 && (
          <div className="pt-10 border-t border-slate-200">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-slate-900 tracking-tight">Oportunidades Similares</h2>
                <p className="text-xs text-slate-400 mt-0.5">{relatedProducts.length} lotes activos relacionados</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCarouselIndex(i => Math.max(0, i - 1))}
                  disabled={!canPrev}
                  className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all ${canPrev
                    ? "border-slate-300 text-slate-600 hover:border-slate-900 hover:bg-slate-900 hover:text-white"
                    : "border-slate-200 text-slate-300 cursor-not-allowed"
                    }`}
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setCarouselIndex(i => Math.min(relatedProducts.length - visibleCount, i + 1))}
                  disabled={!canNext}
                  className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all ${canNext
                    ? "border-slate-300 text-slate-600 hover:border-slate-900 hover:bg-slate-900 hover:text-white"
                    : "border-slate-200 text-slate-300 cursor-not-allowed"
                    }`}
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {visibleProducts.map(related => (
                <LotCard key={related.id} product={related} />
              ))}
            </div>
            {/* Dot indicators */}
            {relatedProducts.length > visibleCount && (
              <div className="flex justify-center gap-1.5 mt-6">
                {Array.from({ length: relatedProducts.length - visibleCount + 1 }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCarouselIndex(i)}
                    className={`w-1.5 h-1.5 rounded-full transition-all ${i === carouselIndex ? "bg-slate-900 w-4" : "bg-slate-300 hover:bg-slate-400"
                      }`}
                  />
                ))}
              </div>
            )}
          </div>
        )}

      </main>
    </div>
  )
}
