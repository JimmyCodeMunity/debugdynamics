import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Hero from '@/components/Hero'
import SpotlightCards from '@/components/Services'
import AboutUs from '@/components/About'
import FeatureOffered from '@/components/FeatureOffered'
import { Trusted } from '@/components/Trusted'
import Features from '@/components/Features'

const features = [
    {
        icon: '⚡',
        title: 'Blazing Fast',
        description: 'Optimized pipelines that cut build times by up to 80%, keeping your team in flow.',
    },
    {
        icon: '🔍',
        title: 'Deep Debugging',
        description: 'Real-time diagnostics and intelligent error tracing across your entire stack.',
    },
    {
        icon: '🛡️',
        title: 'Secure by Default',
        description: 'Built-in security scanning and dependency auditing baked into every release.',
    },
    {
        icon: '📈',
        title: 'Scalable Infrastructure',
        description: 'From startup to enterprise — infrastructure that grows exactly as fast as you do.',
    },
]

const stats = [
    { value: '10x', label: 'Faster deploys' },
    { value: '99.9%', label: 'Uptime SLA' },
    { value: '50k+', label: 'Developers' },
    { value: '<50ms', label: 'Avg. response' },
]

export default function Home() {
    return (
        <div className="space-y-16 pb-24">

            {/* ── Hero ── */}
            <Hero />

            <SpotlightCards />

            <AboutUs />

            <Trusted />

            <Features />

            {/* ── Stats bar ── */}
            <section
                aria-label="Key metrics"
                className="grid grid-cols-2 sm:grid-cols-4 gap-px rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--border))] overflow-hidden shadow-sm"
            >
                {stats.map(({ value, label }) => (
                    <div
                        key={label}
                        className="flex flex-col items-center gap-1 bg-[hsl(var(--card))] px-6 py-8"
                    >
                        <span className="text-3xl font-bold text-[hsl(var(--primary))]">{value}</span>
                        <span className="text-sm text-[hsl(var(--muted-foreground))]">{label}</span>
                    </div>
                ))}
            </section>
            <FeatureOffered />

            {/* ── Feature highlights ── */}
            <section className="space-y-10">
                <div className="text-center space-y-2">
                    <h2 className="text-3xl font-bold">Everything your team needs</h2>
                    <p className="text-[hsl(var(--muted-foreground))] max-w-lg mx-auto">
                        One platform to monitor, debug, and deploy — so you can stop context-switching and
                        start shipping.
                    </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {features.map(({ icon, title, description }) => (
                        <div
                            key={title}
                            className="rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6 space-y-3 hover:border-[hsl(var(--primary)/0.5)] hover:shadow-md transition-all duration-200"
                        >
                            <span className="text-3xl" role="img" aria-label={title}>{icon}</span>
                            <h3 className="font-semibold text-[hsl(var(--foreground))]">{title}</h3>
                            <p className="text-sm text-[hsl(var(--muted-foreground))] leading-relaxed">
                                {description}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── CTA banner ── */}
            <section className="relative rounded-2xl overflow-hidden bg-[hsl(var(--primary))] px-8 py-14 text-center space-y-5">

                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_hsl(var(--primary-foreground)/0.08)_0%,_transparent_60%)]"
                />
                <h2 className="relative text-3xl font-bold text-[hsl(var(--primary-foreground))]">
                    Ready to close fewer tickets?
                </h2>
                <p className="relative text-[hsl(var(--primary-foreground)/0.8)] max-w-md mx-auto">
                    Join 50,000+ developers who ship with confidence every single day.
                </p>
                <div className="relative flex flex-wrap items-center justify-center gap-3">
                    <Button
                        size="lg"
                        variant="secondary"
                        onClick={() => toast.success('Talk to sales request sent!')}
                    >
                        Talk to sales
                    </Button>
                    <Button
                        size="lg"
                        className="bg-white text-[hsl(var(--primary))] hover:bg-white/90"
                        onClick={() => toast.success('Welcome aboard! Check your inbox.')}
                    >
                        Start for free
                    </Button>
                </div>
            </section>

        </div>
    )
}
