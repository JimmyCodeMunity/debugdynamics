import { motion } from 'motion/react'
import { Button } from './ui/button'

const HERO_BG =
    'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1920&q=80'
const HERO_IMG =
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80'

const features = [
    {
        title: 'Scalability',
        description:
            'Easily scale your applications to meet growing demand without performance hiccups.',
        icon: '⚡',
    },
    {
        title: 'User-Friendly Interface',
        description:
            'Intuitive design ensures a smooth user experience for both employees and clients.',
        icon: '✨',
    },
    {
        title: 'Robust Security',
        description:
            'Advanced security protocols protect your data and ensure compliance with industry standards.',
        icon: '🛡️',
    },
]

const unique = [
    { title: 'Real-Time Analytics', icon: '📊' },
    { title: 'Integration Capabilities', icon: '🔌' },
    { title: '24/7 Support', icon: '🕐' },
    { title: 'Customizable Solutions', icon: '⚙️' },
]

const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}

const Hero = () => {
    return (
        <section className="relative overflow-hidden">
            {/* Background image with overlay */}
            <div className="absolute inset-0 -z-10">
                <img
                    src={HERO_BG}
                    alt=""
                    aria-hidden="true"
                    className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--background)/0.92)] via-[hsl(var(--background)/0.82)] to-[hsl(var(--background)/0.70)]" />
            </div>

            <motion.div
                initial="hidden"
                animate="show"
                variants={stagger}
                className="mx-auto max-w-7xl px-4 md:px-5 pt-20 pb-10"
            >
                {/* Two-column: left text, right image */}
                <div className="grid items-center gap-10 lg:grid-cols-2">
                    {/* Left — text */}
                    <motion.div variants={stagger} className="flex flex-col items-start gap-6">
                        <motion.span
                            variants={fadeUp}
                            className="inline-flex items-center gap-2 rounded-full bg-[#1bbde4]/15 px-3 py-1 text-xs font-medium text-[#1bbde4]"
                        >
                            <span className="inline-block h-1.5 w-1.5 rounded-full bg-pink-500" />
                            Debug Dynamics
                        </motion.span>

                        <motion.h1
                            variants={fadeUp}
                            className="text-4xl font-bold leading-tight tracking-tight text-[hsl(var(--foreground))] sm:text-5xl"
                        >
                            Transforming Business Through{' '}
                            <span className="text-[#1bbde4]">Technology</span>
                        </motion.h1>

                        <motion.p
                            variants={fadeUp}
                            className="max-w-xl text-lg leading-relaxed text-[hsl(var(--muted-foreground))]"
                        >
                            At Debug Dynamics, we develop scalable and high-performance business systems
                            that drive growth and efficiency. Our tailored SaaS platforms and software
                            solutions are designed to meet the unique needs of various industries in Kenya
                            and beyond.
                        </motion.p>

                        <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-4">
                            <Button size="lg" className="bg-[#1bbde4] hover:bg-[#1bbde4]/90">
                                Get Started
                            </Button>
                            <Button size="lg" variant="outline">
                                Learn More About Us
                            </Button>
                        </motion.div>
                    </motion.div>

                    {/* Right — image */}
                    <motion.div
                        variants={{
                            hidden: { opacity: 0, x: 40 },
                            show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: 'easeOut' } },
                        }}
                        className="relative"
                    >
                        <div className="absolute -inset-3 -z-10 rounded-3xl bg-[#1bbde4]/20 blur-2xl" />
                        <img
                            src={HERO_IMG}
                            alt="Debug Dynamics analytics dashboard"
                            className="w-full rounded-2xl border border-[hsl(var(--border))] object-cover shadow-2xl"
                        />
                    </motion.div>
                </div>

                {/* Feature cards */}
                <motion.div
                    variants={stagger}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                    className="mt-14 grid gap-6 sm:grid-cols-3"
                >
                    {features.map((f) => (
                        <motion.div
                            key={f.title}
                            variants={fadeUp}
                            className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card)/0.7)] p-6 backdrop-blur-sm transition-all duration-200 hover:border-[#1bbde4]/50 hover:shadow-lg"
                        >
                            <span className="text-2xl" role="img" aria-label={f.title}>
                                {f.icon}
                            </span>
                            <h3 className="mt-3 font-semibold text-[hsl(var(--foreground))]">
                                {f.title}
                            </h3>
                            <p className="mt-1 text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">
                                {f.description}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>
            </motion.div>

            {/* What Makes Us Unique? */}
            <motion.div
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                variants={stagger}
                className="mx-auto max-w-7xl px-4 md:px-5 py-16"
            >
                <motion.div variants={fadeUp} className="mx-auto max-w-3xl text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-[hsl(var(--foreground))]">
                        What Makes Us Unique?
                    </h2>
                    <p className="mt-4 text-[hsl(var(--muted-foreground))]">
                        We don't just develop systems — we design tools that solve real operational
                        problems, streamline workflows, and help businesses grow with confidence. Debug
                        Dynamics is committed to shaping the future of technology, through innovation,
                        collaboration, and excellence. Our mission is to deliver reliable, high-quality
                        solutions that drive business success.
                    </p>
                </motion.div>

                <motion.div
                    variants={stagger}
                    className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
                >
                    {unique.map((u) => (
                        <motion.div
                            key={u.title}
                            variants={fadeUp}
                            className="flex items-center gap-3 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card)/0.6)] px-5 py-4 backdrop-blur-sm transition-all duration-200 hover:border-[#1bbde4]/50 hover:shadow-md"
                        >
                            <span className="text-xl" role="img" aria-label={u.title}>
                                {u.icon}
                            </span>
                            <span className="font-medium text-[hsl(var(--foreground))]">
                                {u.title}
                            </span>
                        </motion.div>
                    ))}
                </motion.div>
            </motion.div>
        </section>
    )
}

export default Hero
