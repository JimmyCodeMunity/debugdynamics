import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Link } from 'react-router-dom'
import { CheckCircle2, ArrowRight, ChevronRight, PlayCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import CTASection from '@/components/CTASection'
import { useFetch } from '@/hooks/useFetch'
import { publicApi } from '@/lib/api'
import { FALLBACK_PRODUCTS } from '@/lib/fallbackData'
import DemoModal from '@/components/DemoModal'

const slideVariants = {
    enter: (dir) => ({ opacity: 0, x: dir > 0 ? 60 : -60 }),
    center: { opacity: 1, x: 0, transition: { duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] } },
    exit: (dir) => ({ opacity: 0, x: dir > 0 ? -60 : 60, transition: { duration: 0.3 } }),
}

// ── Skeletons ─────────────────────────────────────────────────────────────────
function TabSkeleton() {
    return (
        <div className="space-y-8">
            <div className="flex justify-center gap-3">
                {[1, 2, 3].map(i => <div key={i} className="h-12 w-28 rounded-2xl bg-[hsl(var(--muted))] animate-pulse" />)}
            </div>
            <div className="grid lg:grid-cols-2 rounded-3xl overflow-hidden border border-[hsl(var(--border))]">
                <div className="h-80 bg-[hsl(var(--muted))] animate-pulse" />
                <div className="bg-[hsl(var(--card))] p-8 space-y-4">
                    <div className="flex gap-2">
                        {[1, 2, 3].map(i => <div key={i} className="h-7 w-20 rounded-full bg-[hsl(var(--muted))] animate-pulse" />)}
                    </div>
                    {[1, 2, 3, 4].map(i => <div key={i} className="h-4 bg-[hsl(var(--muted))] rounded animate-pulse" />)}
                </div>
            </div>
        </div>
    )
}

function CardSkeleton() {
    return (
        <div className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] overflow-hidden animate-pulse">
            <div className="h-1.5 bg-[hsl(var(--muted))]" />
            <div className="p-6 space-y-3">
                <div className="h-5 w-1/3 bg-[hsl(var(--muted))] rounded" />
                <div className="h-3 w-full bg-[hsl(var(--muted))] rounded" />
                <div className="h-3 w-5/6 bg-[hsl(var(--muted))] rounded" />
                {[1, 2, 3, 4].map(i => <div key={i} className="h-3 bg-[hsl(var(--muted))] rounded" />)}
            </div>
        </div>
    )
}

