import { motion } from 'motion/react'
import { BarChart3, Plug, HeadphonesIcon, Sliders } from 'lucide-react'

const reasons = [
    {
        icon: BarChart3,
        color: '#1bbde4',
        title: 'Real-Time Analytics',
        description: 'Gain instant visibility into your business performance with live dashboards and intelligent reporting that drives smarter decisions.',
    },
    {
        icon: Plug,
        color: '#a78bfa',
        title: 'Integration Capabilities',
        description: 'Seamlessly connect with M-Pesa, banks, ERPs, and third-party tools. Our systems are built to work within your existing ecosystem.',
    },
    {
        icon: HeadphonesIcon,
        color: '#34d399',
        title: '24/7 Support',
        description: 'Our dedicated Kenyan support team is available around the clock to keep your systems running without interruption.',
    },
    {
        icon: Sliders,
        color: '#f59e0b',
        title: 'Customizable Solutions',
        description: "Every business is different. We don't sell off-the-shelf software — we build tools tailored precisely to your operational needs.",
    },
]

export default function WhyUs() {
    return (
        <section className="py-24 px-4 bg-[hsl(var(--muted)/0.3)]">
            <div className="max-w-6xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left — text */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="space-y-6"
                    >
                        <span className="inline-block text-[hsl(193,82%,50%)] text-sm font-semibold uppercase tracking-widest">
                            Why Choose Us
                        </span>
                        <h2 className="text-4xl sm:text-5xl font-bold leading-tight">
                            What Makes Us{' '}
                            <span className="text-[hsl(193,82%,50%)]">Unique?</span>
                        </h2>
                        <p className="text-[hsl(var(--muted-foreground))] text-lg leading-relaxed">
                            We don't just develop systems — we design tools that solve real operational problems,
                            streamline workflows, and help businesses grow with confidence. Debug Dynamics is
                            committed to shaping the future of technology through innovation, collaboration, and excellence.
                        </p>
                        <p className="text-[hsl(var(--muted-foreground))] leading-relaxed">
                            Our mission is to deliver reliable, high-quality solutions that drive business success
                            across Kenya and Africa.
                        </p>

                        {/* Mini stats */}
                        <div className="grid grid-cols-3 gap-4 pt-4">
                            {[
                                { val: '5+', label: 'Years' },
                                { val: '125+', label: 'Projects' },
                                { val: '52+', label: 'Clients' },
                            ].map(({ val, label }) => (
                                <div key={label} className="text-center p-4 rounded-xl bg-[hsl(var(--card))] border border-[hsl(var(--border))]">
                                    <div className="text-2xl font-bold text-[hsl(193,82%,50%)]">{val}</div>
                                    <div className="text-xs text-[hsl(var(--muted-foreground))] mt-1">{label}</div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right — cards */}
                    <div className="grid sm:grid-cols-2 gap-4">
                        {reasons.map((r, i) => {
                            const Icon = r.icon
                            return (
                                <motion.div
                                    key={r.title}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: i * 0.1 }}
                                    className="p-5 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] hover:shadow-md transition-all group"
                                >
                                    <div
                                        className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                                        style={{ backgroundColor: r.color + '18', boxShadow: `0 0 0 1px ${r.color}30` }}
                                    >
                                        <Icon className="w-5 h-5" style={{ color: r.color }} />
                                    </div>
                                    <h3 className="font-semibold text-sm mb-2">{r.title}</h3>
                                    <p className="text-xs text-[hsl(var(--muted-foreground))] leading-relaxed">{r.description}</p>
                                </motion.div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </section>
    )
}
