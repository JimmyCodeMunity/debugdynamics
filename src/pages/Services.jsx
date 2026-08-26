import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Code2Icon, DatabaseArrowUp, HelpCircle, HomeIcon, PenIcon, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import CTASection from '@/components/CTASection'
import { useFetch } from '@/hooks/useFetch'
import { publicApi } from '@/lib/api'
import { FALLBACK_SERVICES } from '@/lib/fallbackData'
import { getServiceIcon } from '@/lib/serviceIcons'

// ── Process steps — always static ───────────────────────────────────────────
const process = [
    { step: <Search />, title: 'Discovery', description: 'We deep-dive into your business, goals, and pain points to fully understand what needs to be built.' },
    { step: <PenIcon />, title: 'Design', description: 'Our team designs architecture, UI/UX wireframes, and a detailed technical specification.' },
    { step: <Code2Icon />, title: 'Build', description: 'We develop with precision using agile sprints, with regular demos and your feedback at every stage.' },
    { step: <DatabaseArrowUp />, title: 'Deploy', description: 'We launch your system with full testing, training, and a seamless go-live transition plan.' },
    { step: <HelpCircle />, title: 'Support', description: 'Post-launch, we stay with you — monitoring, updating, and scaling as your business grows.' },
]

// ── Skeleton ─────────────────────────────────────────────────────────────────
function ServiceSkeleton({ isEven }) {
    return (
        <div className={`grid lg:grid-cols-2 gap-12 items-center ${isEven ? 'lg:grid-flow-dense' : ''}`}>
            <div className={`h-64 rounded-2xl bg-[hsl(var(--muted))] animate-pulse ${isEven ? 'lg:col-start-2' : ''}`} />
            <div className={`space-y-4 ${isEven ? 'lg:col-start-1' : ''}`}>
                <div className="h-7 w-1/2 bg-[hsl(var(--muted))] rounded animate-pulse" />
                <div className="h-4 w-full bg-[hsl(var(--muted))] rounded animate-pulse" />
                <div className="h-4 w-5/6 bg-[hsl(var(--muted))] rounded animate-pulse" />
                <div className="grid sm:grid-cols-2 gap-2 pt-2">
                    {[1, 2, 3, 4, 5, 6].map(i => <div key={i} className="h-4 bg-[hsl(var(--muted))] rounded animate-pulse" />)}
                </div>
                <div className="h-10 w-32 bg-[hsl(var(--muted))] rounded-xl animate-pulse mt-2" />
            </div>
        </div>
    )
}

