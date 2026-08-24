import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { CheckCircle2, ArrowRight, Wifi, CreditCard, Bell, RefreshCw } from 'lucide-react'
import { Button } from './ui/button'
import { SiAppstore, SiGoogleplay } from 'react-icons/si'

const features = [
    { icon: Wifi, label: 'Offline-first architecture', desc: 'Works without internet — syncs automatically when back online.' },
    { icon: CreditCard, label: 'M-Pesa & payment SDKs', desc: 'STK Push, C2B, B2C — natively integrated into every app we build.' },
    { icon: Bell, label: 'Push notifications', desc: 'Real-time alerts for orders, payments, HR updates, and more.' },
    { icon: RefreshCw, label: 'Cross-platform (React Native)', desc: 'One codebase, two stores — iOS App Store and Google Play.' },
]

const stack = ['React Native', 'Flutter', 'iOS (Swift)', 'Android', 'Firebase', 'M-Pesa SDK']

// Simulated phone screen frames with app UI
const screens = [
    {
        label: 'Dashboard',
        bg: 'from-[hsl(193,82%,18%)] to-[hsl(193,82%,8%)]',
        content: (
            <div className="p-3 space-y-2">
                <div className="text-[9px] text-slate-400 uppercase tracking-wider">Today's Summary</div>
                <div className="grid grid-cols-2 gap-1.5">
                    {[
                        { label: 'Sales', value: 'KES 84K', color: '#1bbde4' },
                        { label: 'Orders', value: '47', color: '#34d399' },
                        { label: 'Payroll', value: 'KES 210K', color: '#a78bfa' },
                        { label: 'Uptime', value: '99.9%', color: '#f59e0b' },
                    ].map(({ label, value, color }) => (
                        <div key={label} className="rounded-lg p-2 text-center" style={{ background: `${color}15`, border: `1px solid ${color}25` }}>
                            <div className="text-[11px] font-bold" style={{ color }}>{value}</div>
                            <div className="text-[8px] text-slate-500 mt-0.5">{label}</div>
                        </div>
                    ))}
                </div>
                <div className="h-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                    <div className="flex gap-1">
                        {[40, 65, 45, 80, 55, 70, 90].map((h, i) => (
                            <div key={i} className="w-2 rounded-sm bg-[hsl(193,82%,50%,0.6)]" style={{ height: `${h * 0.4}px` }} />
                        ))}
                    </div>
                </div>
            </div>
        ),
    },
    {
        label: 'M-Pesa',
        bg: 'from-emerald-950 to-slate-950',
        content: (
            <div className="p-3 space-y-2">
                <div className="text-[9px] text-emerald-400 uppercase tracking-wider">M-Pesa Gateway</div>
                <div className="space-y-1.5">
                    {[
                        { type: 'STK Push', amount: 'KES 5,000', status: '✅', time: 'now' },
                        { type: 'C2B', amount: 'KES 12,500', status: '✅', time: '2m' },
                        { type: 'B2C', amount: 'KES 50,000', status: '⏳', time: '5m' },
                    ].map(({ type, amount, status, time }) => (
                        <div key={type} className="flex items-center justify-between rounded-lg bg-white/5 border border-white/8 px-2 py-1.5">
                            <div>
                                <div className="text-[9px] font-semibold text-white">{type}</div>
                                <div className="text-[8px] text-slate-400">{amount}</div>
                            </div>
                            <div className="text-right">
                                <div className="text-[10px]">{status}</div>
                                <div className="text-[8px] text-slate-500">{time} ago</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        ),
    },
]

export default function MobileSection() {
    return (
        <section className="py-24 px-4 overflow-hidden bg-[hsl(var(--muted)/0.2)]">
            <div className="max-w-6xl mx-auto">
                {/* Label */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16 space-y-3"
                >
                    <span className="inline-block text-pink-500 text-sm font-semibold uppercase tracking-widest">
                        Mobile Development
                    </span>
                    <h2 className="text-4xl sm:text-5xl font-bold">
                        Apps That Work{' '}
                        <span className="text-pink-400">Everywhere</span>
                    </h2>
                    <p className="text-[hsl(var(--muted-foreground))] max-w-2xl mx-auto text-lg">
                        Native and cross-platform mobile applications built for iOS and Android —
                        with full M-Pesa integration out of the box.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left — content */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="space-y-8 lg:order-1"
                    >
                        <div className="grid sm:grid-cols-2 gap-4">
                            {features.map(({ icon: Icon, label, desc }, i) => (
                                <motion.div
                                    key={label}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="p-4 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] hover:border-pink-500/40 transition-colors"
                                >
                                    <div className="w-9 h-9 rounded-lg bg-pink-500/10 border border-pink-500/20 flex items-center justify-center mb-3">
                                        <Icon className="w-4 h-4 text-pink-400" />
                                    </div>
                                    <h4 className="text-sm font-semibold mb-1">{label}</h4>
                                    <p className="text-xs text-[hsl(var(--muted-foreground))] leading-relaxed">{desc}</p>
                                </motion.div>
                            ))}
                        </div>

                        <div>
                            <p className="text-xs text-[hsl(var(--muted-foreground))] uppercase tracking-widest mb-3">Tech Stack</p>
                            <div className="flex flex-wrap gap-2">
                                {stack.map(t => (
                                    <span key={t} className="text-xs px-3 py-1 rounded-full border border-pink-500/30 text-pink-400 bg-pink-500/06 font-medium">
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <Link to="/contact">
                            <Button className="bg-pink-600 hover:bg-pink-700 text-white font-semibold rounded-xl gap-2 mt-2">
                                Build Your Mobile App <ArrowRight className="w-4 h-4" />
                            </Button>
                        </Link>
                    </motion.div>

                    {/* Right — phone mockups */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="relative flex justify-center items-end gap-4 lg:order-2"
                    >
                        {/* Glow */}
                        <div className="absolute inset-0 bg-pink-600/8 rounded-3xl blur-3xl" />

                        {screens.map((screen, i) => (
                            <motion.div
                                key={screen.label}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 + i * 0.2 }}
                                style={{ marginBottom: i === 0 ? '2rem' : '0' }}
                                className="relative flex-shrink-0"
                            >
                                {/* Phone outer shell */}
                                <div className="relative w-36 rounded-[2rem] bg-slate-900 border-[3px] border-slate-700 shadow-2xl overflow-hidden"
                                    style={{ height: '280px' }}>
                                    {/* Notch */}
                                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-5 bg-slate-900 rounded-b-xl z-20" />
                                    {/* Screen bg */}
                                    <div className={`absolute inset-0 bg-gradient-to-b ${screen.bg}`} />
                                    {/* Status bar */}
                                    <div className="relative z-10 flex items-center justify-between px-3 pt-6 pb-1">
                                        <span className="text-[8px] text-slate-300 font-medium">9:41</span>
                                        <div className="flex gap-0.5">
                                            {[...Array(4)].map((_, j) => (
                                                <div key={j} className={`w-0.5 rounded-sm bg-white ${j < 3 ? 'opacity-100' : 'opacity-30'}`}
                                                    style={{ height: `${5 + j * 2}px` }} />
                                            ))}
                                            <div className="w-3.5 h-1.5 rounded-sm border border-white/50 ml-1 relative">
                                                <div className="absolute inset-0.5 right-0.5 bg-emerald-400 rounded-sm" />
                                            </div>
                                        </div>
                                    </div>
                                    {/* App content */}
                                    <div className="relative z-10">
                                        {screen.content}
                                    </div>
                                    {/* Home indicator */}
                                    <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-10 h-1 bg-white/30 rounded-full" />
                                </div>
                                {/* Label under phone */}
                                <p className="text-center text-[10px] text-[hsl(var(--muted-foreground))] mt-2 uppercase tracking-wider">
                                    {screen.label}
                                </p>
                            </motion.div>
                        ))}

                        {/* Store badges */}
                        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
                            {['App Store', 'Play Store'].map(store => (
                                <div key={store} className="px-3 py-1.5 rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--card))] text-[10px] font-semibold text-[hsl(var(--muted-foreground))] flex items-center gap-1.5">
                                    <span>{store === 'App Store' ? <SiAppstore /> : <SiGoogleplay />}</span>
                                    {store}
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
