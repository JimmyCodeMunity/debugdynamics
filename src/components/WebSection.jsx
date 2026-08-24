import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { CheckCircle2, ArrowRight, Globe, Zap, ShieldCheck, BarChart2, TabletIcon } from 'lucide-react'
import { Button } from './ui/button'
import { FaDesktop, FaMobile } from 'react-icons/fa6'

const features = [
    { icon: Globe, label: 'Responsive on all devices', desc: 'Pixel-perfect on mobile, tablet and desktop.' },
    { icon: Zap, label: 'Blazing fast performance', desc: 'Core Web Vitals optimised, sub-second load times.' },
    { icon: ShieldCheck, label: 'SEO & security built-in', desc: 'HTTPS, structured data, and clean semantic markup.' },
    { icon: BarChart2, label: 'Analytics & conversion tracking', desc: 'Know exactly how users interact with your site.' },
]

const stack = ['React', 'Next.js', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'AWS']

export default function WebSection() {
    return (
        <section className="py-24 px-4 overflow-hidden">
            <div className="max-w-6xl mx-auto">
                {/* Label */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16 space-y-3"
                >
                    <span className="inline-block text-[hsl(193,82%,50%)] text-sm font-semibold uppercase tracking-widest">
                        Web Development
                    </span>
                    <h2 className="text-4xl sm:text-5xl font-bold">
                        Beautiful, Fast{' '}
                        <span className="text-[hsl(193,82%,50%)]">Web Experiences</span>
                    </h2>
                    <p className="text-[hsl(var(--muted-foreground))] max-w-2xl mx-auto text-lg">
                        From landing pages to enterprise portals — we craft high-performance web
                        applications that convert visitors into customers.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left — browser mockup */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="relative"
                    >
                        {/* Glow */}
                        <div className="absolute -inset-4 bg-[hsl(193,82%,50%,0.08)] rounded-3xl blur-2xl" />

                        {/* Browser chrome */}
                        <div className="relative rounded-2xl overflow-hidden border border-[hsl(var(--border))] bg-[hsl(var(--card))] shadow-2xl">
                            {/* Title bar */}
                            <div className="flex items-center gap-2 px-4 py-3 bg-[hsl(var(--muted)/0.6)] border-b border-[hsl(var(--border))]">
                                <span className="w-3 h-3 rounded-full bg-red-400" />
                                <span className="w-3 h-3 rounded-full bg-amber-400" />
                                <span className="w-3 h-3 rounded-full bg-emerald-400" />
                                <div className="flex-1 ml-2 bg-[hsl(var(--background))] rounded-md px-3 py-1 text-xs text-[hsl(var(--muted-foreground))] flex items-center gap-1.5">
                                    <span className="text-emerald-500">🔒</span>
                                    debugdynamics.co.ke
                                </div>
                            </div>
                            {/* Page mockup */}
                            <div className="relative">
                                <img
                                    src="https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&q=85"
                                    alt="Web development mockup"
                                    className="w-full h-64 object-cover object-top"
                                />
                                {/* Overlay UI elements */}
                                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[hsl(var(--card)/0.95)]" />
                                {/* Floating metric cards */}
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.5 }}
                                    className="absolute top-4 right-4 bg-[hsl(var(--card))] border border-[hsl(var(--border))] rounded-xl px-3 py-2 shadow-lg"
                                >
                                    <div className="text-[10px] text-[hsl(var(--muted-foreground))]">Page Speed</div>
                                    <div className="text-lg font-bold text-emerald-500">98 / 100</div>
                                </motion.div>
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.7 }}
                                    className="absolute bottom-6 left-4 bg-[hsl(var(--card))] border border-[hsl(var(--border))] rounded-xl px-3 py-2 shadow-lg"
                                >
                                    <div className="text-[10px] text-[hsl(var(--muted-foreground))]">Uptime</div>
                                    <div className="text-lg font-bold text-[hsl(193,82%,50%)]">99.9%</div>
                                </motion.div>
                            </div>
                        </div>

                        {/* Responsive size indicators floating below */}
                        <div className="flex justify-center gap-3 mt-5">
                            {[
                                { label: 'Desktop', w: 'w-12', icon: <FaDesktop /> },
                                { label: 'Tablet', w: 'w-8', icon: <TabletIcon /> },
                                { label: 'Mobile', w: 'w-5', icon: <FaMobile /> },
                            ].map(({ label, w, icon }) => (
                                <div key={label} className="flex flex-col items-center gap-1">
                                    <div className={`${w} h-8 rounded border-2 border-[hsl(193,82%,50%,0.4)] bg-[hsl(193,82%,50%,0.06)] flex items-center justify-center text-sm`}>
                                        {icon}
                                    </div>
                                    <span className="text-[9px] text-[hsl(var(--muted-foreground))] uppercase tracking-wider">{label}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right — content */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="space-y-8"
                    >
                        <div className="grid sm:grid-cols-2 gap-4">
                            {features.map(({ icon: Icon, label, desc }, i) => (
                                <motion.div
                                    key={label}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="p-4 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] hover:border-[hsl(193,82%,50%,0.4)] transition-colors"
                                >
                                    <div className="w-9 h-9 rounded-lg bg-[hsl(193,82%,50%,0.1)] border border-[hsl(193,82%,50%,0.2)] flex items-center justify-center mb-3">
                                        <Icon className="w-4 h-4 text-[hsl(193,82%,50%)]" />
                                    </div>
                                    <h4 className="text-sm font-semibold mb-1">{label}</h4>
                                    <p className="text-xs text-[hsl(var(--muted-foreground))] leading-relaxed">{desc}</p>
                                </motion.div>
                            ))}
                        </div>

                        {/* Tech stack pills */}
                        <div>
                            <p className="text-xs text-[hsl(var(--muted-foreground))] uppercase tracking-widest mb-3">Tech Stack</p>
                            <div className="flex flex-wrap gap-2">
                                {stack.map(t => (
                                    <span key={t} className="text-xs px-3 py-1 rounded-full border border-[hsl(193,82%,50%,0.3)] text-[hsl(193,82%,50%)] bg-[hsl(193,82%,50%,0.06)] font-medium">
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <Link to="/contact">
                            <Button className="bg-[hsl(193,82%,50%)] hover:bg-[hsl(193,82%,42%)] text-slate-950 font-semibold rounded-xl gap-2 mt-2">
                                Start Your Web Project <ArrowRight className="w-4 h-4" />
                            </Button>
                        </Link>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