export const OurProcess = () => {
    return (
        <section className="py-20 px-4 bg-[hsl(var(--muted)/0.3)]">
            <div className="max-w-6xl mx-auto">
                <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                    className="text-center mb-14 space-y-3">
                    <span className="inline-block text-[hsl(193,82%,50%)] text-sm font-semibold uppercase tracking-widest">How We Work</span>
                    <h2 className="text-4xl font-bold">Our Process</h2>
                    <p className="text-[hsl(var(--muted-foreground))] max-w-xl mx-auto">
                        A proven, structured approach that ensures your project is delivered on time, on budget, and beyond expectations.
                    </p>
                </motion.div>
                <div className="relative">
                    <div className="hidden lg:block absolute top-10 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-transparent via-[hsl(193,82%,50%,0.4)] to-transparent" />
                    <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8">
                        {process.map((step, i) => (
                            <motion.div key={step.step} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }} transition={{ delay: i * 0.12 }} className="relative text-center space-y-3">
                                <div className="w-20 h-20 rounded-2xl bg-[hsl(var(--card))] border-2 border-[hsl(193,82%,50%,0.3)] flex items-center justify-center mx-auto text-2xl font-bold text-[hsl(193,82%,50%)]">
                                    {step.step}
                                </div>
                                <h3 className="font-bold">{step.title}</h3>
                                <p className="text-xs text-[hsl(var(--muted-foreground))] leading-relaxed">{step.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default function Services() {
    const { data: services, loading } = useFetch(publicApi.getServices, FALLBACK_SERVICES)


    return (
        <div className="pt-24">
            {/* ── Hero ── */}
            <section className="relative py-20 px-4 text-center overflow-hidden">
                <div className="absolute inset-0 -z-10">
                    <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1600&q=80" alt="" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-b from-[hsl(var(--background)/0.95)] via-[hsl(var(--background)/0.88)] to-[hsl(var(--background))]" />
                </div>
                <div className="max-w-3xl mx-auto space-y-5">
                    <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                        className="inline-block text-[hsl(193,82%,50%)] text-sm font-semibold uppercase tracking-widest">
                        What We Offer
                    </motion.span>
                    <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                        className="text-5xl sm:text-6xl font-bold">
                        Our <span className="text-[hsl(193,82%,50%)]">Services</span>
                    </motion.h1>
                    <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                        className="text-[hsl(var(--muted-foreground))] text-xl">
                        End-to-end technology services engineered to streamline your operations and drive measurable business growth.
                    </motion.p>
                </div>
            </section>

            {/* ── Services list ── */}
            <section className="py-20 px-4">
                <div className="max-w-6xl mx-auto space-y-16">
                    {loading
                        ? [0, 1, 2, 3, 4, 5].map(i => <ServiceSkeleton key={i} isEven={i % 2 === 1} />)
                        : (services || []).map((service, i) => {
                            const Icon = getServiceIcon(service.icon, service.category)
                            const isEven = i % 2 === 1
                            const color = service.color || '#1bbde4'
                            return (
                                <motion.div
                                    key={service._id || service.slug}
                                    initial={{ opacity: 0, y: 50 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.7 }}
                                    className={`grid lg:grid-cols-2 gap-12 items-center ${isEven ? 'lg:grid-flow-dense' : ''}`}
                                >
                                    {/* Image */}
                                    <div className={`relative ${isEven ? 'lg:col-start-2' : ''}`}>
                                        <div className="relative rounded-2xl overflow-hidden shadow-xl group">
                                            <img src={service.image} alt={service.title}
                                                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500" />
                                            <div className="absolute inset-0" style={{ background: `linear-gradient(135deg,${color}25,transparent 60%)` }} />
                                            {/* Icon badge — no emojis, uses real icon */}
                                            <div className="absolute top-5 left-5 w-12 h-12 rounded-xl flex items-center justify-center"
                                                style={{ backgroundColor: color + '20', border: `1px solid ${color}40` }}>
                                                <Icon className="w-6 h-6" style={{ color }} />
                                            </div>
                                        </div>
                                        <div className="absolute -inset-3 rounded-3xl blur-3xl opacity-15 -z-10" style={{ backgroundColor: color }} />
                                    </div>

                                    {/* Content */}
                                    <div className={`space-y-5 ${isEven ? 'lg:col-start-1' : ''}`}>
                                        <h2 className="text-2xl font-bold">{service.title}</h2>
                                        <p className="text-[hsl(var(--muted-foreground))] leading-relaxed text-sm">{service.description}</p>
                                        <ul className="grid sm:grid-cols-2 gap-2">
                                            {(service.features || []).map(f => (
                                                <li key={f} className="flex items-center gap-2 text-sm">
                                                    <CheckCircle2 className="w-4 h-4 flex-shrink-0" style={{ color }} />
                                                    <span className="text-[hsl(var(--muted-foreground))]">{f}</span>
                                                </li>
                                            ))}
                                        </ul>
                                        <Link to="/contact">
                                            <Button className="rounded-xl gap-2 font-semibold mt-2 text-slate-950 text-white" style={{ backgroundColor: color }}>
                                                Get a Quote <ArrowRight className="w-4 h-4" />
                                            </Button>
                                        </Link>
                                    </div>
                                </motion.div>
                            )
                        })
                    }
                </div>
            </section>

            {/* ── Process ── */}
            <OurProcess />


            <CTASection />
        </div>
    )
}
