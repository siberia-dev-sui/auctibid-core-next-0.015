"use client"

import { useState, useEffect } from "react"
import { Search, ShoppingCart, User, Menu, Shield, Clock, MapPin, TrendingUp, ChevronDown } from "lucide-react"
import { AuctiBidLogo } from "@/components/AuctiBidLogo"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { products, Product } from "@/lib/data"
import Link from "next/link"

// Filter categories
const categories = [
  "Wholesale Liquidations",
  "Kitchenware Lots",
  "Industrial Equipment",
  "Vintage Pallets",
  "Food & Beverage",
  "Textiles",
  "Electronics Surplus",
  "Construction Materials",
]

import { LotCard } from "@/components/LotCard"

// ─── Main Page ────────────────────────────────────────────────────────────────
const BID_MAX = 5000

const AUCTION_TYPE_OPTIONS = [
  { id: "all", label: "All Auctions" },
  { id: "live", label: "Live" },
  { id: "ending", label: "Ending Soon" },
  { id: "new", label: "New Today" },
  { id: "popular", label: "Popular" },
  { id: "upcoming", label: "Upcoming" },
]

const COUNTRY_OPTIONS = [
  { code: "Germany", abbr: "DE" },
  { code: "Netherlands", abbr: "NL" },
  { code: "Poland", abbr: "PL" },
  { code: "Italy", abbr: "IT" },
  { code: "Spain", abbr: "ES" },
  { code: "France", abbr: "FR" },
]

