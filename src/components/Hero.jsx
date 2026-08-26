import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react'
import { useRef, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { Button } from './ui/button'
import InquiryModal from './InquiryModal'

// ── Rotating words ──────────────────────────────────────────────────────────
const rotatingWords = [
    'Technology',
    'Innovation',
    'Automation',
    'Intelligence',
    'Excellence',
    'Software',
]

function WordRotate({ words, interval = 2600 }) {
    const [index, setIndex] = useState(0)

    useEffect(() => {
        const t = setInterval(() => setIndex(i => (i + 1) % words.length), interval)
        return () => clearInterval(t)
    }, [words.length, interval])

    return (
        <span className="relative inline-block overflow-hidden align-bottom h-[1.1em]">
            <AnimatePresence mode="wait">
                <motion.span
                    key={words[index]}
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    exit={{ y: '-100%', opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-[hsl(193,82%,50%)] via-cyan-300 to-[hsl(193,82%,70%)]"
                >
                    {words[index]}
                </motion.span>
            </AnimatePresence>
        </span>
    )
}

// ── Stats ───────────────────────────────────────────────────────────────────
const stats = [
    { value: '125+', label: 'Projects Delivered' },
    { value: '52+', label: 'Happy Clients' },
    { value: '5+', label: 'Years Experience' },
    { value: '99.9%', label: 'Uptime SLA' },
]

const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
}
const item = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
}

export default function Hero() {
    const ref = useRef(null)
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
    const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
    const textY = useTransform(scrollYProgress, [0, 1], ['0%', '15%'])
    const opac = useTransform(scrollYProgress, [0, 0.6], [1, 0])
    const [open, setOpen] = useState(false)

    return (
        <section ref={ref} className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
            {/* Parallax bg */}
            <motion.div className="absolute inset-0 z-0" style={{ y: bgY }}>
                <img
                    src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80"
                    alt="Technology background"
                    className="w-full h-full object-cover object-center scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-slate-950/92 via-slate-900/82 to-[hsl(193,60%,10%)]/90" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,hsl(193,82%,50%,0.28),transparent)]" />
            </motion.div>

            {/* Grid overlay */}
            <div
                aria-hidden="true"
                className="absolute inset-0 z-0 opacity-[0.07]"
                style={{
                    backgroundImage: 'linear-gradient(hsl(193,82%,60%) 1px,transparent 1px),linear-gradient(90deg,hsl(193,82%,60%) 1px,transparent 1px)',
                    backgroundSize: '60px 60px',
                }}
            />

            {/* Orbs */}
            <motion.div animate={{ y: [0, -28, 0], opacity: [0.25, 0.55, 0.25] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-1/4 left-[12%] w-72 h-72 rounded-full bg-[hsl(193,82%,50%,0.12)] blur-3xl z-0 pointer-events-none" />
            <motion.div animate={{ y: [0, 22, 0], opacity: [0.15, 0.45, 0.15] }} transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
                className="absolute bottom-1/3 right-[10%] w-96 h-96 rounded-full bg-purple-600/10 blur-3xl z-0 pointer-events-none" />
            <motion.div animate={{ x: [0, 18, 0], opacity: [0.1, 0.3, 0.1] }} transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
                className="absolute top-2/3 left-1/2 w-64 h-64 rounded-full bg-amber-500/8 blur-3xl z-0 pointer-events-none" />

            {/* Content */}
            <motion.div
                style={{ y: textY, opacity: opac }}
                className="relative z-10 max-w-5xl md:mt-0 mt-32 mx-auto px-4 text-center flex flex-col items-center gap-8"
            >
                <motion.div variants={container} initial="hidden" animate="visible" className="flex flex-col items-center gap-8">
                    {/* Eyebrow */}
                    <motion.div
                        variants={item}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[hsl(193,82%,50%,0.4)] bg-[hsl(193,82%,50%,0.08)] text-[hsl(193,82%,65%)] text-sm font-medium"
                    >
                        <motion.span
                            animate={{ scale: [1, 1.3, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="w-2 h-2 rounded-full bg-[hsl(193,82%,50%)]"
                        />
                        Kenya's Leading Software Company
                    </motion.div>

                    {/* Headline with word rotate */}
                    <motion.h1
                        variants={item}
                        className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.12] tracking-tight"
                    >
                        Transforming Business
                        <br />
                        Through{' '}
                        <WordRotate words={rotatingWords} />
                    </motion.h1>

                    {/* Sub */}
                    <motion.p variants={item} className="max-w-2xl text-lg sm:text-xl text-slate-300/90 leading-relaxed">
                        At Debug Dynamics, we develop scalable and high-performance business systems
                        that drive growth and efficiency — tailored for industries across Kenya and beyond.
                    </motion.p>

                    {/* CTAs */}
                    <motion.div variants={item} className="flex flex-wrap items-center justify-center gap-4">

                        <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                            <Button
                                onClick={() => setOpen(true)}
                                size="lg" className="bg-[hsl(193,82%,50%)] hover:bg-[hsl(193,82%,42%)] text-slate-950 font-bold h-13 px-9 rounded-xl gap-2 shadow-lg shadow-[hsl(193,82%,50%,0.3)]">
                                Get Started <ArrowRight className="w-4 h-4" />
                            </Button>
                        </motion.div>

                        <Link to="/services">
                            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                                <Button size="lg" variant="outline" className="border-white/25 text-white hover:bg-white/10 hover:border-white/50 h-13 px-9 rounded-xl">
                                    Explore Services
                                </Button>
                            </motion.div>
                        </Link>
                    </motion.div>

                    {/* Trust */}
                    <motion.div variants={item} className="flex flex-wrap items-center justify-center gap-6 text-sm">
                        {['✓ No long-term contracts', '✓ 24/7 Local Support', '✓ M-Pesa Integrated'].map(t => (
                            <span key={t} className="text-slate-400">{t}</span>
                        ))}
                    </motion.div>
                </motion.div>
            </motion.div>

            {/* Stats */}
            <motion.div
                initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.9 }}
                style={{ opacity: opac }}
                className="relative z-10 w-full max-w-4xl mx-auto mt-16 px-4"
            >
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-white/10 rounded-2xl overflow-hidden border border-white/10 shadow-xl">
                    {stats.map(({ value, label }, i) => (
                        <motion.div
                            key={label}
                            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1.1 + i * 0.1 }}
                            className="bg-slate-900/75 backdrop-blur px-6 py-6 text-center group hover:bg-slate-800/75 transition-colors"
                        >
                            <div className="text-2xl font-bold text-[hsl(193,82%,50%)] group-hover:scale-110 transition-transform inline-block">{value}</div>
                            <div className="text-xs text-slate-400 mt-1">{label}</div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            {/* Scroll indicator */}
            {/* <motion.div
                animate={{ y: [0, 9, 0], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-slate-400 flex flex-col items-center gap-1"
            >
                <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
                <ChevronDown className="w-4 h-4" />
            </motion.div> */}
            {open && <InquiryModal onClose={() => setOpen(false)} />}
        </section>
    )
}
