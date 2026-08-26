import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin } from 'lucide-react'
import { FaFacebook, FaXTwitter, FaLinkedin, FaInstagram } from 'react-icons/fa6'
import { useFetch } from '@/hooks/useFetch'
import { publicApi } from '@/lib/api'
import { FALLBACK_SERVICES } from '@/lib/fallbackData'

const quickLinks = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About Us' },
    { to: '/services', label: 'Services' },
    { to: '/products', label: 'Products' },
    { to: '/contact', label: 'Contact' },
]

const serviceLinks = [
    { to: '/services', label: 'Custom Software Development' },
    { to: '/services', label: 'Cloud Infrastructure Setup' },
    { to: '/services', label: 'AI Workflow Automation' },
    { to: '/services', label: 'Web Development' },
    { to: '/services', label: 'Mobile Development' },
]

const socials = [
    { Icon: FaFacebook, href: '#', label: 'Facebook' },
    { Icon: FaXTwitter, href: '#', label: 'Twitter' },
    { Icon: FaLinkedin, href: '#', label: 'LinkedIn' },
    { Icon: FaInstagram, href: '#', label: 'Instagram' },
]

export default function Footer() {
    const { data: services, loading } = useFetch(
        publicApi.getServices,
        FALLBACK_SERVICES
    )
    console.log("services", services)
    return (
        <footer className="bg-slate-950 text-slate-400 pt-16 pb-8 px-4 mt-0">
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
                    {/* Brand column */}
                    <div className="sm:col-span-2 lg:col-span-1 space-y-5">
                        <Link to="/" className="flex items-center gap-2">
                            <div className="w-9 h-9 rounded-lg bg-[hsl(193,82%,50%)] flex items-center justify-center">
                                <span className="text-slate-950 font-bold text-sm">DD</span>
                            </div>
                            <span className="text-white font-bold text-lg">Debug Dynamics</span>
                        </Link>
                        <p className="text-sm leading-relaxed">
                            Debug Dynamics is a leading technology company based in Kenya, focused on
                            delivering innovative software solutions that empower businesses across Africa.
                        </p>
                        <div className="flex gap-3">
                            {socials.map(({ Icon, href, label }) => (
                                <a
                                    key={label}
                                    href={href}
                                    aria-label={label}
                                    className="w-9 h-9 rounded-lg border border-slate-700 flex items-center justify-center hover:border-[hsl(193,82%,50%)] hover:text-[hsl(193,82%,50%)] transition-colors"
                                >
                                    <Icon className="w-4 h-4" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick links */}
                    <div className="space-y-4">
                        <h3 className="text-white font-semibold text-sm uppercase tracking-wider">Quick Links</h3>
                        <ul className="space-y-2.5">
                            {quickLinks.map(({ to, label }) => (
                                <li key={label}>
                                    <Link
                                        to={to}
                                        className="text-sm hover:text-[hsl(193,82%,50%)] transition-colors"
                                    >
                                        {label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>


                    {/* Services */}
                    <div className="space-y-4">
                        <h3 className="text-white font-semibold text-sm uppercase tracking-wider">Services</h3>
                        <ul className="space-y-2.5">
                            {
                                services.slice(0, 6).map((service) => {
                                    return (
                                        <li key={service?.title}>
                                            <Link
                                                to="/services"
                                                className="text-sm hover:text-[hsl(193,82%,50%)] transition-colors"
                                            >
                                                {service?.title}
                                            </Link>
                                        </li>
                                    )
                                })
                            }
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="space-y-4">
                        <h3 className="text-white font-semibold text-sm uppercase tracking-wider">Contact</h3>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-3 text-sm">
                                <MapPin className="w-4 h-4 text-[hsl(193,82%,50%)] flex-shrink-0 mt-0.5" />
                                <span>Gateway Mall, Mombasa Road, Nairobi, Kenya</span>
                            </li>
                            <li>
                                <a href="mailto:ddsinfo@debugdynamics.co.ke" className="flex items-center gap-3 text-sm hover:text-[hsl(193,82%,50%)] transition-colors">
                                    <Mail className="w-4 h-4 text-[hsl(193,82%,50%)] flex-shrink-0" />
                                    ddsinfo@debugdynamics.co.ke
                                </a>
                            </li>
                            <li>
                                <a href="tel:+254795623633" className="flex items-center gap-3 text-sm hover:text-[hsl(193,82%,50%)] transition-colors">
                                    <Phone className="w-4 h-4 text-[hsl(193,82%,50%)] flex-shrink-0" />
                                    +254 795 623 633
                                </a>
                            </li>
                        </ul>

                        {/* Newsletter */}
                        <div className="pt-2">
                            <p className="text-xs mb-2 font-medium text-white">Stay updated</p>
                            <div className="flex gap-2">
                                <input
                                    type="email"
                                    placeholder="Your email"
                                    className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-[hsl(193,82%,50%)] transition-colors"
                                />
                                <button className="bg-[hsl(193,82%,50%)] hover:bg-[hsl(193,82%,42%)] text-slate-950 font-semibold text-xs px-3 py-2 rounded-lg transition-colors whitespace-nowrap">
                                    Subscribe
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                    <p>© 2026 Debug Dynamics. All rights reserved.</p>
                    <div className="flex gap-4">
                        <Link to="/privacy" className="hover:text-[hsl(193,82%,50%)] transition-colors">Privacy Policy</Link>
                        <Link to="/terms" className="hover:text-[hsl(193,82%,50%)] transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
