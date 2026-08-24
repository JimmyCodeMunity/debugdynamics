import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { CheckCircle2, ArrowRight } from 'lucide-react'
import { Button } from './ui/button'

const products = [
    {
        id: 'staff360',
        name: 'Staff360',
        tagline: 'Smart HR & Payroll Management',
        color: '#1bbde4',
        badge: 'HR & Payroll',
        description:
            'An intelligent HR and payroll management platform designed to simplify and automate your entire workforce operations. From accurate salary processing to automated statutory deductions.',
        features: [
            'Smart payroll with automated statutory calculations (PAYE, SHA, NSSF, Housing Levy)',
            'Centralized employee records and digital staff files',
            'Leave and shift management for dynamic work environments',
            'Real-time attendance tracking with insightful reports',
        ],
        image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=700&q=80',
    },
    {
        id: 'ddpos',
        name: 'DD POS',
        tagline: 'All-in-One Hospitality POS System',
        color: '#a78bfa',
        badge: 'Hospitality',
        description:
            'A powerful cloud-based SaaS point-of-sale system built for the hotel, bookings, tours, and hospitality industry. Streamline operations across restaurants, front office, and service areas.',
        features: [
            'Fast and intuitive POS interface for waitstaff and service teams',
            'Kitchen Order Ticket (KOT) system for real-time order processing',
            'Booking and reservation management for rooms, events, and services',
            'Inventory and stock management with low-stock alerts',
            'Integrated sales, finance, and performance reporting',
        ],
        image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&q=80',
    },
    {
        id: 'mfipro',
        name: 'MFI Pro',
        tagline: 'Comprehensive Microfinance ERP',
        color: '#34d399',
        badge: 'Fintech',
        description:
            'A comprehensive cloud-based ERP designed for Microfinance Institutions, SACCOs, Chamas, Merry-Go-Rounds, and private lenders. Integrated with M-Pesa and authorized banks.',
        features: [
            'Member management with digital profiles and self-service portals',
            'Credit management with internal scoring and loan risk analysis',
            'Loan processing, tracking, and automated repayment management',
            'Integrated payments (M-Pesa & bank) for seamless collections',
            'Financial, statutory, and regulatory reporting',
        ],
        image: 'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=700&q=80',
    },
]

export default function Products() {
    return (
        <section className="py-24 px-4">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16 space-y-4"
                >
                    <span className="inline-block text-[hsl(193,82%,50%)] text-sm font-semibold uppercase tracking-widest">
                        Our Products
                    </span>
                    <h2 className="text-4xl sm:text-5xl font-bold">Showcasing Our Solutions</h2>
                    <p className="text-[hsl(var(--muted-foreground))] max-w-2xl mx-auto text-lg">
                        Purpose-built SaaS platforms designed for real business challenges across Africa.
                    </p>
                </motion.div>

                <div className="space-y-20">
                    {products.map((product, i) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                            className={`grid lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? 'lg:grid-flow-dense' : ''}`}
                        >
                            {/* Image side */}
                            <div className={`relative ${i % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                                <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div
                                        className="absolute inset-0"
                                        style={{ background: `linear-gradient(135deg, ${product.color}30, transparent 60%)` }}
                                    />
                                    {/* Product name badge */}
                                    <div
                                        className="absolute top-5 left-5 px-4 py-2 rounded-full text-sm font-bold text-white shadow-lg"
                                        style={{ backgroundColor: product.color }}
                                    >
                                        {product.badge}
                                    </div>
                                </div>
                                {/* Decorative glow */}
                                <div
                                    className="absolute -inset-4 rounded-3xl blur-3xl opacity-20 -z-10"
                                    style={{ backgroundColor: product.color }}
                                />
                            </div>

                            {/* Content side */}
                            <div className={`space-y-6 ${i % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                                <div>
                                    <h3
                                        className="text-3xl font-bold mb-2"
                                        style={{ color: product.color }}
                                    >
                                        {product.name}
                                    </h3>
                                    <p className="text-lg font-medium text-[hsl(var(--foreground))]">
                                        {product.tagline}
                                    </p>
                                </div>
                                <p className="text-[hsl(var(--muted-foreground))] leading-relaxed">
                                    {product.description}
                                </p>

                                <ul className="space-y-3">
                                    {product.features.map((f) => (
                                        <li key={f} className="flex items-start gap-3 text-sm">
                                            <CheckCircle2
                                                className="w-4 h-4 mt-0.5 flex-shrink-0"
                                                style={{ color: product.color }}
                                            />
                                            <span className="text-[hsl(var(--muted-foreground))]">{f}</span>
                                        </li>
                                    ))}
                                </ul>

                                <Link to="/contact">
                                    <Button
                                        className="rounded-xl gap-2 font-semibold mt-2"
                                        style={{ backgroundColor: product.color, color: '#0f172a' }}
                                    >
                                        Request a Demo
                                        <ArrowRight className="w-4 h-4" />
                                    </Button>
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
