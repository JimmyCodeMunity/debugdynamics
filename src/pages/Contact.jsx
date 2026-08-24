import { useState } from 'react'
import { motion } from 'motion/react'
import { toast } from 'sonner'
import { Mail, Phone, MapPin, Clock, Send, MessageSquare } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { FaWhatsapp } from 'react-icons/fa'
import { publicApi } from '@/lib/api'

const contactInfo = [
    {
        icon: MapPin,
        color: '#1bbde4',
        label: 'Office Address',
        value: 'Gateway Mall, Mombasa Road, Nairobi, Kenya',
    },
    {
        icon: Mail,
        color: '#a78bfa',
        label: 'Email Address',
        value: 'ddsinfo@debugdynamics.co.ke',
        href: 'mailto:ddsinfo@debugdynamics.co.ke',
    },
    {
        icon: Phone,
        color: '#34d399',
        label: 'Phone Number',
        value: '+254 795 623 633',
        href: 'tel:+254795623633',
    },
    {
        icon: Clock,
        color: '#f59e0b',
        label: 'Business Hours',
        value: 'Mon – Fri: 8:00 AM – 6:00 PM EAT',
    },
]

const services = [
    'Custom Software Development',
    'Cloud Infrastructure Setup',
    'AI Workflow Automation',
    'Web Development',
    'Mobile App Development',
    'Database Design',
    'Staff360 (HR & Payroll)',
    'DD POS (Hospitality)',
    'MFI Pro (Microfinance)',
    'Other',
]