export default function ProductsPage() {
    const { data: products, loading } = useFetch(publicApi.getProducts, FALLBACK_PRODUCTS)

    const [active, setActive] = useState(0)
    const [dir, setDir] = useState(1)
    const [demoModal, setDemoModal] = useState(null) // product object | null

    const switchTo = (i) => {
        if (i === active) return
        setDir(i > active ? 1 : -1)
        setActive(i)
    }

    const product = (products || [])[active] ?? null

    return (
        <div className="pt-24">
            {/* ── Hero ── */}
            <section className="relative py-20 px-4 text-center overflow-hidden">
                <div className="absolute inset-0 -z-10">
                    <img src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=1600&q=80" alt=""
                        className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-b from-[hsl(var(--background)/0.95)] via-[hsl(var(--background)/0.88)] to-[hsl(var(--background))]" />
                </div>
                <div className="max-w-3xl mx-auto space-y-5">
                    <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                        className="inline-block text-[hsl(193,82%,50%)] text-sm font-semibold uppercase tracking-widest">
                        Our Solutions
                    </motion.span>
                    <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                        className="text-5xl sm:text-6xl font-bold">
                        SaaS Products Built for{' '}
                        <span className="text-[hsl(193,82%,50%)]">Africa</span>
                    </motion.h1>
                    <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                        className="text-[hsl(var(--muted-foreground))] text-xl">
                        Purpose-built platforms with M-Pesa integration, statutory compliance, and 24/7 local support.
                    </motion.p>
                </div>
            </section>

            {/* ── Tab detail ── */}
            <section className="py-16 px-4">
                <div className="max-w-6xl mx-auto">
                    {loading ? <TabSkeleton /> : (
                        <>
                            {/* Tab switcher */}
                            <div className="flex flex-wrap justify-center gap-3 mb-12">
                                {(products || []).map((p, i) => (
                                    <motion.button key={p._id || p.slug}
                                        onClick={() => switchTo(i)}
                                        whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                                        className="relative px-6 py-3 rounded-2xl text-sm font-semibold border transition-all duration-300"
                                        style={active === i
                                            ? { borderColor: p.color || '#1bbde4', color: '#0f172a', backgroundColor: p.color || '#1bbde4' }
                                            : { borderColor: (p.color || '#1bbde4') + '40', color: p.color || '#1bbde4' }}
                                    >
                                        {p.name}
                                        {active === i && (
                                            <motion.span layoutId="tab-dot"
                                                className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-slate-950/50" />
                                        )}
                                    </motion.button>
                                ))}
                            </div>

                            {/* Animated detail card */}
                            {product && (
                                <AnimatePresence mode="wait" custom={dir}>
                                    <motion.div key={product._id || product.slug}
                                        custom={dir} variants={slideVariants}
                                        initial="enter" animate="center" exit="exit"
                                        className="grid lg:grid-cols-2 gap-0 rounded-3xl overflow-hidden border border-[hsl(var(--border))] shadow-2xl"
                                    >
                                        {/* Left — image + metrics */}
                                        <div className="relative min-h-80 lg:min-h-auto">
                                            <img src={product.image} alt={product.name}
                                                className="absolute inset-0 w-full h-full object-cover" />
                                            <div className="absolute inset-0"
                                                style={{ background: `linear-gradient(135deg,${product.color || '#1bbde4'}40 0%,rgba(0,0,0,0.65) 100%)` }} />
                                            <div className="absolute top-6 left-6">
                                                <span className="px-3 py-1 rounded-full text-xs font-bold text-white"
                                                    style={{ backgroundColor: product.color || '#1bbde4' }}>
                                                    {product.badge}
                                                </span>
                                                <h2 className="text-4xl font-black text-white mt-3 drop-shadow-lg">{product.name}</h2>
                                                <p className="text-white/80 text-sm mt-1">{product.tagline}</p>
                                            </div>
                                            {(product.metrics || []).length > 0 && (
                                                <div className="absolute bottom-0 left-0 right-0 p-5 flex gap-3">
                                                    {product.metrics.map(({ value, label }) => (
                                                        <div key={label}
                                                            className="flex-1 bg-white/10 backdrop-blur border border-white/20 rounded-xl px-3 py-3 text-center">
                                                            <div className="text-xl font-bold text-white">{value}</div>
                                                            <div className="text-[10px] text-white/70 mt-0.5 leading-tight">{label}</div>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>

                                        {/* Right — content */}
                                        <div className="bg-[hsl(var(--card))] p-8 flex flex-col justify-between gap-6">
                                            <div className="space-y-5">
                                                <p className="text-[hsl(var(--muted-foreground))] leading-relaxed text-sm">
                                                    {product.description}
                                                </p>
                                                <div>
                                                    <p className="text-xs font-semibold text-[hsl(var(--muted-foreground))] uppercase tracking-wider mb-3">
                                                        Key Features
                                                    </p>
                                                    <ul className="grid sm:grid-cols-2 gap-y-2 gap-x-4">
                                                        {(product.features || []).map(f => (
                                                            <li key={f} className="flex items-start gap-2 text-xs text-[hsl(var(--muted-foreground))]">
                                                                <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 flex-shrink-0"
                                                                    style={{ color: product.color || '#1bbde4' }} />
                                                                {f}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                                {product.audience && (
                                                    <p className="text-[10px] text-[hsl(var(--muted-foreground))] italic border-l-2 pl-3"
                                                        style={{ borderColor: product.color || '#1bbde4' }}>
                                                        Ideal for: {product.audience}
                                                    </p>
                                                )}
                                            </div>
                                            <div className="flex flex-wrap gap-3 pt-2 border-t border-[hsl(var(--border))]">
                                                <Button
                                                    onClick={() => setDemoModal(product)}
                                                    className="rounded-xl gap-2 font-semibold text-slate-950 shadow-md"
                                                    style={{ backgroundColor: product.color || '#1bbde4' }}
                                                >
                                                    <PlayCircle className="w-4 h-4" />
                                                    Request a Demo
                                                </Button>
                                                <Link to="/contact">
                                                    <Button variant="outline" className="rounded-xl gap-2 font-semibold">
                                                        Get Pricing <ChevronRight className="w-4 h-4" />
                                                    </Button>
                                                </Link>
                                            </div>
                                        </div>
                                    </motion.div>
                                </AnimatePresence>
                            )}

                            {/* Dots */}
                            <div className="flex justify-center gap-3 mt-8">
                                {(products || []).map((p, i) => (
                                    <button key={p._id || p.slug} onClick={() => switchTo(i)}
                                        className="w-2.5 h-2.5 rounded-full transition-all duration-300"
                                        style={active === i
                                            ? { backgroundColor: p.color || '#1bbde4', transform: 'scale(1.4)' }
                                            : { backgroundColor: 'hsl(var(--border))', transform: 'scale(1)' }}
                                        aria-label={p.name} />
                                ))}
                            </div>
                        </>
                    )}
                </div>
            </section>

            {/* ── Compare cards ── */}
            <section className="py-16 px-4 bg-[hsl(var(--muted)/0.3)]">
                <div className="max-w-6xl mx-auto">
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                        className="text-center mb-12 space-y-3">
                        <h2 className="text-3xl font-bold">Compare Our Products</h2>
                        <p className="text-[hsl(var(--muted-foreground))]">
                            Each platform is purpose-built — pick what fits your business.
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {loading
                            ? [1, 2, 3].map(i => <CardSkeleton key={i} />)
                            : (products || []).map((p, i) => (
                                <motion.div key={p._id || p.slug}
                                    initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }} transition={{ delay: i * 0.12 }}
                                    whileHover={{ y: -6 }}
                                    className="group relative rounded-2xl border bg-[hsl(var(--card))] overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300"
                                    style={{ borderColor: (p.color || '#1bbde4') + '30' }}
                                    onClick={() => setDemoModal(p)}
                                >
                                    <div className="h-1.5 w-full" style={{ backgroundColor: p.color || '#1bbde4' }} />
                                    <div className="p-6 space-y-4">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <h3 className="text-xl font-bold" style={{ color: p.color || '#1bbde4' }}>{p.name}</h3>
                                                <p className="text-xs text-[hsl(var(--muted-foreground))] mt-0.5">{p.tagline}</p>
                                            </div>
                                            {p.badge && (
                                                <span className="text-[10px] px-2 py-1 rounded-full font-bold text-white"
                                                    style={{ backgroundColor: p.color || '#1bbde4' }}>
                                                    {p.badge}
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-sm text-[hsl(var(--muted-foreground))] leading-relaxed line-clamp-3">
                                            {p.description}
                                        </p>
                                        <ul className="space-y-1.5">
                                            {(p.features || []).slice(0, 4).map(f => (
                                                <li key={f} className="flex items-center gap-2 text-xs text-[hsl(var(--muted-foreground))]">
                                                    <CheckCircle2 className="w-3 h-3 flex-shrink-0" style={{ color: p.color || '#1bbde4' }} />
                                                    {f}
                                                </li>
                                            ))}
                                        </ul>
                                        <div
                                            className="flex items-center gap-1.5 text-xs font-semibold mt-1 px-3 py-2 rounded-xl border transition-all group-hover:gap-2"
                                            style={{
                                                borderColor: (p.color || '#1bbde4') + '40',
                                                color: p.color || '#1bbde4',
                                                background: (p.color || '#1bbde4') + '08',
                                            }}
                                        >
                                            <PlayCircle className="w-3.5 h-3.5" />
                                            Request a Demo
                                        </div>
                                    </div>
                                </motion.div>
                            ))
                        }
                    </div>
                </div>
            </section>

            <CTASection />

            {/* Demo request modal — pre-filled with product */}
            {demoModal && (
                <DemoModal
                    product={demoModal}
                    onClose={() => setDemoModal(null)}
                />
            )}
        </div>
    )
}
