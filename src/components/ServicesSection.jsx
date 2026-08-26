import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useFetch } from '@/hooks/useFetch'
import { publicApi } from '@/lib/api'
import { FALLBACK_SERVICES } from '@/lib/fallbackData'
import { getServiceIcon } from '@/lib/serviceIcons'

const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: (i) => ({
        opacity: 1, y: 0,
        transition: { duration: 0.65, delay: i * 0.15, ease: [0.25, 0.46, 0.45, 0.94] },
    }),
}

// Skeleton card shown while loading
function SkeletonCard() {
    return (
        <div className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] overflow-hidden animate-pulse">
            <div className="h-48 bg-[hsl(var(--muted))]" />
            <div className="p-6 space-y-3">
                <div className="h-5 w-3/4 bg-[hsl(var(--muted))] rounded" />
                <div className="h-3 w-full bg-[hsl(var(--muted))] rounded" />
                <div className="h-3 w-5/6 bg-[hsl(var(--muted))] rounded" />
                <div className="flex gap-2 pt-2">
                    {[1, 2, 3].map(i => <div key={i} className="h-6 w-20 bg-[hsl(var(--muted))] rounded-full" />)}
                </div>
            </div>
        </div>
    )
}

export default function ServicesSection() {
    const ref = useRef(null)
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
    const headerY = useTransform(scrollYProgress, [0, 0.3], [40, 0])
    const headerOp = useTransform(scrollYProgress, [0, 0.2], [0, 1])

    // Fetch first 3 published services; fall back to first 3 from static data
    const { data: services, loading } = useFetch(
        publicApi.getServices,
        FALLBACK_SERVICES
    )


    // Show max 3 on the homepage
    const displayed = (services || []).slice(0, 3)

    return (
        <section ref={ref} className="py-24 px-4">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <motion.div
                    style={{ y: headerY, opacity: headerOp }}
                    className="text-center mb-16 space-y-4"
                >
                    <span className="inline-block text-[hsl(193,82%,50%)] text-sm font-semibold uppercase tracking-widest">
                        What We Do
                    </span>
                    <h2 className="text-4xl sm:text-5xl font-bold">Our Services</h2>
                    <p className="text-[hsl(var(--muted-foreground))] max-w-2xl mx-auto text-lg">
                        From custom software development to cloud infrastructure and AI workflow automation,
                        our services are engineered to streamline your operations.
                    </p>
                </motion.div>

                {/* Cards */}
                <div className="grid md:grid-cols-3 gap-8">
                    {loading
                        ? [1, 2, 3].map(i => <SkeletonCard key={i} />)
                        : displayed.map((service, i) => {
                            const Icon = getServiceIcon(service.icon, service.category)
                            const color = service.color || '#1bbde4'
                            return (
                                <motion.div
                                    key={service._id || service.slug}
                                    custom={i}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true }}
                                    variants={fadeUp}
                                    className="group relative rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                                >
                                    {/* Image */}
                                    <div className="relative h-48 overflow-hidden">
                                        <img
                                            src={service.image}
                                            alt={service.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--card))] via-transparent to-transparent" />
                                        {/* Lucide icon badge — never text */}
                                        <div
                                            className="absolute bottom-4 left-5 w-12 h-12 rounded-xl flex items-center justify-center shadow-lg"
                                            style={{ backgroundColor: color + '22', border: `1px solid ${color}44` }}
                                        >
                                            <Icon className="w-6 h-6" style={{ color }} />
                                        </div>
                                    </div>

                                    <div className="p-6 space-y-4">
                                        <h3 className="text-xl font-bold">{service.title}</h3>
                                        <p className="text-[hsl(var(--muted-foreground))] text-sm leading-relaxed line-clamp-3">
                                            {service.shortDesc || service.description}
                                        </p>

                                        {/* Feature pills — first 4 */}
                                        <div className="flex flex-wrap gap-2">
                                            {(service.features || []).slice(0, 4).map(f => (
                                                <span
                                                    key={f}
                                                    className="text-xs px-2.5 py-1 rounded-full border font-medium"
                                                    style={{ borderColor: color + '50', color }}
                                                >
                                                    {f}
                                                </span>
                                            ))}
                                        </div>

                                        <Link
                                            to="/services"
                                            className="inline-flex items-center gap-1 text-sm font-semibold mt-2 group/link"
                                            style={{ color }}
                                        >
                                            Learn more
                                            <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                                        </Link>
                                    </div>

                                    {/* Bottom accent line */}
                                    <div
                                        className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-500"
                                        style={{ background: `linear-gradient(to right, ${color}, transparent)` }}
                                    />
                                </motion.div>
                            )
                        })
                    }
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                    className="text-center mt-12"
                >
                    <Link
                        to="/services"
                        className="inline-flex items-center gap-2 text-[hsl(193,82%,50%)] font-semibold hover:underline"
                    >
                        View all services <ArrowRight className="w-4 h-4" />
                    </Link>
                </motion.div>
            </div>
        </section>
    )
}
