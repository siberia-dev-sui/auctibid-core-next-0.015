import Link from "next/link"
import { MapPin, Phone, Mail, Twitter, Instagram, Linkedin, Facebook, Shield } from "lucide-react"
import { AuctiBidLogo } from "@/components/AuctiBidLogo"

export function Footer() {
    return (
        <footer className="bg-slate-900 border-t border-slate-800 text-slate-400">
            <div className="container mx-auto px-4 pt-16 pb-8">

                {/* Main Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* Column 1: Brand & Contact */}
                    <div className="space-y-6">
                        <Link href="/" className="inline-block h-10 w-auto">
                            <AuctiBidLogo className="h-full w-auto" color="white" />
                        </Link>
                        <p className="text-sm leading-relaxed text-slate-500 max-w-xs">
                            Tu plataforma de subastas de confianza. Lotes al por mayor y oportunidades únicas a los mejores precios.
                        </p>
                        <div className="space-y-4 pt-2">
                            <div className="flex items-center gap-3 text-sm">
                                <Phone className="w-4 h-4 text-slate-500 shrink-0" />
                                <span className="hover:text-white transition-colors cursor-pointer">+34 604 919 665</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm">
                                <Mail className="w-4 h-4 text-slate-500 shrink-0" />
                                <a href="mailto:info@auctibid.com" className="hover:text-white transition-colors">info@auctibid.com</a>
                            </div>
                            <div className="flex items-start gap-3 text-sm">
                                <MapPin className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                                <span className="leading-snug">Escritora Gertrudis Gómez de<br />Avellaneda Str., 28, Polígono Industrial<br />Trevénez, 29196, Málaga, Spain</span>
                            </div>
                        </div>
                    </div>

                    {/* Column 2: Plataforma */}
                    <div>
                        <h4 className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-6">Plataforma</h4>
                        <ul className="space-y-4">
                            <li><Link href="#" className="text-sm hover:text-[#FFBF00] transition-colors">Subastas en Vivo</Link></li>
                            <li><Link href="#" className="text-sm hover:text-[#FFBF00] transition-colors">Lotes de Liquidación</Link></li>
                            <li><Link href="#" className="text-sm hover:text-[#FFBF00] transition-colors">Vender con Nosotros</Link></li>
                            <li><Link href="#" className="text-sm hover:text-[#FFBF00] transition-colors">Garantía AI Trust</Link></li>
                            <li><Link href="#" className="text-sm hover:text-[#FFBF00] transition-colors">Seguimiento de Envíos</Link></li>
                        </ul>
                    </div>

                    {/* Column 3: Legal y Soporte */}
                    <div>
                        <h4 className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-6">Legal y Soporte</h4>
                        <ul className="space-y-4">
                            <li><Link href="#" className="text-sm hover:text-[#FFBF00] transition-colors">Aviso Legal</Link></li>
                            <li><Link href="#" className="text-sm hover:text-[#FFBF00] transition-colors">Condiciones Generales</Link></li>
                            <li><Link href="#" className="text-sm hover:text-[#FFBF00] transition-colors">Política de Privacidad</Link></li>
                            <li><Link href="#" className="text-sm hover:text-[#FFBF00] transition-colors">Política de Cookies</Link></li>
                            <li><Link href="#" className="text-sm hover:text-[#FFBF00] transition-colors">Centro de Ayuda</Link></li>
                        </ul>
                    </div>

                    {/* Column 4: Pagos & Social */}
                    <div>
                        <h4 className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-6">Síguenos</h4>
                        <div className="flex items-center gap-4 mb-10">
                            <a href="#" className="text-slate-500 hover:text-white transition-colors">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="text-slate-500 hover:text-white transition-colors">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="text-slate-500 hover:text-white transition-colors">
                                <Linkedin className="w-5 h-5" />
                            </a>
                            <a href="#" className="text-slate-500 hover:text-white transition-colors">
                                <Instagram className="w-5 h-5" />
                            </a>
                        </div>

                        <h4 className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-6">Métodos de Pago</h4>
                        <div className="flex flex-wrap gap-2">
                            {['Bank Transfer', 'Stripe', 'Mastercard', 'Visa', 'JCB', 'Ideal', 'UnionPay'].map((method) => (
                                <div key={method} className="bg-slate-800 border border-slate-700 rounded text-[10px] font-semibold tracking-wider text-slate-400 px-2 py-1">
                                    {method}
                                </div>
                            ))}
                        </div>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-slate-500">
                        &copy; {new Date().getFullYear()} AuctiBid. Todos los derechos reservados.
                    </p>
                    <div className="flex items-center gap-6 text-xs text-slate-500">
                        <span className="flex items-center gap-1.5"><Shield className="w-3.5 h-3.5" /> Pago Seguro</span>
                        <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> Envíos Globales</span>
                    </div>
                </div>

            </div>
        </footer>
    )
}
