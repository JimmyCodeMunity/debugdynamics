import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Link } from 'react-router-dom'
import {
    CheckCircle2, ArrowRight, Users, CreditCard,
    BarChart3, ShoppingBag, Building2, Wallet,
    ChevronRight, Zap, Shield, Globe,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import CTASection from '@/components/CTASection'

const products = [
    {
        id: 'staff360',
        name: 'Staff360',
        tagline: 'Smart HR & Payroll Management',
        badge: 'HR & Payroll',
        color: '#1bbde4',
        bgFrom: 'from-[hsl(193,82%,10%)]',
        description:
            'An intelligent HR and payroll management platform designed to simplify and automate your entire workforce operations. From accurate salary processing to automated statutory deductions including PAYE, SHA, NSSF, and Housing Levy.',
        features: [
            'Smart payroll with automated statutory calculations',
            'PAYE, SHA, NSSF & Housing Levy compliance',
            'Centralized employee records & digital staff files',
            'Leave and shift management',
            'Real-time attendance tracking',
            'Multi-branch payroll management',
            'Automated payslip generation',
            'Employee self-service portal',
        ],
        highlights: [
            { icon: Users, label: 'Employee Mgmt' },
            { icon: CreditCard, label: 'Payroll' },
            { icon: BarChart3, label: 'Reports' },
            { icon: Shield, label: 'Compliance' },
        ],
        image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=900&q=80',
        audience: 'SMEs · NGOs · Schools · Healthcare · Manufacturing',
        metrics: [
            { value: '80%', label: 'Time saved on payroll' },
            { value: '100%', label: 'Statutory compliance' },
            { value: '50+', label: 'Companies using Staff360' },
        ],
    },
    {
        id: 'ddpos',
        name: 'DD POS',
        tagline: 'All-in-One Cloud Hospitality POS',
        badge: 'Hospitality',
        color: '#a78bfa',
        bgFrom: 'from-purple-950',
        description:
            'A powerful all-in-one, cloud-based SaaS point-of-sale system built for the hotel, bookings, tours, and hospitality industry. Streamline operations across restaurants, front office, and service areas.',
        features: [
            'Fast & intuitive POS for waitstaff',
            'Kitchen Order Ticket (KOT) system',
            'Booking & reservation management',
            'Inventory with low-stock alerts',
            'Integrated sales & finance reporting',
            'Table management & floor plan',
            'Multi-outlet & multi-currency',
            'Customer loyalty management',
        ],
        highlights: [
            { icon: ShoppingBag, label: 'POS & Orders' },
            { icon: Building2, label: 'Front Office' },
            { icon: Globe, label: 'Multi-Outlet' },
            { icon: BarChart3, label: 'Reporting' },
        ],
        image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=80',
        audience: 'Hotels · Restaurants · Bars · Tour Operators · Event Venues',
        metrics: [
            { value: '3x', label: 'Faster order processing' },
            { value: '99.9%', label: 'System uptime' },
            { value: '30+', label: 'Hospitality clients' },
        ],
    },
    {
        id: 'mfipro',
        name: 'MFI Pro',
        tagline: 'Microfinance & SACCO ERP',
        badge: 'Fintech / MFI',
        color: '#34d399',
        bgFrom: 'from-emerald-950',
        description:
            'A comprehensive cloud-based ERP designed for Microfinance Institutions, SACCOs, Chamas, Merry-Go-Rounds, and private lenders. Full M-Pesa and bank integration for seamless collections and disbursements.',
        features: [
            'Member management & self-service portals',
            'Credit scoring & loan risk analysis',
            'Loan processing & automated repayments',
            'M-Pesa C2B, B2C & STK Push',
            'Authorized bank integrations',
            'Chama & table banking management',
            'SMS & email automated notifications',
            'Field officer mobile app',
        ],
        highlights: [
            { icon: Users, label: 'Member Mgmt' },
            { icon: Wallet, label: 'Loan Mgmt' },
            { icon: CreditCard, label: 'M-Pesa' },
            { icon: Zap, label: 'Automation' },
        ],
        image: 'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=900&q=80',
        audience: 'SACCOs · MFIs · Chamas · Table Banking · Private Lenders',
        metrics: [
            { value: '95%', label: 'Loan repayment rate' },
            { value: '< 2min', label: 'Disbursement time' },
            { value: '20+', label: 'Financial institutions' },
        ],
    },
]

const slideVariants = {
    enter: (dir) => ({ opacity: 0, x: dir > 0 ? 60 : -60 }),
    center: { opacity: 1, x: 0, transition: { duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] } },
    exit: (dir) => ({ opacity: 0, x: dir > 0 ? -60 : 60, transition: { duration: 0.3 } }),
}

