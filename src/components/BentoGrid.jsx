import { motion } from 'motion/react'
import { FileTextIcon, BellIcon, Share2Icon, CalendarIcon } from '@radix-ui/react-icons'
import { cn } from '@/lib/utils'
import { BentoCard, BentoGrid } from '@/components/ui/bento-grid'
import { Marquee } from '@/components/ui/marquee'
import { Terminal, TypingAnimation, AnimatedSpan } from '@/components/ui/terminal'
import AnimatedListDemo from '@/components/AnimatedListDemo'
import AnimatedBeamDemo from '@/components/AnimatedBeamDemo'

// ─── Marquee files — representing Debug Dynamics platform features ───────────
const files = [
    {
        name: 'staff360.sys',
        body: 'Smart HR & payroll platform with automated statutory deductions — PAYE, SHA, NSSF, Housing Levy.',
    },
    {
        name: 'ddpos.cloud',
        body: 'All-in-one hospitality POS with KOT system, table management, booking and real-time reporting.',
    },
    {
        name: 'mfipro.erp',
        body: 'Microfinance ERP for SACCOs, MFIs and Chamas with M-Pesa C2B, B2C and STK Push built-in.',
    },
    {
        name: 'mpesa.sdk',
        body: 'Native M-Pesa integration layer: STK Push, C2B collections, B2C disbursements out of the box.',
    },
    {
        name: 'ai-engine.py',
        body: 'AI-powered workflow automation — intelligent process routing, predictive analytics, smart alerts.',
    },
    {
        name: 'cloud.infra',
        body: 'Multi-region cloud infrastructure with auto-scaling, CI/CD pipelines and 99.9% uptime SLA.',
    },
]

// ─── Features config ─────────────────────────────────────────────────────────
const features = [
    {
        Icon: FileTextIcon,
        name: 'Our Platforms',
        description: 'Staff360, DD POS, and MFI Pro — purpose-built SaaS for African businesses.',
        href: '/products',
        cta: 'Explore products',
        className: 'col-span-3 lg:col-span-1',
        background: (
            <Marquee
                pauseOnHover
                className="absolute top-8 [mask-image:linear-gradient(to_top,transparent_30%,#000_100%)] [--duration:22s] [--gap:0.75rem]"
                repeat={3}
            >
                {files.map((f, idx) => (
                    <figure
                        key={idx}
                        className={cn(
                            'relative w-40 cursor-pointer overflow-hidden rounded-xl border p-3 flex-shrink-0',
                            'border-[hsl(193,82%,50%,0.25)] bg-[hsl(193,82%,50%,0.08)]',
                            'hover:bg-[hsl(193,82%,50%,0.15)] hover:border-[hsl(193,82%,50%,0.5)]',
                            'blur-[0.5px] hover:blur-none transform-gpu transition-all duration-300 ease-out'
                        )}
                    >
                        <figcaption className="text-[11px] font-semibold text-[hsl(193,82%,65%)] truncate mb-1.5">
                            {f.name}
                        </figcaption>
                        <blockquote className="text-[10px] text-[hsl(var(--muted-foreground))] line-clamp-3 leading-relaxed">
                            {f.body}
                        </blockquote>
                    </figure>
                ))}
            </Marquee>
        ),
    },
    {
        Icon: BellIcon,
        name: 'Live Notifications',
        description: 'Real-time alerts across all your systems — payroll, POS, loans, and M-Pesa payments.',
        href: '/products',
        cta: 'See how it works',
        className: 'col-span-3 lg:col-span-2',
        background: (
            <AnimatedListDemo className="absolute top-4 right-4 h-[280px] w-full scale-90 origin-top-right border-none [mask-image:linear-gradient(to_top,transparent_5%,#000_80%)] transition-all duration-300 ease-out group-hover:scale-95" />
        ),
    },
    {
        Icon: Share2Icon,
        name: 'Integrations',
        description: 'M-Pesa, cloud providers, AI engines, mobile apps — all connected through our platform.',
        href: '/services',
        cta: 'View integrations',
        className: 'col-span-3 lg:col-span-2',
        background: (
            <AnimatedBeamDemo className="absolute top-4 right-4 h-[280px] w-full border-none [mask-image:linear-gradient(to_top,transparent_5%,#000_80%)] transition-all duration-300 ease-out group-hover:scale-105" />
        ),
    },
    {
        Icon: CalendarIcon,
        name: 'How We Work',
        description: 'From init to deploy — see the Debug Dynamics process in action.',
        href: '/about',
        cta: 'Our process',
        className: 'col-span-3 lg:col-span-1',
        background: (
            <div className="absolute inset-0 top-4 px-4 [mask-image:linear-gradient(to_top,transparent_20%,#000_80%)] overflow-hidden">
                <Terminal
                    className="border-white/5 bg-transparent max-h-64 w-full max-w-none text-[11px]"
                    sequence
                    startOnView
                >
                    <TypingAnimation
                        duration={45}
                        className="text-[hsl(193,82%,55%)] font-mono text-[11px]"
                    >
                        $ dd init --project=your-biz
                    </TypingAnimation>
                    <AnimatedSpan className="text-emerald-400 text-[11px]">✔ Requirements analyzed</AnimatedSpan>
                    <AnimatedSpan className="text-emerald-400 text-[11px]">✔ Architecture designed</AnimatedSpan>
                    <TypingAnimation
                        duration={45}
                        className="text-[hsl(193,82%,55%)] font-mono text-[11px]"
                    >
                        $ dd integrate --mpesa
                    </TypingAnimation>
                    <AnimatedSpan className="text-emerald-400 text-[11px]">✔ M-Pesa connected</AnimatedSpan>
                    <TypingAnimation
                        duration={45}
                        className="text-[hsl(193,82%,55%)] font-mono text-[11px]"
                    >
                        $ dd deploy --env=production
                    </TypingAnimation>
                    <AnimatedSpan className="text-emerald-400 text-[11px]">✔ Live · 99.9% uptime</AnimatedSpan>
                    <AnimatedSpan className="text-amber-400 font-semibold text-[11px]">
                        🚀 You're on Debug Dynamics!
                    </AnimatedSpan>
                </Terminal>
            </div>
        ),
    },
]

// ─── Section wrapper ─────────────────────────────────────────────────────────
export default function BentoGridSection() {
    return (
        <section className="py-24 px-4 bg-[hsl(var(--background))]">
            <div className="max-w-6xl mx-auto">

                {/* Header — unchanged text */}
                <motion.div
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="text-center mb-14 space-y-3"
                >
                    <span className="inline-block text-[hsl(193,82%,50%)] text-xs font-semibold uppercase tracking-[0.22em]">
                        What We Build
                    </span>
                    <h2 className="text-4xl sm:text-5xl font-bold">
                        Technology that{' '}
                        <span className="text-[hsl(193,82%,50%)]">works for you</span>
                    </h2>
                    <p className="text-[hsl(var(--muted-foreground))] max-w-xl mx-auto">
                        A full-stack technology partner — from idea to production, and beyond.
                    </p>
                </motion.div>

                {/* BentoGrid from ui/bento-grid.jsx */}
                <BentoGrid>
                    {features.map((feature, idx) => (
                        <BentoCard key={idx} {...feature} />
                    ))}
                </BentoGrid>

            </div>
        </section>
    )
}