export default function Contact() {
    const [form, setForm] = useState({
        name: '',
        email: '',
        phone: '',
        company: '',
        service: '',
        budget: '',
        message: '',
    })
    const [loading, setLoading] = useState(false)

    const handleChange = (e) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!form.name || !form.email || !form.message) {
            toast.error('Please fill in all required fields.')
            return
        }
        setLoading(true)
        try {
            await publicApi.submitContact(form)
            toast.success("Message sent! We'll get back to you within 24 hours.")
            setForm({ name: '', email: '', phone: '', company: '', service: '', budget: '', message: '' })
        } catch (e) {
            toast.error(e.message || 'Failed to send message. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="pt-24">
            {/* Hero */}
            <section className="relative py-20 px-4 text-center overflow-hidden">
                <div className="absolute inset-0 -z-10">
                    <img
                        src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1600&q=80"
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
                        Get In Touch
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl sm:text-6xl font-bold"
                    >
                        Let's Build Something{' '}
                        <span className="text-[hsl(193,82%,50%)]">Great</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-[hsl(var(--muted-foreground))] text-xl"
                    >
                        Tell us about your project and we'll get back to you within 24 hours.
                    </motion.p>
                </div>
            </section>

            <section className="py-16 px-4">
                <div className="max-w-6xl mx-auto grid lg:grid-cols-5 gap-12">
                    {/* Left — contact info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="lg:col-span-2 space-y-6"
                    >
                        <div>
                            <h2 className="text-2xl font-bold mb-2">Contact Information</h2>
                            <p className="text-[hsl(var(--muted-foreground))] text-sm leading-relaxed">
                                Reach us directly or fill out the form and our team will get in touch with you promptly.
                            </p>
                        </div>

                        <div className="space-y-4">
                            {contactInfo.map(({ icon: Icon, color, label, value, href }) => (
                                <div
                                    key={label}
                                    className="flex gap-4 p-4 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))]"
                                >
                                    <div
                                        className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                                        style={{ backgroundColor: color + '18', border: `1px solid ${color}30` }}
                                    >
                                        <Icon className="w-4 h-4" style={{ color }} />
                                    </div>
                                    <div>
                                        <p className="text-xs text-[hsl(var(--muted-foreground))] mb-0.5">{label}</p>
                                        {href ? (
                                            <a
                                                href={href}
                                                className="text-sm font-medium hover:text-[hsl(193,82%,50%)] transition-colors"
                                            >
                                                {value}
                                            </a>
                                        ) : (
                                            <p className="text-sm font-medium">{value}</p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* WhatsApp quick contact */}
                        <a
                            href="https://wa.me/254795623633?text=Hi%20Debug%20Dynamics%2C%20I%20would%20like%20to%20discuss%20a%20project."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-3 p-4 rounded-xl bg-[#25D366]/10 border border-[#25D366]/30 hover:bg-[#25D366]/20 transition-colors group"
                        >
                            <FaWhatsapp className="text-[#25D366] text-2xl" />
                            <div>
                                <p className="text-sm font-semibold text-[#25D366]">Chat on WhatsApp</p>
                                <p className="text-xs text-[hsl(var(--muted-foreground))]">Quick responses during business hours</p>
                            </div>
                        </a>

                        {/* Map embed placeholder */}
                        <div className="rounded-xl overflow-hidden border border-[hsl(var(--border))] h-48 bg-[hsl(var(--muted)/0.5)] flex items-center justify-center">
                            <iframe
                                title="Debug Dynamics Location"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.8177286882497!2d36.8219462!3d-1.2920659!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f10c4a37a7aa1%3A0x3a2e14f22c37427e!2sGateway%20Mall!5e0!3m2!1sen!2ske!4v1710000000000"
                                className="w-full h-full"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                        </div>
                    </motion.div>

                    {/* Right — form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="lg:col-span-3"
                    >
                        <div className="p-8 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] shadow-sm">
                            <div className="flex items-center gap-3 mb-7">
                                <div className="w-10 h-10 bg-[hsl(193,82%,50%,0.15)] border border-[hsl(193,82%,50%,0.3)] rounded-xl flex items-center justify-center">
                                    <MessageSquare className="w-5 h-5 text-[hsl(193,82%,50%)]" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold">Send us a Message</h2>
                                    <p className="text-xs text-[hsl(var(--muted-foreground))]">
                                        We respond within 24 hours on business days
                                    </p>
                                </div>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-medium text-[hsl(var(--muted-foreground))] uppercase tracking-wide">
                                            Full Name <span className="text-red-500">*</span>
                                        </label>
                                        <Input
                                            name="name"
                                            value={form.name}
                                            onChange={handleChange}
                                            placeholder="John Doe"
                                            required
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-medium text-[hsl(var(--muted-foreground))] uppercase tracking-wide">
                                            Email Address <span className="text-red-500">*</span>
                                        </label>
                                        <Input
                                            name="email"
                                            type="email"
                                            value={form.email}
                                            onChange={handleChange}
                                            placeholder="john@company.com"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-medium text-[hsl(var(--muted-foreground))] uppercase tracking-wide">
                                            Phone Number
                                        </label>
                                        <Input
                                            name="phone"
                                            value={form.phone}
                                            onChange={handleChange}
                                            placeholder="+254 7XX XXX XXX"
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-medium text-[hsl(var(--muted-foreground))] uppercase tracking-wide">
                                            Company / Organization
                                        </label>
                                        <Input
                                            name="company"
                                            value={form.company}
                                            onChange={handleChange}
                                            placeholder="Your company name"
                                        />
                                    </div>
                                </div>

                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-medium text-[hsl(var(--muted-foreground))] uppercase tracking-wide">
                                            Service of Interest
                                        </label>
                                        <select
                                            name="service"
                                            value={form.service}
                                            onChange={handleChange}
                                            className="flex h-10 w-full rounded-md border border-[hsl(var(--input))] bg-[hsl(var(--background))] px-3 py-2 text-sm text-[hsl(var(--foreground))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--ring))] focus:ring-offset-2"
                                        >
                                            <option value="">Select a service</option>
                                            {services.map(s => (
                                                <option key={s} value={s}>{s}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-medium text-[hsl(var(--muted-foreground))] uppercase tracking-wide">
                                            Estimated Budget
                                        </label>
                                        <select
                                            name="budget"
                                            value={form.budget}
                                            onChange={handleChange}
                                            className="flex h-10 w-full rounded-md border border-[hsl(var(--input))] bg-[hsl(var(--background))] px-3 py-2 text-sm text-[hsl(var(--foreground))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--ring))] focus:ring-offset-2"
                                        >
                                            <option value="">Select budget range</option>
                                            <option value="<50k">Under KES 50,000</option>
                                            <option value="50k-200k">KES 50,000 – 200,000</option>
                                            <option value="200k-500k">KES 200,000 – 500,000</option>
                                            <option value="500k-1m">KES 500,000 – 1,000,000</option>
                                            <option value=">1m">Over KES 1,000,000</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-xs font-medium text-[hsl(var(--muted-foreground))] uppercase tracking-wide">
                                        Project Details <span className="text-red-500">*</span>
                                    </label>
                                    <textarea
                                        name="message"
                                        value={form.message}
                                        onChange={handleChange}
                                        rows={5}
                                        placeholder="Tell us about your project, goals, and any specific requirements..."
                                        required
                                        className="flex w-full rounded-md border border-[hsl(var(--input))] bg-[hsl(var(--background))] px-3 py-2 text-sm text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--ring))] focus:ring-offset-2 resize-none"
                                    />
                                </div>

                                <Button
                                    type="submit"
                                    size="lg"
                                    disabled={loading}
                                    className="w-full bg-pink-500 hover:bg-pink-400 text-slate-950 font-semibold rounded-xl gap-2"
                                >
                                    {loading ? (
                                        <>
                                            <span className="w-4 h-4 border-2 border-slate-950/30 border-t-slate-950 rounded-full animate-spin" />
                                            Sending…
                                        </>
                                    ) : (
                                        <>
                                            <Send className="w-4 h-4" />
                                            Send Message
                                        </>
                                    )}
                                </Button>
                            </form>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    )
}