export default function BuyerHomepage() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [bidRange, setBidRange] = useState<number[]>([0, BID_MAX])
  const [trustMin, setTrustMin] = useState<number[]>([0])
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [selectedCountries, setSelectedCountries] = useState<string[]>([])
  const [selectedConditions, setSelectedConditions] = useState<string[]>([])
  const [auctionType, setAuctionType] = useState<string>("all")
  const [hasReserve, setHasReserve] = useState<string>("all")
  const [endingSoon, setEndingSoon] = useState(false)

  const toggleArr = <T extends string>(arr: T[], setArr: (v: T[]) => void, val: T, on: boolean) => {
    setArr(on ? [...arr, val] : arr.filter((x) => x !== val))
  }

  const clearAll = () => {
    setSelectedCategories([])
    setBidRange([0, BID_MAX])
    setTrustMin([0])
    setSelectedCountries([])
    setSelectedConditions([])
    setAuctionType("all")
    setHasReserve("all")
    setEndingSoon(false)
  }

  const now = Date.now()
  const filtered = products.filter((p) => {
    const catOk = selectedCategories.length === 0 || selectedCategories.includes(p.category)
    const bidOk = p.currentBid >= bidRange[0] && p.currentBid <= bidRange[1]
    const trustOk = p.trustScore >= trustMin[0]
    const countryOk = selectedCountries.length === 0 || selectedCountries.some((c) => p.location.toLowerCase().includes(c.toLowerCase()))
    const condOk = selectedConditions.length === 0 || (selectedConditions.includes("New") && !p.name.toLowerCase().includes("used")) || (selectedConditions.includes("Used") && p.name.toLowerCase().includes("used"))
    const reserveOk = hasReserve === "all" || (hasReserve === "with" && !!p.originalBid) || (hasReserve === "without" && !p.originalBid)
    const soonOk = !endingSoon || (new Date(p.endsAt).getTime() - now < 60 * 60 * 1000)
    return catOk && bidOk && trustOk && countryOk && condOk && reserveOk && soonOk
  })

  const activeFilterCount = [
    selectedCategories.length > 0,
    bidRange[0] > 0 || bidRange[1] < BID_MAX,
    trustMin[0] > 0,
    selectedCountries.length > 0,
    selectedConditions.length > 0,
    auctionType !== "all",
    hasReserve !== "all",
    endingSoon,
  ].filter(Boolean).length

  // Shared pill classes
  const pillActive = "bg-amber-50 border-amber-400 text-amber-900 font-semibold"
  const pillInactive = "bg-white border-slate-200 text-slate-600 hover:border-slate-400"

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      {/* Header */}
      <header className="bg-slate-900 text-white sticky top-0 z-50 border-b border-slate-800">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" className="md:hidden text-white" onClick={() => setSidebarOpen(!sidebarOpen)}>
                <Menu className="w-5 h-5" />
              </Button>
              <Link href="/" className="flex items-center h-12">
                <AuctiBidLogo className="h-full w-auto" color="white" />
              </Link>
            </div>

            <div className="flex-1 max-w-xl mx-6">
              <div className="relative">
                <Input placeholder="Search lots, categories, sellers…" className="w-full pl-4 pr-12 py-2 rounded-md bg-slate-800 border-slate-700 text-white placeholder-slate-400 focus:border-slate-500 focus:ring-0" />
                <Button size="sm" className="absolute right-1 top-1 bg-[#FFBF00] hover:bg-[#E6AC00] text-black shadow-none">
                  <Search className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-1.5 text-xs font-bold tracking-widest border border-red-600 text-red-400 px-3 py-1 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                LIVE
              </div>
              <Button variant="ghost" size="sm" className="text-white hover:text-slate-300">
                <ShoppingCart className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="sm" className="text-white hover:text-slate-300">
                <User className="w-5 h-5" />
                <span className="ml-1 hidden sm:inline">Account</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="flex gap-6">
          {/* Sidebar */}
          <aside className={`w-64 shrink-0 h-fit sticky top-24 ${sidebarOpen ? "block" : "hidden md:block"}`}>
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              {/* Sidebar Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-slate-900 text-xs uppercase tracking-widest">Filters</h3>
                  {activeFilterCount > 0 && (
                    <span className="bg-[#FFBF00] text-black text-[10px] font-bold px-1.5 py-0.5 rounded-full leading-none">{activeFilterCount}</span>
                  )}
                </div>
                {activeFilterCount > 0 && (
                  <button onClick={clearAll} className="text-xs text-slate-500 hover:text-slate-900 font-medium transition-colors">Clear all</button>
                )}
              </div>

              <div className="p-5 space-y-7">

                {/* --- Auction Type --- */}
                <div>
                  <h4 className="font-semibold text-slate-500 mb-3 text-[10px] uppercase tracking-widest">Auction Type</h4>
                  <div className="grid grid-cols-2 gap-1.5">
                    {AUCTION_TYPE_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => {
                          setAuctionType(opt.id)
                          setEndingSoon(opt.id === "ending")
                        }}
                        className={`text-xs px-2.5 py-1.5 rounded-lg border font-medium transition-all ${auctionType === opt.id ? pillActive : pillInactive}`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* --- Categories --- */}
                <div>
                  <h4 className="font-semibold text-slate-500 mb-3 text-[10px] uppercase tracking-widest">Categories</h4>
                  <div className="space-y-2.5">
                    {categories.map((cat) => (
                      <div key={cat} className="flex items-center space-x-2.5">
                        <Checkbox
                          id={cat}
                          checked={selectedCategories.includes(cat)}
                          onCheckedChange={(v) => toggleArr(selectedCategories, setSelectedCategories, cat, v as boolean)}
                        />
                        <label htmlFor={cat} className="text-xs text-slate-600 cursor-pointer leading-none">{cat}</label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* --- Current Bid Range --- */}
                <div>
                  <h4 className="font-semibold text-slate-500 mb-3 text-[10px] uppercase tracking-widest">Current Bid (€)</h4>
                  <Slider
                    value={bidRange}
                    onValueChange={setBidRange}
                    min={0}
                    max={BID_MAX}
                    step={50}
                    className="mb-3"
                  />
                  <div className="flex justify-between text-xs font-mono font-semibold text-slate-600 bg-slate-50 rounded-lg px-3 py-2">
                    <span>€{bidRange[0].toLocaleString()}</span>
                    <span className="text-slate-300">—</span>
                    <span>€{bidRange[1].toLocaleString()}{bidRange[1] >= BID_MAX ? "+" : ""}</span>
                  </div>
                </div>

                {/* --- Min AI Trust Score --- */}
                <div>
                  <h4 className="font-semibold text-slate-500 mb-3 text-[10px] uppercase tracking-widest">Min. AI Trust Score</h4>
                  <Slider value={trustMin} onValueChange={setTrustMin} min={0} max={100} step={5} className="mb-3" />
                  <div className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg bg-slate-50 text-slate-600">
                    <Shield className="w-3 h-3 text-slate-400" />
                    {trustMin[0] > 0 ? `${trustMin[0]}%+ only` : "All sellers"}
                  </div>
                </div>

                {/* --- Country of Origin --- */}
                <div>
                  <h4 className="font-semibold text-slate-500 mb-3 text-[10px] uppercase tracking-widest">Country of Origin</h4>
                  <div className="space-y-2.5">
                    {COUNTRY_OPTIONS.map(({ code, abbr }) => (
                      <div key={code} className="flex items-center space-x-2.5">
                        <Checkbox
                          id={`country-${code}`}
                          checked={selectedCountries.includes(code)}
                          onCheckedChange={(v) => toggleArr(selectedCountries, setSelectedCountries, code, v as boolean)}
                        />
                        <label htmlFor={`country-${code}`} className="text-xs text-slate-600 cursor-pointer flex items-center gap-1.5">
                          <span className="font-mono text-[10px] bg-slate-100 text-slate-500 px-1 py-0.5 rounded font-bold">{abbr}</span>
                          {code}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* --- Lot Condition --- */}
                <div>
                  <h4 className="font-semibold text-slate-500 mb-3 text-[10px] uppercase tracking-widest">Condition</h4>
                  <div className="space-y-2.5">
                    {["New", "Used", "Refurbished"].map((cond) => (
                      <div key={cond} className="flex items-center space-x-2.5">
                        <Checkbox
                          id={`cond-${cond}`}
                          checked={selectedConditions.includes(cond)}
                          onCheckedChange={(v) => toggleArr(selectedConditions, setSelectedConditions, cond, v as boolean)}
                        />
                        <label htmlFor={`cond-${cond}`} className="text-xs text-slate-600 cursor-pointer">{cond}</label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* --- Reserve Price --- */}
                <div>
                  <h4 className="font-semibold text-slate-500 mb-3 text-[10px] uppercase tracking-widest">Reserve Price</h4>
                  <div className="grid grid-cols-3 gap-1.5">
                    {[
                      { id: "all", label: "All" },
                      { id: "with", label: "With" },
                      { id: "without", label: "No Reserve" },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => setHasReserve(opt.id)}
                        className={`text-xs px-2 py-1.5 rounded-lg border font-medium transition-all ${hasReserve === opt.id ? pillActive : pillInactive}`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            {/* Results header */}
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-lg font-bold text-slate-900 tracking-tight">Live Wholesale Lots</h2>
                <p className="text-xs text-slate-400 mt-0.5">{filtered.length} lots active right now</p>
              </div>
              <div className="relative">
                <select className="appearance-none border border-slate-200 rounded-lg pl-3 pr-8 py-2 text-xs bg-white text-slate-600 shadow-sm cursor-pointer focus:outline-none focus:border-slate-400">
                  <option>Ending Soonest</option>
                  <option>Bid: Low to High</option>
                  <option>Bid: High to Low</option>
                  <option>AI Trust Score</option>
                  <option>Most Bids</option>
                </select>
                <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-400 pointer-events-none" />
              </div>
            </div>

            {/* Trust banner */}
            <div className="bg-slate-900 border border-slate-700 rounded-xl p-4 mb-6 flex items-start gap-3">
              <div className="bg-slate-700 p-2 rounded-lg shrink-0">
                <Shield className="w-4 h-4 text-[#FFBF00]" />
              </div>
              <div>
                <div className="font-semibold text-white mb-0.5 text-sm tracking-tight">AuctiBid Verification — AI-Powered Seller Trust</div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Our AI engine cross-references seller history, product provenance, and community feedback in real time to generate each lot's Trust Score.
                </p>
              </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map((product) => (
                <LotCard key={product.id} product={product} />
              ))}
            </div>

            {/* Load more */}
            <div className="text-center mt-10">
              <Button variant="outline" className="px-10 border-slate-300 text-slate-500 hover:bg-white hover:border-slate-400 text-xs tracking-widest uppercase font-semibold">
                Load More Lots
              </Button>
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
