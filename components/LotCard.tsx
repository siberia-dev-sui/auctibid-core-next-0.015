import { useState, useEffect } from "react"
import { Clock, Shield, MapPin, TrendingUp } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Product } from "@/lib/data"
import { useLiveBid } from "@/hooks/useLiveBid"

// ─── Countdown Timer ──────────────────────────────────────────────────────────
export function useCountdown(endsAt: string) {
    const calcLeft = () => Math.max(0, new Date(endsAt).getTime() - Date.now())
    const [ms, setMs] = useState(calcLeft)

    useEffect(() => {
        setMs(calcLeft())
        const t = setInterval(() => setMs(calcLeft()), 1000)
        return () => clearInterval(t)
    }, [endsAt])

    const totalSec = Math.floor(ms / 1000)
    const h = String(Math.floor(totalSec / 3600)).padStart(2, "0")
    const m = String(Math.floor((totalSec % 3600) / 60)).padStart(2, "0")
    const s = String(totalSec % 60).padStart(2, "0")
    const urgent = ms < 30 * 60 * 1000

    return { display: `${h}:${m}:${s}`, urgent, expired: ms === 0 }
}

// ─── Trust Badge ────────────────────────────────────────────────────────────
export function TrustBadge({ score }: { score: number }) {
    const label = score >= 90 ? "Excellent" : score >= 80 ? "Very Good" : "Good"

    return (
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200 text-xs text-slate-600">
            <Shield className="w-3 h-3 text-slate-500" />
            <span className="font-semibold text-slate-700">AI Trust {score}%</span>
            <div className="w-10 h-1 bg-slate-200 rounded-full overflow-hidden">
                <div className="h-full bg-slate-500" style={{ width: `${score}%` }} />
            </div>
            <span className="opacity-60">{label}</span>
        </div>
    )
}

// ─── Lot Card ─────────────────────────────────────────────────────────────────
export function LotCard({ product }: { product: Product }) {
    const { display, urgent } = useCountdown(product.endsAt)
    const { currentBid: liveBid } = useLiveBid(product.id, product.currentBid)

    return (
        <Card className="flex flex-col overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 border-slate-200 bg-white">
            {/* Image */}
            <Link href={`/product/${product.id}`} className="block relative overflow-hidden">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-44 object-cover transition-transform duration-300 hover:scale-105"
                />
                {/* LIVE indicator */}
                <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 bg-black/75 text-white text-[10px] font-bold px-2 py-1 rounded-full tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
                    LIVE
                </div>
                {/* Countdown */}
                <div className={`absolute top-2.5 right-2.5 flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-1 rounded-md ${urgent ? "bg-red-600 text-white" : "bg-slate-900/80 text-white"}`}>
                    <Clock className="w-2.5 h-2.5" />
                    {display}
                </div>
                {product.originalBid && (
                    <div className="absolute bottom-2.5 left-2.5 bg-slate-900 text-white text-[10px] font-bold px-2 py-0.5 rounded tracking-widest uppercase">
                        Clearance
                    </div>
                )}
            </Link>

            {/* Body */}
            <CardContent className="p-4 flex flex-col flex-1">
                {/* Lot meta */}
                <div className="flex items-center justify-between text-[10px] text-slate-400 mb-2">
                    <span className="font-mono font-bold tracking-wider">Lot {product.lotRef}</span>
                    <span className="flex items-center gap-1">
                        <MapPin className="w-2.5 h-2.5" />
                        {product.location}
                    </span>
                </div>

                {/* Name */}
                <Link href={`/product/${product.id}`}>
                    <h3 className="font-semibold text-sm text-slate-900 mb-3 line-clamp-2 leading-snug hover:text-slate-600 transition-colors">
                        {product.name}
                    </h3>
                </Link>

                {/* Bid info */}
                <div className="bg-slate-50 rounded-lg p-3 mb-3 border border-slate-100">
                    <div className="flex justify-between items-start">
                        <div>
                            <div className="text-[10px] text-slate-400 mb-0.5 font-medium uppercase tracking-widest">Current Bid</div>
                            <div className="text-2xl font-black text-slate-900 transition-colors animate-pulse-once">€{liveBid.toFixed(2)}</div>
                            <div className="text-[10px] text-amber-600 font-semibold mt-0.5">
                                €{(liveBid / product.units).toFixed(2)} / {product.unitLabel}
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="text-[10px] text-slate-400 mb-1 uppercase tracking-widest">Bids</div>
                            <div className="flex items-center gap-1 text-slate-700 font-bold text-sm">
                                <TrendingUp className="w-3 h-3 text-slate-400" />
                                {product.totalBids}
                            </div>
                        </div>
                    </div>
                    {product.originalBid && (
                        <div className="text-[10px] text-slate-400 line-through mt-1.5">
                            Was €{product.originalBid.toFixed(2)}
                        </div>
                    )}
                </div>

                {/* Trust + Seller */}
                <div className="mb-2">
                    <TrustBadge score={product.trustScore} />
                </div>
                <div className="text-[10px] text-slate-400 mb-4">
                    Seller: <span className="font-semibold text-slate-600">{product.seller}</span>
                </div>

                {/* CTA */}
                <div className="mt-auto">
                    <Link href={`/product/${product.id}`} className="block">
                        <Button className="w-full bg-[#FFBF00] hover:bg-[#E6AC00] text-black font-bold shadow-none text-sm py-5 transition-colors rounded-lg tracking-wide">
                            Place Bid
                        </Button>
                    </Link>
                </div>
            </CardContent>
        </Card>
    )
}