export default function Products() {
    const [active, setActive] = useState(0)
    const [dir, setDir] = useState(1)
    const product = products[active]

    const switchTo = (i) => {
        setDir(i > active ? 1 : -1)
        setActive(i)
    }

    return (
        <div className="pt-24">
            {/* ── Page Hero ── */}
            <section className="relative py-20 px-4 text-center overflow-hidden">
                <div className="absolute inset-0 -z-10">
                    <img
                        src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=1600&q=80"
                        alt=""
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-[hsl(var(--background)/0.95)] via-[hsl(var(--background)/0.88)] to-[hsl(var(--background))]" />
                </div>
                <div className="max-w-3xl mx-auto space-y-5">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                        className="inline-block text-[hsl(193,82%,50%)] text-sm font-semibold uppercase tracking-widest"
                    >
                        Our Solutions
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                        className="text-5xl sm:text-6xl font-bold"
                    >
                        SaaS Products Built for{' '}
                        <span className="text-[hsl(193,82%,50%)]">Africa</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                        className="text-[hsl(var(--muted-foreground))] text-xl"
                    >
                        Purpose-built platforms that solve real business challenges — with M-Pesa
                        integration, statutory compliance, and 24/7 local support.
                    </motion.p>
                </div>
            </section>

            {/* ── Product tabs + detail ── */}
            <section className="py-16 px-4">
                <div className="max-w-6xl mx-auto">
                    {/* Tab switcher */}
                    <div className="flex flex-wrap justify-center gap-3 mb-12">
                        {products.map((p, i) => (
                            <motion.button
                                key={p.id}
                                onClick={() => switchTo(i)}
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.97 }}
                                className="relative px-6 py-3 rounded-2xl text-sm font-semibold border transition-all duration-300 overflow-hidden"
                                style={active === i
                                    ? { borderColor: p.color, color: '#0f172a', backgroundColor: p.color }
                                    : { borderColor: p.color + '40', color: p.color }
                                }
                            >
                                {p.name}
                                {active === i && (
                                    <motion.span
                                        layoutId="tab-dot"
                                        className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-slate-950/50"
                                    />
                                )}
                            </motion.button>
                        ))}
                    </div>

                    {/* Detail card — animated slide */}
                    <AnimatePresence mode="wait" custom={dir}>
                        <motion.div
                            key={product.id}
                            custom={dir}
                            variants={slideVariants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            className="grid lg:grid-cols-2 gap-0 rounded-3xl overflow-hidden border border-[hsl(var(--border))] shadow-2xl"
                        >
                            {/* Left — image + metrics */}
                            <div className="relative min-h-80 lg:min-h-auto">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="absolute inset-0 w-full h-full object-cover"
                                />
                                <div
                                    className="absolute inset-0"
                                    style={{ background: `linear-gradient(135deg, ${product.color}40 0%, rgba(0,0,0,0.65) 100%)` }}
                                />

                                {/* Product name overlay */}
                                <div className="absolute top-6 left-6">
                                    <span
                                        className="px-3 py-1 rounded-full text-xs font-bold text-white"
                                        style={{ backgroundColor: product.color }}
                                    >
                                        {product.badge}
                                    </span>
                                    <h2 className="text-4xl font-black text-white mt-3 drop-shadow-lg">
                                        {product.name}
                                    </h2>
                                    <p className="text-white/80 text-sm mt-1">{product.tagline}</p>
                                </div>

                                {/* Metrics row at bottom */}
                                <div className="absolute bottom-0 left-0 right-0 p-5 flex gap-3">
                                    {product.metrics.map(({ value, label }) => (
                                        <div
                                            key={label}
                                            className="flex-1 bg-white/10 backdrop-blur border border-white/20 rounded-xl px-3 py-3 text-center"
                                        >
                                            <div className="text-xl font-bold text-white">{value}</div>
                                            <div className="text-[10px] text-white/70 mt-0.5 leading-tight">{label}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Right — content */}
                            <div className="bg-[hsl(var(--card))] p-8 flex flex-col justify-between gap-7">
                                <div className="space-y-5">
                                    {/* Highlight pills */}
                                    <div className="flex flex-wrap gap-2">
                                        {product.highlights.map(({ icon: Icon, label }) => (
                                            <div
                                                key={label}
                                                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold"
                                                style={{ borderColor: product.color + '50', color: product.color, background: product.color + '10' }}
                                            >
                                                <Icon className="w-3 h-3" />
                                                {label}
                                            </div>
                                        ))}
                                    </div>

                                    <p className="text-[hsl(var(--muted-foreground))] leading-relaxed text-sm">
                                        {product.description}
                                    </p>

                                    {/* Features list — two columns */}
                                    <div>
                                        <p className="text-xs font-semibold text-[hsl(var(--muted-foreground))] uppercase tracking-wider mb-3">
                                            Key Features
                                        </p>
                                        <ul className="grid sm:grid-cols-2 gap-y-2 gap-x-4">
                                            {product.features.map(f => (
                                                <li key={f} className="flex items-start gap-2 text-xs text-[hsl(var(--muted-foreground))]">
                                                    <CheckCircle2
                                                        className="w-3.5 h-3.5 mt-0.5 flex-shrink-0"
                                                        style={{ color: product.color }}
                                                    />
                                                    {f}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <p className="text-[10px] text-[hsl(var(--muted-foreground))] italic border-l-2 pl-3" style={{ borderColor: product.color }}>
                                        Ideal for: {product.audience}
                                    </p>
                                </div>

                                <div className="flex flex-wrap gap-3 pt-2 border-t border-[hsl(var(--border))]">
                                    <Link to="/contact">
                                        <Button
                                            className="rounded-xl gap-2 font-semibold text-slate-950 shadow-md"
                                            style={{ backgroundColor: product.color }}
                                        >
                                            Request a Demo <ArrowRight className="w-4 h-4" />
                                        </Button>
                                    </Link>
                                    <Link to="/contact">
                                        <Button variant="outline" className="rounded-xl gap-2 font-semibold">
                                            Get Pricing <ChevronRight className="w-4 h-4" />
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation dots */}
                    <div className="flex justify-center gap-3 mt-8">
                        {products.map((p, i) => (
                            <button
                                key={p.id}
                                onClick={() => switchTo(i)}
                                className="w-2.5 h-2.5 rounded-full transition-all duration-300"
                                style={active === i
                                    ? { backgroundColor: p.color, transform: 'scale(1.4)' }
                                    : { backgroundColor: 'hsl(var(--border))', transform: 'scale(1)' }
                                }
                                aria-label={p.name}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* ── All products overview cards ── */}
            <section className="py-16 px-4 bg-[hsl(var(--muted)/0.3)]">
                <div className="max-w-6xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12 space-y-3"
                    >
                        <h2 className="text-3xl font-bold">Compare Our Products</h2>
                        <p className="text-[hsl(var(--muted-foreground))]">
                            Each platform is purpose-built — pick what fits your business.
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {products.map((p, i) => (
                            <motion.div
                                key={p.id}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.12 }}
                                whileHover={{ y: -6 }}
                                className="group relative rounded-2xl border bg-[hsl(var(--card))] overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300"
                                style={{ borderColor: p.color + '30' }}
                                onClick={() => switchTo(i)}
                            >
                                {/* Top color band */}
                                <div className="h-1.5 w-full" style={{ backgroundColor: p.color }} />

                                <div className="p-6 space-y-4">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h3 className="text-xl font-bold" style={{ color: p.color }}>{p.name}</h3>
                                            <p className="text-xs text-[hsl(var(--muted-foreground))] mt-0.5">{p.tagline}</p>
                                        </div>
                                        <span
                                            className="text-[10px] px-2 py-1 rounded-full font-bold text-white"
                                            style={{ backgroundColor: p.color }}
                                        >
                                            {p.badge}
                                        </span>
                                    </div>

                                    <p className="text-sm text-[hsl(var(--muted-foreground))] leading-relaxed line-clamp-3">
                                        {p.description}
                                    </p>

                                    <ul className="space-y-1.5">
                                        {p.features.slice(0, 4).map(f => (
                                            <li key={f} className="flex items-center gap-2 text-xs text-[hsl(var(--muted-foreground))]">
                                                <CheckCircle2 className="w-3 h-3 flex-shrink-0" style={{ color: p.color }} />
                                                {f}
                                            </li>
                                        ))}
                                    </ul>

                                    <div
                                        className="flex items-center gap-1 text-xs font-semibold mt-2 group-hover:gap-2 transition-all"
                                        style={{ color: p.color }}
                                    >
                                        View details <ArrowRight className="w-3.5 h-3.5" />
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <CTASection />
        </div>
    )
}
