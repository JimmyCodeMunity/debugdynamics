import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { toast } from 'sonner'
import { X, Send, CheckCircle2, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { publicApi } from '@/lib/api'

/**
 * DemoModal — pre-filled with the product name so the admin knows
 * exactly which product the lead is interested in.
 *
 * Props:
 *   product  – { name, color, badge, image } object
 *   onClose  – function to close the modal
 */
export default function DemoModal({ product, onClose }) {
    const [form, setForm] = useState({
        name: '',
        email: '',
        phone: '',
        company: '',
        description: '',
    })
    const [loading, setLoading] = useState(false)
    const [done, setDone] = useState(false)

    const set = (k, v) => setForm(p => ({ ...p, [k]: v }))
    const color = product?.color || '#1bbde4'

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!form.name || !form.email) {
            toast.error('Name and email are required')
            return
        }
        setLoading(true)
        try {
            await publicApi.submitInquiry({
                ...form,
                service: product?.name,        // pre-fill service with product name
                budget: 'tbd',
                timeline: 'Flexible',
                description: form.description
                    || `Demo request for ${product?.name}`,
            })
            setDone(true)
        } catch (err) {
            toast.error(err.message || 'Submission failed. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <AnimatePresence>
            <div
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4 py-8"
                onClick={onClose}
            >
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 10 }}
                    transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="bg-[hsl(var(--card))] border border-[hsl(var(--border))] rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden"
                    onClick={e => e.stopPropagation()}
                >
                    {/* Success screen */}
                    {done ? (
                        <div className="p-10 text-center space-y-5">
                            <div
                                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto border-2"
                                style={{ backgroundColor: color + '18', borderColor: color + '40' }}
                            >
                                <CheckCircle2 className="w-8 h-8" style={{ color }} />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold">Demo Requested!</h2>
                                <p className="text-[hsl(var(--muted-foreground))] text-sm mt-2 leading-relaxed">
                                    Thanks, <strong>{form.name.split(' ')[0]}</strong>! Our team will reach out
                                    within 24 hours to schedule your <strong>{product?.name}</strong> demo.
                                </p>
                            </div>
                            <Button
                                onClick={onClose}
                                className="w-full rounded-xl font-bold text-slate-950"
                                style={{ backgroundColor: color }}
                            >
                                Close
                            </Button>
                        </div>
                    ) : (
                        <>
                            {/* Header — product branding */}
                            <div
                                className="relative px-6 pt-6 pb-5"
                                style={{ background: `linear-gradient(135deg, ${color}18, transparent)` }}
                            >
                                <button
                                    onClick={onClose}
                                    className="absolute right-4 top-4 p-1.5 rounded-lg text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] hover:bg-[hsl(var(--muted))] transition-all"
                                >
                                    <X className="w-4 h-4" />
                                </button>

                                <div className="flex items-center gap-4">
                                    {product?.image && (
                                        <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 border border-[hsl(var(--border))]">
                                            <img src={product.image} alt={product.name}
                                                className="w-full h-full object-cover" />
                                        </div>
                                    )}
                                    <div>
                                        <div className="flex items-center gap-2 mb-0.5">
                                            {product?.badge && (
                                                <span
                                                    className="text-[10px] px-2 py-0.5 rounded-full font-bold text-white"
                                                    style={{ backgroundColor: color }}
                                                >
                                                    {product.badge}
                                                </span>
                                            )}
                                        </div>
                                        <h2 className="text-xl font-bold">
                                            Request a {product?.name} Demo
                                        </h2>
                                        <p className="text-[hsl(var(--muted-foreground))] text-xs mt-0.5">
                                            Fill in your details and we'll be in touch within 24 hours.
                                        </p>
                                    </div>
                                </div>

                                {/* Accent bar */}
                                <div className="absolute bottom-0 left-0 right-0 h-0.5"
                                    style={{ background: `linear-gradient(to right, ${color}, transparent)` }} />
                            </div>

                            {/* Form */}
                            <form onSubmit={handleSubmit} className="px-6 pb-6 pt-5 space-y-4">
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="space-y-1">
                                        <label className="text-xs font-medium text-[hsl(var(--muted-foreground))] uppercase tracking-wide">
                                            Full Name <span className="text-red-500">*</span>
                                        </label>
                                        <Input
                                            placeholder="John Doe"
                                            value={form.name}
                                            onChange={e => set('name', e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-medium text-[hsl(var(--muted-foreground))] uppercase tracking-wide">
                                            Email <span className="text-red-500">*</span>
                                        </label>
                                        <Input
                                            type="email"
                                            placeholder="you@company.com"
                                            value={form.email}
                                            onChange={e => set('email', e.target.value)}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <div className="space-y-1">
                                        <label className="text-xs font-medium text-[hsl(var(--muted-foreground))] uppercase tracking-wide">
                                            Phone
                                        </label>
                                        <Input
                                            placeholder="+254 7XX XXX XXX"
                                            value={form.phone}
                                            onChange={e => set('phone', e.target.value)}
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-medium text-[hsl(var(--muted-foreground))] uppercase tracking-wide">
                                            Company / Organisation
                                        </label>
                                        <Input
                                            placeholder="Your company"
                                            value={form.company}
                                            onChange={e => set('company', e.target.value)}
                                        />
                                    </div>
                                </div>

                                {/* Pre-filled product field — read only, styled */}
                                <div className="space-y-1">
                                    <label className="text-xs font-medium text-[hsl(var(--muted-foreground))] uppercase tracking-wide">
                                        Product of Interest
                                    </label>
                                    <div
                                        className="flex items-center gap-2 px-3 py-2 rounded-md border text-sm font-medium"
                                        style={{
                                            borderColor: color + '40',
                                            backgroundColor: color + '08',
                                            color,
                                        }}
                                    >
                                        <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                                        {product?.name}
                                        {product?.tagline && (
                                            <span className="text-[hsl(var(--muted-foreground))] font-normal text-xs ml-1">
                                                — {product.tagline}
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <label className="text-xs font-medium text-[hsl(var(--muted-foreground))] uppercase tracking-wide">
                                        Anything specific you'd like to see?
                                    </label>
                                    <textarea
                                        placeholder="e.g. How payroll compliance works, M-Pesa integration demo, number of employees..."
                                        value={form.description}
                                        onChange={e => set('description', e.target.value)}
                                        rows={3}
                                        className="w-full rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-3 py-2 text-sm text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))] focus:outline-none focus:ring-2 resize-none"
                                        style={{ '--tw-ring-color': color }}
                                    />
                                </div>

                                <Button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full rounded-xl font-bold text-slate-950 gap-2"
                                    style={{ backgroundColor: color }}
                                >
                                    {loading ? (
                                        <>
                                            <span className="w-4 h-4 border-2 border-slate-950/30 border-t-slate-950 rounded-full animate-spin" />
                                            Sending…
                                        </>
                                    ) : (
                                        <>
                                            <Send className="w-4 h-4" />
                                            Request Demo
                                        </>
                                    )}
                                </Button>

                                <p className="text-center text-[10px] text-[hsl(var(--muted-foreground))]">
                                    No commitment required · We'll contact you to schedule a convenient time
                                </p>
                            </form>
                        </>
                    )}
                </motion.div>
            </div>
        </AnimatePresence>
    )
}
