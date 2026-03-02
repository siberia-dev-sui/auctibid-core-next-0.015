export interface Product {
    id: number
    lotRef: string
    name: string
    description: string
    currentBid: number
    unitPrice: number
    units: number
    unitLabel: string
    originalBid?: number
    image: string
    rating: number
    reviews: number
    seller: string
    location: string
    countryFlag: string
    trustScore: number
    category: string
    endsAt: string // ISO string
    totalBids: number
}

export const products: Product[] = [
    {
        id: 1,
        lotRef: "#4291",
        name: "Garlic Storage Bags – 100 Units",
        description: "Industrial-grade breathable mesh bags for garlic storage. Certified for EU food contact. Sold as a pallet lot of 100 units. Ideal for wholesale distributors and supermarket chains.",
        currentBid: 44.00,
        unitPrice: 0.44,
        units: 100,
        unitLabel: "unit",
        image: "https://images.unsplash.com/photo-1615484477778-ca3b77940c25?w=800&h=600&fit=crop",
        rating: 4.7,
        reviews: 38,
        seller: "EuroPack Industrial",
        location: "Halle, Germany",
        countryFlag: "🇩🇪",
        trustScore: 96,
        category: "Wholesale Liquidations",
        endsAt: new Date(Date.now() + 17 * 60 * 1000 + 2 * 1000).toISOString(),
        totalBids: 12,
    },
    {
        id: 2,
        lotRef: "#3847",
        name: "Vintage Sports Clothing Pallet – 50 kg",
        description: "Mixed vintage sports apparel from 1990–2010. Brands include Adidas, Nike, Reebok (unverified). Perfect for resellers and vintage boutiques. Sold by weight.",
        currentBid: 220.00,
        unitPrice: 4.40,
        units: 50,
        unitLabel: "kg",
        originalBid: 280.00,
        image: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=800&h=600&fit=crop",
        rating: 4.2,
        reviews: 61,
        seller: "VintagePal NL",
        location: "Rotterdam, Netherlands",
        countryFlag: "🇳🇱",
        trustScore: 88,
        category: "Vintage Pallets",
        endsAt: new Date(Date.now() + 2 * 60 * 60 * 1000 + 14 * 60 * 1000).toISOString(),
        totalBids: 27,
    },
    {
        id: 3,
        lotRef: "#5103",
        name: "Smooth Dough Rollers – 100 Units",
        description: "Professional-grade stainless steel dough rollers for bakery and food production. Individually packaged. Compliant with EU food safety standards EN 1935:2004.",
        currentBid: 310.00,
        unitPrice: 3.10,
        units: 100,
        unitLabel: "unit",
        image: "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=800&h=600&fit=crop",
        rating: 4.9,
        reviews: 19,
        seller: "KitchenSource GmbH",
        location: "Berlin, Germany",
        countryFlag: "🇩🇪",
        trustScore: 99,
        category: "Kitchenware Lots",
        endsAt: new Date(Date.now() + 45 * 60 * 1000).toISOString(),
        totalBids: 9,
    },
    {
        id: 4,
        lotRef: "#2218",
        name: "Industrial Hydraulic Fittings – 200 pcs",
        description: "Lot of 200 mixed hydraulic fittings, 3/4\" BSP male thread. Brass. Used but fully functional. QC tested by seller.",
        currentBid: 185.00,
        unitPrice: 0.93,
        units: 200,
        unitLabel: "unit",
        image: "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=800&h=600&fit=crop",
        rating: 4.4,
        reviews: 44,
        seller: "SurplusEast PL",
        location: "Kraków, Poland",
        countryFlag: "🇵🇱",
        trustScore: 82,
        category: "Industrial Equipment",
        endsAt: new Date(Date.now() + 5 * 60 * 60 * 1000 + 3 * 60 * 1000).toISOString(),
        totalBids: 16,
    },
    {
        id: 5,
        lotRef: "#6771",
        name: "Organic Tomato Paste – 48 Cans (3 kg ea.)",
        description: "Premium Sicilian organic tomato paste, triple-concentrated. 3 kg cans x48 units. Best before: 12/2026. Full pallet, factory sealed.",
        currentBid: 96.00,
        unitPrice: 2.00,
        units: 48,
        unitLabel: "can",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop",
        rating: 4.6,
        reviews: 52,
        seller: "SicilyFarm SRL",
        location: "Catania, Italy",
        countryFlag: "🇮🇹",
        trustScore: 91,
        category: "Wholesale Liquidations",
        endsAt: new Date(Date.now() + 30 * 60 * 1000).toISOString(),
        totalBids: 21,
    },
    {
        id: 6,
        lotRef: "#9034",
        name: "Hardwood Flooring – 200 m² Stock Clearance",
        description: "Oak hardwood flooring, 14mm solid planks, natural finish. Overstock from a cancelled construction project. Certificate of origin included.",
        currentBid: 1400.00,
        unitPrice: 7.00,
        units: 200,
        unitLabel: "m²",
        originalBid: 2200.00,
        image: "https://images.unsplash.com/photo-1558618047-3c8c76ca9f31?w=800&h=600&fit=crop",
        rating: 4.8,
        reviews: 15,
        seller: "TimberHouse Sp. z o.o.",
        location: "Warsaw, Poland",
        countryFlag: "🇵🇱",
        trustScore: 94,
        category: "Industrial Equipment",
        endsAt: new Date(Date.now() + 22 * 60 * 60 * 1000).toISOString(),
        totalBids: 33,
    },
]
