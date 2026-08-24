import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { Code2, Cloud, BrainCircuit, ArrowRight } from 'lucide-react'

const services = [
    {
        icon: Code2,
        color: '#1bbde4',
        title: 'Custom Software Development',
        description:
            'We deliver software systems that drive efficiency, scale effortlessly, and produce measurable business impact. We understand your business, design the right solution, build with precision, and provide continuous support.',
        features: ['Web & Mobile Apps', 'ERP & CRM Systems', 'API Integrations', 'Ongoing Support'],
        link: '/services',
        image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&q=80',
    },
    {
        icon: Cloud,
        color: '#a78bfa',
        title: 'Cloud Infrastructure Setup',
        description:
            'Through strategic partnerships with top-tier cloud providers and a dependable reseller network, we deliver robust, future-proof systems. Seamless execution, continuous support, and measurable business impact.',
        features: ['AWS / GCP / Azure', 'CI/CD Pipelines', 'Auto-scaling', '24/7 Monitoring'],
        link: '/services',
        image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&q=80',
    },
    {
        icon: BrainCircuit,
        color: '#34d399',
        title: 'AI-Powered Workflow Automation',
        description:
            'We transform businesses through AI-powered automation that drives efficiency, accuracy, and scalability. Intelligent systems that streamline operations, enhance customer experiences, and deliver actionable insights.',
        features: ['Process Automation', 'AI Chatbots', 'Predictive Analytics', 'ML Integration'],
        link: '/services',
        image: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80',
    },
]

const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: (i) => ({
        opacity: 1, y: 0,
        transition: { duration: 0.65, delay: i * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }
    }),
}

export default function ServicesSection() {
    const ref = useRef(null)
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
    const headerY = useTransform(scrollYProgress, [0, 0.3], [40, 0])
    const headerOp = useTransform(scrollYProgress, [0, 0.2], [0, 1])
    return (
        <section ref={ref} className="py-24 px-4">
            <div className="max-w-6xl mx-auto">
                {/* Header with scroll-driven motion */}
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
                    {services.map((service, i) => {
                        const Icon = service.icon
                        return (
                            <motion.div
                                key={service.title}
                                custom={i}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                variants={fadeUp}
                                className="group relative rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                            >
                                {/* Service image */}
                                <div className="relative h-48 overflow-hidden">
                                    <img
                                        src={service.image}
                                        alt={service.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--card))] via-transparent to-transparent" />
                                    {/* Icon badge */}
                                    <div
                                        className="absolute bottom-4 left-5 w-12 h-12 rounded-xl flex items-center justify-center shadow-lg"
                                        style={{ backgroundColor: service.color + '22', border: `1px solid ${service.color}44` }}
                                    >
                                        <Icon className="w-6 h-6" style={{ color: service.color }} />
                                    </div>
                                </div>

                                <div className="p-6 space-y-4">
                                    <h3 className="text-xl font-bold">{service.title}</h3>
                                    <p className="text-[hsl(var(--muted-foreground))] text-sm leading-relaxed">
                                        {service.description}
                                    </p>

                                    {/* Feature pills */}
                                    <div className="flex flex-wrap gap-2">
                                        {service.features.map(f => (
                                            <span
                                                key={f}
                                                className="text-xs px-2.5 py-1 rounded-full border font-medium"
                                                style={{ borderColor: service.color + '50', color: service.color }}
                                            >
                                                {f}
                                            </span>
                                        ))}
                                    </div>

                                    <Link
                                        to={service.link}
                                        className="inline-flex items-center gap-1 text-sm font-semibold mt-2 group/link"
                                        style={{ color: service.color }}
                                    >
                                        Learn more
                                        <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                                    </Link>
                                </div>

                                {/* Bottom accent line */}
                                <div
                                    className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-500"
                                    style={{ background: `linear-gradient(to right, ${service.color}, transparent)` }}
                                />
                            </motion.div>
                        )
                    })}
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
