import { motion } from 'motion/react'
import { Monitor, Smartphone, CheckCircle2 } from 'lucide-react'

const webFeatures = [
    'Responsive, modern web applications',
    'Progressive Web Apps (PWA)',
    'E-commerce & payment integrations',
    'Admin dashboards & portals',
    'SEO-optimized architectures',
]

const mobileFeatures = [
    'Native iOS & Android apps',
    'Cross-platform (React Native / Flutter)',
    'M-Pesa & mobile payments',
    'Offline-first capabilities',
    'App Store & Play Store deployment',
]

export default function WebMobile() {
    return (
        <section className="py-24 px-4">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16 space-y-4"
                >
                    <span className="inline-block text-[hsl(193,82%,50%)] text-sm font-semibold uppercase tracking-widest">
                        Development
                    </span>
                    <h2 className="text-4xl sm:text-5xl font-bold">Web & Mobile Solutions</h2>
                    <p className="text-[hsl(var(--muted-foreground))] max-w-2xl mx-auto text-lg">
                        We build fast, beautiful, and scalable digital products across every platform your users are on.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Web */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="group relative rounded-2xl overflow-hidden border border-[hsl(var(--border))] bg-[hsl(var(--card))] hover:shadow-xl transition-all"
                    >
                        <div className="relative h-56 overflow-hidden">
                            <img
                                src="https://images.unsplash.com/photo-1547658719-da2b51169166?w=700&q=80"
                                alt="Web development"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--card))] via-[hsl(var(--card)/0.3)] to-transparent" />
                            <div className="absolute top-5 left-5 w-12 h-12 bg-[hsl(193,82%,50%,0.15)] border border-[hsl(193,82%,50%,0.3)] rounded-xl flex items-center justify-center">
                                <Monitor className="w-6 h-6 text-[hsl(193,82%,50%)]" />
                            </div>
                        </div>
                        <div className="p-7 space-y-5">
                            <h3 className="text-2xl font-bold">Web Development</h3>
                            <p className="text-[hsl(var(--muted-foreground))] text-sm leading-relaxed">
                                High-performance web applications built with modern frameworks, optimized
                                for speed, accessibility, and conversion.
                            </p>
                            <ul className="space-y-2.5">
                                {webFeatures.map(f => (
                                    <li key={f} className="flex items-center gap-2.5 text-sm">
                                        <CheckCircle2 className="w-4 h-4 text-[hsl(193,82%,50%)] flex-shrink-0" />
                                        <span className="text-[hsl(var(--muted-foreground))]">{f}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="absolute bottom-0 left-0 h-1 w-0 group-hover:w-full bg-gradient-to-r from-[hsl(193,82%,50%)] to-transparent transition-all duration-500" />
                    </motion.div>

                    {/* Mobile */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="group relative rounded-2xl overflow-hidden border border-[hsl(var(--border))] bg-[hsl(var(--card))] hover:shadow-xl transition-all"
                    >
                        <div className="relative h-56 overflow-hidden">
                            <img
                                src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=700&q=80"
                                alt="Mobile development"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--card))] via-[hsl(var(--card)/0.3)] to-transparent" />
                            <div className="absolute top-5 left-5 w-12 h-12 bg-purple-500/15 border border-purple-500/30 rounded-xl flex items-center justify-center">
                                <Smartphone className="w-6 h-6 text-purple-400" />
                            </div>
                        </div>
                        <div className="p-7 space-y-5">
                            <h3 className="text-2xl font-bold">Mobile Development</h3>
                            <p className="text-[hsl(var(--muted-foreground))] text-sm leading-relaxed">
                                Native and cross-platform mobile apps that deliver seamless experiences on
                                both iOS and Android, with full M-Pesa integration.
                            </p>
                            <ul className="space-y-2.5">
                                {mobileFeatures.map(f => (
                                    <li key={f} className="flex items-center gap-2.5 text-sm">
                                        <CheckCircle2 className="w-4 h-4 text-purple-400 flex-shrink-0" />
                                        <span className="text-[hsl(var(--muted-foreground))]">{f}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="absolute bottom-0 left-0 h-1 w-0 group-hover:w-full bg-gradient-to-r from-purple-500 to-transparent transition-all duration-500" />
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
