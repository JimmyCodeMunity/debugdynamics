import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { CheckCircle2, Target, Eye, Heart, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import CTASection from '@/components/CTASection'
import { OurProcess } from './Services'

const values = [
    {
        icon: Target,
        color: '#1bbde4',
        title: 'Innovation',
        description: 'We continuously push boundaries, adopting emerging technologies to deliver forward-thinking solutions.',
    },
    {
        icon: Eye,
        color: '#a78bfa',
        title: 'Transparency',
        description: 'We communicate openly with our clients, ensuring you are always informed at every stage of your project.',
    },
    {
        icon: Heart,
        color: '#34d399',
        title: 'Excellence',
        description: 'We hold ourselves to the highest standards in code quality, design, and client relationships.',
    },
]

const team = [
    {
        name: 'Victor.',
        role: 'CEO & Lead Architect',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80',
    },
    {
        name: 'Jimmy.',
        role: 'Head of Engineering',
        image: 'https://images.unsplash.com/photo-1494790108755-2616b612b647?w=300&q=80',
    },
    {
        name: 'David O.',
        role: 'Cloud Infrastructure Lead',
        image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&q=80',
    },
    {
        name: 'Grace W.',
        role: 'Product Designer',
        image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&q=80',
    },
]

export default function About() {
    return (
        <div className="pt-24">
            {/* Hero */}
            <section className="relative py-20 px-4 overflow-hidden">
                <div className="absolute inset-0 -z-10">
                    <img
                        src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1600&q=80"
                        alt=""
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-[hsl(var(--background)/0.95)] via-[hsl(var(--background)/0.85)] to-[hsl(var(--background))]" />
                </div>
                <div className="max-w-4xl mx-auto text-center space-y-6">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-block text-[hsl(193,82%,50%)] text-sm font-semibold uppercase tracking-widest"
                    >
                        About Us
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl sm:text-6xl font-bold leading-tight"
                    >
                        We Build Africa's
                        <br />
                        <span className="text-[hsl(193,82%,50%)]">Digital Future</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-[hsl(var(--muted-foreground))] text-xl max-w-2xl mx-auto"
                    >
                        Debug Dynamics is a leading technology company based in Kenya, focused on delivering
                        innovative software solutions that empower businesses across Africa.
                    </motion.p>
                </div>
            </section>

            {/* Story */}
            <section className="py-20 px-4">
                <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="grid grid-cols-2 gap-4"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&q=80"
                            alt="Team at work"
                            className="rounded-2xl w-full h-64 object-cover"
                        />
                        <img
                            src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&q=80"
                            alt="Office environment"
                            className="rounded-2xl w-full h-64 object-cover mt-8"
                        />
                        <img
                            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80"
                            alt="Analytics"
                            className="rounded-2xl w-full h-48 object-cover"
                        />
                        <img
                            src="https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&q=80"
                            alt="Mobile development"
                            className="rounded-2xl w-full h-48 object-cover mt-4"
                        />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="space-y-6"
                    >
                        <span className="inline-block text-[hsl(193,82%,50%)] text-sm font-semibold uppercase tracking-widest">
                            Our Story
                        </span>
                        <h2 className="text-4xl font-bold">Empowering Businesses Through Technology</h2>
                        <p className="text-[hsl(var(--muted-foreground))] leading-relaxed">
                            Founded in Kenya, Debug Dynamics was born from a simple but powerful belief:
                            African businesses deserve world-class technology. We saw the gap between
                            enterprise software and the unique needs of local businesses — and we built
                            the bridge.
                        </p>
                        <p className="text-[hsl(var(--muted-foreground))] leading-relaxed">
                            From HR systems to microfinance ERPs, hospitality POS systems to AI automation,
                            everything we build is tailored to solve real operational challenges faced by
                            businesses in Kenya and beyond.
                        </p>
                        <ul className="space-y-3">
                            {[
                                'Kenyan-built, Africa-focused solutions',
                                'Deep integration with local payment systems (M-Pesa)',
                                'Compliance with Kenyan statutory requirements',
                                'Dedicated local support team',
                            ].map(item => (
                                <li key={item} className="flex items-center gap-3 text-sm">
                                    <CheckCircle2 className="w-4 h-4 text-[hsl(193,82%,50%)]" />
                                    <span className="text-[hsl(var(--muted-foreground))]">{item}</span>
                                </li>
                            ))}
                        </ul>
                        <Link to="/contact">
                            <Button className="bg-[hsl(193,82%,50%)] hover:bg-[hsl(193,82%,42%)] text-white font-semibold rounded-xl gap-2 mt-2">
                                Work With Us <ArrowRight className="w-4 h-4" />
                            </Button>
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Values */}
            <section className="py-20 px-4 bg-[hsl(var(--muted)/0.3)]">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-14 space-y-3">
                        <span className="inline-block text-[hsl(193,82%,50%)] text-sm font-semibold uppercase tracking-widest">
                            Our Values
                        </span>
                        <h2 className="text-4xl font-bold">What We Stand For</h2>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        {values.map((v, i) => {
                            const Icon = v.icon
                            return (
                                <motion.div
                                    key={v.title}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.15 }}
                                    className="p-8 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] text-center space-y-4 hover:shadow-lg transition-all"
                                >
                                    <div
                                        className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto"
                                        style={{ backgroundColor: v.color + '18', boxShadow: `0 0 0 1px ${v.color}30` }}
                                    >
                                        <Icon className="w-7 h-7" style={{ color: v.color }} />
                                    </div>
                                    <h3 className="text-xl font-bold">{v.title}</h3>
                                    <p className="text-[hsl(var(--muted-foreground))] text-sm leading-relaxed">{v.description}</p>
                                </motion.div>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="py-20 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-14 space-y-3">
                        <span className="inline-block text-[hsl(193,82%,50%)] text-sm font-semibold uppercase tracking-widest">
                            Our Team
                        </span>
                        <h2 className="text-4xl font-bold">The People Behind the Code</h2>
                        <p className="text-[hsl(var(--muted-foreground))] max-w-xl mx-auto">
                            A passionate team of Kenyan engineers, designers, and business analysts dedicated to your success.
                        </p>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {team.map((member, i) => (
                            <motion.div
                                key={member.name}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="group text-center space-y-3"
                            >
                                <div className="relative overflow-hidden rounded-2xl">
                                    <img
                                        src={member.image}
                                        alt={member.name}
                                        className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                </div>
                                <div>
                                    <h3 className="font-semibold">{member.name}</h3>
                                    <p className="text-sm text-[hsl(193,82%,50%)]">{member.role}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* our process */}
            <OurProcess />

            <CTASection />
        </div>
    )
}
