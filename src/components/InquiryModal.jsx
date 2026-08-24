import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { X, Check, ArrowRight, ArrowLeft, Send, User, Briefcase, DollarSign, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { publicApi } from '@/lib/api';

const SERVICES = [
    'Custom Software Development',
    'Cloud Infrastructure Setup',
    'AI Workflow Automation',
    'Web Development',
    'Mobile App Development',
    'Staff360 (HR & Payroll)',
    'DD POS (Hospitality)',
    'MFI Pro (Microfinance)',
    'Other / Not sure yet',
];

const BUDGETS = [
    { label: 'Under KES 50K', value: '<50k' },
    { label: 'KES 50K – 200K', value: '50k-200k' },
    { label: 'KES 200K – 500K', value: '200k-500k' },
    { label: 'KES 500K – 1M', value: '500k-1m' },
    { label: 'Over KES 1M', value: '>1m' },
    { label: 'Not decided yet', value: 'tbd' },
];

const TIMELINES = [
    'ASAP (1-2 weeks)',
    '1 month',
    '2-3 months',
    '3-6 months',
    'Flexible',
];

const STEPS = [
    { id: 'contact', label: 'Contact', icon: User },
    { id: 'service', label: 'Service', icon: Briefcase },
    { id: 'budget', label: 'Budget', icon: DollarSign },
    { id: 'details', label: 'Details', icon: MessageSquare },
];

const slide = {
    enter: (dir) => ({ opacity: 0, x: dir > 0 ? 40 : -40 }),
    center: { opacity: 1, x: 0, transition: { duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] } },
    exit: (dir) => ({ opacity: 0, x: dir > 0 ? -40 : 40, transition: { duration: 0.2 } }),
};

