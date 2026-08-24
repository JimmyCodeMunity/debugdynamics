import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { Code2, Cloud, BrainCircuit, Monitor, Smartphone, Database, ArrowRight, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import CTASection from '@/components/CTASection'

const services = [
    {
        icon: Code2,
        color: '#1bbde4',
        title: 'Custom Software Development',
        description:
            'By combining innovation, reliability, and deep technical expertise, we deliver software systems that drive efficiency, scale effortlessly, and produce measurable business impact. Our approach is simple and proven — we understand your business, design the right solution, build with precision, and provide continuous support.',
        features: [
            'Business analysis & requirements gathering',
            'Web application development',
            'ERP & CRM systems',
            'API design and integrations',
            'Quality assurance & testing',
            'Ongoing maintenance & support',
        ],
        image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80',
    },
    {
        icon: Cloud,
        color: '#a78bfa',
        title: 'Cloud Infrastructure Setup',
        description:
            'Through strategic partnerships with top-tier cloud providers and a dependable reseller network, we deliver robust, future-proof systems you can trust. Our commitment goes beyond deployment — we ensure seamless execution, continuous support, and measurable business impact.',
        features: [
            'AWS, GCP & Azure deployment',
            'CI/CD pipeline setup',
            'Auto-scaling & load balancing',
            'Database optimization',
            '24/7 infrastructure monitoring',
            'Disaster recovery planning',
        ],
        image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&q=80',
    },
    {
        icon: BrainCircuit,
        color: '#34d399',
        title: 'AI-Powered Workflow Automation',
        description:
            'We transform businesses through AI-powered automation that drives efficiency, accuracy, and scalability. We design intelligent systems that streamline operations, enhance customer experiences, and deliver actionable insights — ensuring you stay ahead in a rapidly evolving digital landscape.',
        features: [
            'Process automation & RPA',
            'AI chatbots & virtual assistants',
            'Predictive analytics & reporting',
            'Machine learning model integration',
            'Document processing automation',
            'Custom AI workflow design',
        ],
        image: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80',
    },
    {
        icon: Monitor,
        color: '#f59e0b',
        title: 'Web Development',
        description:
            'We craft high-performance, visually stunning web applications using modern frameworks. From landing pages to complex enterprise portals, every pixel is crafted for impact, speed, and accessibility.',
        features: [
            'React, Next.js & Vue.js development',
            'Progressive Web Apps (PWA)',
            'E-commerce platforms',
            'Admin dashboards & portals',
            'SEO optimization',
            'Performance & Core Web Vitals',
        ],
        image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&q=80',
    },
    {
        icon: Smartphone,
        color: '#fb7185',
        title: 'Mobile App Development',
        description:
            'We build native and cross-platform mobile applications that deliver seamless user experiences on both iOS and Android. Fully integrated with M-Pesa and local payment gateways for the Kenyan market.',
        features: [
            'Native iOS & Android development',
            'React Native & Flutter',
            'M-Pesa & mobile payments',
            'Offline-first architecture',
            'Push notifications',
            'App Store & Play Store deployment',
        ],
        image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80',
    },
    {
        icon: Database,
        color: '#60a5fa',
        title: 'Database Design & Optimization',
        description:
            'Solid data architecture is the backbone of every great system. We design, migrate, and optimize databases for performance, scalability, and security — whether relational or NoSQL.',
        features: [
            'Database architecture design',
            'MySQL, PostgreSQL & MongoDB',
            'Performance tuning & indexing',
            'Data migration services',
            'Backup & recovery strategies',
            'Real-time data pipelines',
        ],
        image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80',
    },
]

const process = [
    { step: '01', title: 'Discovery', description: 'We deep-dive into your business, goals, and pain points to fully understand what needs to be built.' },
    { step: '02', title: 'Design', description: 'Our team designs architecture, UI/UX wireframes, and a detailed technical specification.' },
    { step: '03', title: 'Build', description: 'We develop with precision using agile sprints, with regular demos and your feedback at every stage.' },
    { step: '04', title: 'Deploy', description: 'We launch your system with full testing, training, and a seamless go-live transition plan.' },
    { step: '05', title: 'Support', description: 'Post-launch, we stay with you — monitoring, updating, and scaling as your business grows.' },
]

export default function Services() {
    return (
        <div className="pt-24">
            {/* Hero */}
            <section className="relative py-20 px-4 text-center overflow-hidden">
                <div className="absolute inset-0 -z-10">
                    <img
                        src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1600&q=80"
                        alt=""
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-[hsl(var(--background)/0.95)] via-[hsl(var(--background)/0.88)] to-[hsl(var(--background))]" />
                </div>
                <div className="max-w-3xl mx-auto space-y-5">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-block text-[hsl(193,82%,50%)] text-sm font-semibold uppercase tracking-widest"
                    >
                        What We Offer
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl sm:text-6xl font-bold"
                    >
                        Our <span className="text-[hsl(193,82%,50%)]">Services</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-[hsl(var(--muted-foreground))] text-xl"
                    >
                        End-to-end technology services engineered to streamline your operations
                        and drive measurable business growth.
                    </motion.p>
                </div>
            </section>

            {/* Services grid */}
            <section className="py-20 px-4">
                <div className="max-w-6xl mx-auto space-y-16">
                    {services.map((service, i) => {
                        const Icon = service.icon
                        const isEven = i % 2 === 1
                        return (
                            <motion.div
                                key={service.title}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.7 }}
                                className={`grid lg:grid-cols-2 gap-12 items-center ${isEven ? 'lg:grid-flow-dense' : ''}`}
                            >
                                {/* Image */}
                                <div className={`relative ${isEven ? 'lg:col-start-2' : ''}`}>
                                    <div className="relative rounded-2xl overflow-hidden shadow-xl group">
                                        <img
                                            src={service.image}
                                            alt={service.title}
                                            className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                        <div
                                            className="absolute inset-0"
                                            style={{ background: `linear-gradient(135deg, ${service.color}25, transparent 60%)` }}
                                        />
                                        <div
                                            className="absolute top-5 left-5 w-12 h-12 rounded-xl flex items-center justify-center"
                                            style={{ backgroundColor: service.color + '20', border: `1px solid ${service.color}40` }}
                                        >
                                            <Icon className="w-6 h-6" style={{ color: service.color }} />
                                        </div>
                                    </div>
                                    <div
                                        className="absolute -inset-3 rounded-3xl blur-3xl opacity-15 -z-10"
                                        style={{ backgroundColor: service.color }}
                                    />
                                </div>

                                {/* Content */}
                                <div className={`space-y-5 ${isEven ? 'lg:col-start-1' : ''}`}>
                                    <h2 className="text-2xl font-bold">{service.title}</h2>
                                    <p className="text-[hsl(var(--muted-foreground))] leading-relaxed text-sm">
                                        {service.description}
                                    </p>
                                    <ul className="grid sm:grid-cols-2 gap-2">
                                        {service.features.map(f => (
                                            <li key={f} className="flex items-center gap-2 text-sm">
                                                <CheckCircle2 className="w-4 h-4 flex-shrink-0" style={{ color: service.color }} />
                                                <span className="text-[hsl(var(--muted-foreground))]">{f}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <Link to="/contact">
                                        <Button
                                            className="rounded-xl gap-2 font-semibold mt-2 text-slate-950"
                                            style={{ backgroundColor: service.color }}
                                        >
                                            Get a Quote <ArrowRight className="w-4 h-4" />
                                        </Button>
                                    </Link>
                                </div>
                            </motion.div>
                        )
                    })}
                </div>
            </section>

            {/* Process */}
            <section className="py-20 px-4 bg-[hsl(var(--muted)/0.3)]">
                <div className="max-w-6xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-14 space-y-3"
                    >
                        <span className="inline-block text-[hsl(193,82%,50%)] text-sm font-semibold uppercase tracking-widest">
                            How We Work
                        </span>
                        <h2 className="text-4xl font-bold">Our Process</h2>
                        <p className="text-[hsl(var(--muted-foreground))] max-w-xl mx-auto">
                            A proven, structured approach that ensures your project is delivered on time, on budget, and beyond expectations.
                        </p>
                    </motion.div>

                    <div className="relative">
                        {/* Connecting line */}
                        <div className="hidden lg:block absolute top-10 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-transparent via-[hsl(193,82%,50%,0.4)] to-transparent" />

                        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8">
                            {process.map((step, i) => (
                                <motion.div
                                    key={step.step}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.12 }}
                                    className="relative text-center space-y-3"
                                >
                                    <div className="w-20 h-20 rounded-2xl bg-[hsl(var(--card))] border-2 border-[hsl(193,82%,50%,0.3)] flex items-center justify-center mx-auto text-2xl font-bold text-[hsl(193,82%,50%)] relative z-10">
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

            <CTASection />
        </div>
    )
}