export default function InquiryModal({ onClose }) {
    const [step, setStep] = useState(0);
    const [dir, setDir] = useState(1);
    const [loading, setLoading] = useState(false);
    const [done, setDone] = useState(false);
    const [form, setForm] = useState({
        name: '', email: '', phone: '', company: '',
        service: '', budget: '', timeline: '', description: '',
    });

    const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

    const next = () => { setDir(1); setStep(s => s + 1); };
    const back = () => { setDir(-1); setStep(s => s - 1); };

    const canNext = () => {
        if (step === 0) return form.name && form.email;
        if (step === 1) return !!form.service;
        if (step === 2) return !!form.budget;
        return true;
    };

    const handleSubmit = async () => {
        setLoading(true);
        try {
            await publicApi.submitInquiry(form);
            setDone(true);
        } catch (e) {
            toast.error(e.message || 'Submission failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (done) return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4" onClick={onClose}>
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-[hsl(var(--card))] border border-[hsl(var(--border))] rounded-2xl p-10 text-center max-w-sm w-full"
                onClick={e => e.stopPropagation()}
            >
                <div className="w-16 h-16 rounded-full bg-emerald-500/15 border-2 border-emerald-500/40 flex items-center justify-center mx-auto mb-5">
                    <Check className="w-8 h-8 text-emerald-400" />
                </div>
                <h2 className="text-2xl font-bold mb-2">Inquiry Sent!</h2>
                <p className="text-[hsl(var(--muted-foreground))] text-sm leading-relaxed mb-6">
                    Thanks {form.name.split(' ')[0]}! We've received your inquiry and will get back to you within 24 hours.
                </p>
                <Button onClick={onClose} className="w-full bg-[hsl(193,82%,50%)] text-slate-950 font-bold rounded-xl">
                    Done
                </Button>
            </motion.div>
        </div>
    );

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 py-8" onClick={onClose}>
            <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="bg-[hsl(var(--card))] border border-[hsl(var(--border))] rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden"
                onClick={e => e.stopPropagation()}
            >
                {/* Header */}
                <div className="relative px-6 pt-6 pb-4 border-b border-[hsl(var(--border))]">
                    <button onClick={onClose} className="absolute right-4 top-4 p-1.5 rounded-lg text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] hover:bg-[hsl(var(--muted))] transition-all">
                        <X className="w-4 h-4" />
                    </button>
                    <h2 className="text-xl font-bold">Start a Project</h2>
                    <p className="text-[hsl(var(--muted-foreground))] text-sm mt-0.5">Tell us about your needs — takes 2 minutes</p>
                </div>

                {/* Stepper */}
                <div className="flex items-center px-6 pt-5 pb-1 gap-0">
                    {STEPS.map(({ id, label, icon: Icon }, i) => (
                        <div key={id} className="flex items-center flex-1">
                            <div className="flex flex-col items-center gap-1">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all duration-300 ${i < step ? 'bg-emerald-500 border-emerald-500 text-white'
                                        : i === step ? 'bg-[hsl(193,82%,50%)] border-[hsl(193,82%,50%)] text-slate-950'
                                            : 'border-[hsl(var(--border))] text-[hsl(var(--muted-foreground))] bg-[hsl(var(--background))]'
                                    }`}>
                                    {i < step ? <Check className="w-3.5 h-3.5" /> : <Icon className="w-3.5 h-3.5" />}
                                </div>
                                <span className={`text-[9px] uppercase tracking-wide font-medium hidden sm:block ${i === step ? 'text-[hsl(193,82%,50%)]' : 'text-[hsl(var(--muted-foreground))]'}`}>
                                    {label}
                                </span>
                            </div>
                            {i < STEPS.length - 1 && (
                                <div className={`flex-1 h-0.5 mx-1 transition-all duration-500 ${i < step ? 'bg-emerald-500' : 'bg-[hsl(var(--border))]'}`} />
                            )}
                        </div>
                    ))}
                </div>

                {/* Step content */}
                <div className="px-6 py-5 min-h-[240px] overflow-hidden relative">
                    <AnimatePresence mode="wait" custom={dir}>
                        <motion.div key={step} custom={dir} variants={slide} initial="enter" animate="center" exit="exit">

                            {/* Step 0 — Contact info */}
                            {step === 0 && (
                                <div className="space-y-3">
                                    <h3 className="font-semibold text-[hsl(var(--foreground))]">Your contact details</h3>
                                    <div className="grid grid-cols-2 gap-3">
                                        <Input placeholder="Full Name *" value={form.name} onChange={e => set('name', e.target.value)} />
                                        <Input placeholder="Email *" type="email" value={form.email} onChange={e => set('email', e.target.value)} />
                                        <Input placeholder="Phone" value={form.phone} onChange={e => set('phone', e.target.value)} />
                                        <Input placeholder="Company" value={form.company} onChange={e => set('company', e.target.value)} />
                                    </div>
                                </div>
                            )}

                            {/* Step 1 — Service */}
                            {step === 1 && (
                                <div className="space-y-3">
                                    <h3 className="font-semibold text-[hsl(var(--foreground))]">What service are you interested in?</h3>
                                    <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
                                        {SERVICES.map(s => (
                                            <button
                                                key={s}
                                                onClick={() => set('service', s)}
                                                className={`text-left px-3 py-2.5 rounded-xl border text-sm font-medium transition-all ${form.service === s
                                                        ? 'border-[hsl(193,82%,50%)] bg-[hsl(193,82%,50%,0.1)] text-[hsl(193,82%,50%)]'
                                                        : 'border-[hsl(var(--border))] text-[hsl(var(--muted-foreground))] hover:border-[hsl(193,82%,50%,0.5)] hover:text-[hsl(var(--foreground))]'
                                                    }`}
                                            >
                                                {s}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Step 2 — Budget */}
                            {step === 2 && (
                                <div className="space-y-3">
                                    <h3 className="font-semibold text-[hsl(var(--foreground))]">What's your approximate budget?</h3>
                                    <div className="grid grid-cols-2 gap-2">
                                        {BUDGETS.map(({ label, value }) => (
                                            <button
                                                key={value}
                                                onClick={() => set('budget', value)}
                                                className={`text-left px-3 py-3 rounded-xl border text-sm font-medium transition-all ${form.budget === value
                                                        ? 'border-[hsl(193,82%,50%)] bg-[hsl(193,82%,50%,0.1)] text-[hsl(193,82%,50%)]'
                                                        : 'border-[hsl(var(--border))] text-[hsl(var(--muted-foreground))] hover:border-[hsl(193,82%,50%,0.5)] hover:text-[hsl(var(--foreground))]'
                                                    }`}
                                            >
                                                {label}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Step 3 — Details */}
                            {step === 3 && (
                                <div className="space-y-3">
                                    <h3 className="font-semibold text-[hsl(var(--foreground))]">Project details</h3>
                                    <div className="space-y-2">
                                        <p className="text-xs text-[hsl(var(--muted-foreground))] uppercase tracking-wider">Timeline</p>
                                        <div className="flex flex-wrap gap-2">
                                            {TIMELINES.map(t => (
                                                <button key={t} onClick={() => set('timeline', t)}
                                                    className={`px-3 py-1.5 rounded-full border text-xs font-medium transition-all ${form.timeline === t
                                                            ? 'border-[hsl(193,82%,50%)] bg-[hsl(193,82%,50%,0.1)] text-[hsl(193,82%,50%)]'
                                                            : 'border-[hsl(var(--border))] text-[hsl(var(--muted-foreground))] hover:border-[hsl(193,82%,50%,0.5)]'
                                                        }`}
                                                >
                                                    {t}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    <textarea
                                        placeholder="Tell us about your project, goals, and any specific requirements..."
                                        value={form.description}
                                        onChange={e => set('description', e.target.value)}
                                        rows={4}
                                        className="w-full rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-3 py-2.5 text-sm text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))] focus:outline-none focus:ring-2 focus:ring-[hsl(193,82%,50%)] resize-none"
                                    />
                                </div>
                            )}

                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Footer nav */}
                <div className="px-6 pb-6 flex items-center justify-between gap-3">
                    <Button variant="outline" onClick={back} disabled={step === 0} className="gap-2">
                        <ArrowLeft className="w-4 h-4" /> Back
                    </Button>
                    <div className="flex gap-1.5">
                        {STEPS.map((_, i) => (
                            <div key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i === step ? 'w-6 bg-[hsl(193,82%,50%)]' : i < step ? 'w-1.5 bg-emerald-500' : 'w-1.5 bg-[hsl(var(--border))]'}`} />
                        ))}
                    </div>
                    {step < STEPS.length - 1 ? (
                        <Button onClick={next} disabled={!canNext()} className="bg-[hsl(193,82%,50%)] text-slate-950 font-bold gap-2">
                            Next <ArrowRight className="w-4 h-4" />
                        </Button>
                    ) : (
                        <Button onClick={handleSubmit} disabled={loading} className="bg-[hsl(193,82%,50%)] text-slate-950 font-bold gap-2">
                            {loading
                                ? <><span className="w-4 h-4 border-2 border-slate-950/30 border-t-slate-950 rounded-full animate-spin" />Sending…</>
                                : <><Send className="w-4 h-4" />Submit</>
                            }
                        </Button>
                    )}
                </div>
            </motion.div>
        </div>
    );
}
