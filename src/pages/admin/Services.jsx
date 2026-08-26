import { useEffect, useRef, useState } from 'react';
import { servicesApi } from '@/lib/api';
import { toast } from 'sonner';
import { Plus, Pencil, Trash2, X, Eye, EyeOff, GripVertical, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ICON_OPTIONS, getServiceIcon } from '@/lib/serviceIcons';

const EMPTY = {
    title: '', shortDesc: '', description: '',
    icon: 'Code2', color: '#1bbde4', image: '',
    category: 'software', features: [], published: true, order: 0,
};
const CATEGORIES = ['software', 'cloud', 'ai', 'web', 'mobile', 'database', 'other'];

// ── Icon picker ───────────────────────────────────────────────────────────────
function IconPicker({ value, onChange }) {
    const [open, setOpen] = useState(false);
    const ref = useRef(null);
    const SelectedIcon = getServiceIcon(value, 'other');

    // Close on outside click
    useEffect(() => {
        if (!open) return;
        const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, [open]);

    return (
        <div className="relative" ref={ref}>
            <label className="text-xs font-medium text-slate-400 uppercase tracking-wider block mb-1">Icon</label>
            <button
                type="button"
                onClick={() => setOpen(o => !o)}
                className="flex items-center gap-2 w-full bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-sm text-white hover:border-slate-600 transition-colors"
            >
                <SelectedIcon className="w-4 h-4 text-[hsl(193,82%,50%)]" />
                <span className="flex-1 text-left">{value || 'Choose icon'}</span>
                <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform ${open ? 'rotate-180' : ''}`} />
            </button>

            {open && (
                <div className="absolute top-full left-0 right-0 mt-1 z-50 bg-slate-800 border border-slate-700 rounded-xl shadow-xl p-3 grid grid-cols-5 gap-1.5 max-h-56 overflow-y-auto">
                    {ICON_OPTIONS.map(({ name, label, Icon }) => (
                        <button
                            key={name}
                            type="button"
                            title={label}
                            onClick={() => { onChange(name); setOpen(false); }}
                            className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-all text-center ${value === name
                                ? 'bg-[hsl(193,82%,50%,0.2)] border border-[hsl(193,82%,50%,0.5)]'
                                : 'hover:bg-slate-700 border border-transparent'
                                }`}
                        >
                            <Icon className={`w-4 h-4 ${value === name ? 'text-[hsl(193,82%,50%)]' : 'text-slate-400'}`} />
                            <span className="text-[8px] text-slate-500 truncate w-full">{label}</span>
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

// ── Dynamic feature list ──────────────────────────────────────────────────────
function FeatureList({ features, onChange }) {
    const [draft, setDraft] = useState('');
    const inputRef = useRef(null);

    const add = () => {
        const t = draft.trim();
        if (!t) return;
        if (features.includes(t)) { toast.error('Already added'); return; }
        onChange([...features, t]);
        setDraft('');
        inputRef.current?.focus();
    };

    const remove = (idx) => onChange(features.filter((_, i) => i !== idx));

    const handleKey = (e) => {
        if (e.key === 'Enter') { e.preventDefault(); add(); }
        if (e.key === 'Backspace' && !draft && features.length) remove(features.length - 1);
    };

    return (
        <div className="space-y-2">
            <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                Features ({features.length})
            </label>

            {features.length > 0 && (
                <ul className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                    {features.map((f, i) => (
                        <li key={i} className="flex items-center gap-2 bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 group">
                            <GripVertical className="w-3.5 h-3.5 text-slate-600 flex-shrink-0" />
                            <span className="flex-1 text-sm text-slate-200">{f}</span>
                            <button type="button" onClick={() => remove(i)}
                                className="p-0.5 rounded text-slate-600 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100">
                                <X className="w-3.5 h-3.5" />
                            </button>
                        </li>
                    ))}
                </ul>
            )}

            <div className="flex gap-2">
                <Input ref={inputRef} value={draft} onChange={e => setDraft(e.target.value)} onKeyDown={handleKey}
                    placeholder="Type a feature and press Enter or +"
                    className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 text-sm" />
                <Button type="button" onClick={add} disabled={!draft.trim()}
                    className="bg-[hsl(193,82%,50%)] text-slate-950 font-bold px-3 flex-shrink-0">
                    <Plus className="w-4 h-4" />
                </Button>
            </div>
            <p className="text-[10px] text-slate-600">Enter to add · Backspace on empty to remove last</p>
        </div>
    );
}

// ── Service modal ─────────────────────────────────────────────────────────────
function ServiceModal({ service, onClose, onSave }) {
    const [form, setForm] = useState(
        service
            ? { ...EMPTY, ...service, features: Array.isArray(service.features) ? [...service.features] : [] }
            : { ...EMPTY }
    );
    const [loading, setLoading] = useState(false);
    const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

    const handleSave = async () => {
        if (!form.title || !form.description) { toast.error('Title and description are required'); return; }
        setLoading(true);
        try { await onSave({ ...form }); onClose(); }
        catch (e) { toast.error(e.message); }
        finally { setLoading(false); }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 py-6" onClick={onClose}>
            <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-xl max-h-[92vh] overflow-y-auto p-6 space-y-4"
                onClick={e => e.stopPropagation()}>

                {/* Header */}
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-white">{service ? 'Edit Service' : 'New Service'}</h2>
                    <button onClick={onClose} className="text-slate-500 hover:text-white"><X className="w-5 h-5" /></button>
                </div>

                {/* Fields */}
                <div className="space-y-4">

                    {/* Title */}
                    <div className="space-y-1">
                        <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Title *</label>
                        <Input placeholder="e.g. Custom Software Development" value={form.title}
                            onChange={e => set('title', e.target.value)}
                            className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500" />
                    </div>

                    {/* Short desc */}
                    <div className="space-y-1">
                        <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Short Description</label>
                        <Input placeholder="One-line summary shown on cards" value={form.shortDesc}
                            onChange={e => set('shortDesc', e.target.value)}
                            className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500" />
                    </div>

                    {/* Description */}
                    <div className="space-y-1">
                        <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Full Description *</label>
                        <textarea placeholder="Detailed description…" value={form.description}
                            onChange={e => set('description', e.target.value)} rows={4}
                            className="w-full bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-sm text-white placeholder:text-slate-500 resize-none focus:outline-none focus:ring-2 focus:ring-[hsl(193,82%,50%)]" />
                    </div>

                    {/* Icon + Color */}
                    <div className="grid grid-cols-2 gap-3 relative">
                        <IconPicker value={form.icon} onChange={v => set('icon', v)} />
                        <div className="space-y-1">
                            <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Accent Color</label>
                            <div className="flex items-center gap-2">
                                <input type="color" value={form.color} onChange={e => set('color', e.target.value)}
                                    className="w-9 h-9 rounded-lg cursor-pointer border border-slate-700 bg-transparent flex-shrink-0" />
                                <Input placeholder="#1bbde4" value={form.color} onChange={e => set('color', e.target.value)}
                                    className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 font-mono" />
                            </div>
                        </div>
                    </div>

                    {/* Preview: icon with chosen color */}
                    {form.icon && (
                        <div className="flex items-center gap-3 p-3 bg-slate-800 rounded-xl border border-slate-700">
                            {(() => {
                                const Icon = getServiceIcon(form.icon, form.category);
                                return (
                                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                                        style={{ background: form.color + '20', border: `1px solid ${form.color}40` }}>
                                        <Icon className="w-5 h-5" style={{ color: form.color }} />
                                    </div>
                                );
                            })()}
                            <div>
                                <p className="text-sm font-semibold text-white">{form.title || 'Service Title'}</p>
                                <p className="text-xs text-slate-400">{form.shortDesc || 'Short description'}</p>
                            </div>
                        </div>
                    )}

                    {/* Image */}
                    <div className="space-y-1">
                        <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Image URL</label>
                        <Input placeholder="https://images.unsplash.com/…" value={form.image}
                            onChange={e => set('image', e.target.value)}
                            className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500" />
                        {form.image && (
                            <img src={form.image} alt="preview"
                                className="w-full h-24 object-cover rounded-lg mt-1 border border-slate-700"
                                onError={e => { e.target.style.display = 'none'; }} />
                        )}
                    </div>

                    {/* Category + Order */}
                    <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                            <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Category</label>
                            <select value={form.category} onChange={e => set('category', e.target.value)}
                                className="w-full bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-sm text-white capitalize focus:outline-none focus:ring-2 focus:ring-[hsl(193,82%,50%)]">
                                {CATEGORIES.map(c => <option key={c} value={c} className="capitalize">{c}</option>)}
                            </select>
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Display Order</label>
                            <Input type="number" placeholder="1" value={form.order}
                                onChange={e => set('order', Number(e.target.value))}
                                className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500" />
                        </div>
                    </div>

                    {/* Features */}
                    <FeatureList features={form.features} onChange={v => set('features', v)} />

                    {/* Published toggle */}
                    <label className="flex items-center gap-3 cursor-pointer pt-1">
                        <div onClick={() => set('published', !form.published)}
                            className={`relative w-10 h-5 rounded-full transition-colors ${form.published ? 'bg-[hsl(193,82%,50%)]' : 'bg-slate-700'}`}>
                            <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${form.published ? 'translate-x-5' : 'translate-x-0.5'}`} />
                        </div>
                        <span className="text-sm text-slate-300">
                            {form.published ? 'Published (visible on site)' : 'Draft (hidden from site)'}
                        </span>
                    </label>
                </div>

                {/* Footer */}
                <div className="flex gap-3 pt-2">
                    <Button variant="outline" onClick={onClose} className="flex-1 border-slate-700 text-slate-300 hover:text-white">
                        Cancel
                    </Button>
                    <Button onClick={handleSave} disabled={loading} className="flex-1 bg-[hsl(193,82%,50%)] text-slate-950 font-bold">
                        {loading
                            ? <><span className="w-4 h-4 border-2 border-slate-950/30 border-t-slate-950 rounded-full animate-spin" />Saving…</>
                            : service ? 'Save Changes' : 'Create Service'
                        }
                    </Button>
                </div>
            </div>
        </div>
    );
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function AdminServices() {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modal, setModal] = useState(null);

    const load = async () => {
        try { const { data } = await servicesApi.list(); setServices(data); }
        catch { toast.error('Failed to load services'); }
        finally { setLoading(false); }
    };

    useEffect(() => { load(); }, []);

    const handleSave = async (payload) => {
        if (modal !== 'new') {
            const { data } = await servicesApi.update(modal._id, payload);
            setServices(ss => ss.map(s => s._id === modal._id ? data : s));
            toast.success('Service updated');
        } else {
            const { data } = await servicesApi.create(payload);
            setServices(ss => [data, ...ss]);
            toast.success('Service created');
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('Delete this service?')) return;
        try { await servicesApi.remove(id); setServices(ss => ss.filter(s => s._id !== id)); toast.success('Service deleted'); }
        catch (e) { toast.error(e.message); }
    };

    const togglePublished = async (svc) => {
        try {
            const { data } = await servicesApi.update(svc._id, { published: !svc.published });
            setServices(ss => ss.map(s => s._id === svc._id ? data : s));
        } catch (e) { toast.error(e.message); }
    };

    return (
        <div className="space-y-5">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white">Services</h1>
                    <p className="text-slate-400 text-sm">{services.length} services configured</p>
                </div>
                <Button onClick={() => setModal('new')} className="bg-[hsl(193,82%,50%)] text-slate-950 font-bold gap-2">
                    <Plus className="w-4 h-4" /> New Service
                </Button>
            </div>

            {loading ? (
                <div className="grid md:grid-cols-2 gap-4">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="h-40 bg-slate-900 border border-slate-800 rounded-2xl animate-pulse" />
                    ))}
                </div>
            ) : services.length === 0 ? (
                <div className="text-center py-20 text-slate-500">
                    <p className="text-lg mb-2">No services yet</p>
                    <p className="text-sm">
                        Create one above or run{' '}
                        <code className="bg-slate-800 px-1.5 py-0.5 rounded text-slate-300">node src/seed.js</code>
                        {' '}to seed defaults.
                    </p>
                </div>
            ) : (
                <div className="grid md:grid-cols-4 gap-4">
                    {services.map(svc => {
                        const Icon = getServiceIcon(svc.icon, svc.category);
                        return (
                            <div key={svc._id}
                                className="bg-slate-900 border border-slate-800 rounded-2xl p-5 hover:border-slate-700 transition-all group">
                                {/* Color band */}
                                <div className="h-0.5 w-full rounded-full mb-4" style={{ backgroundColor: svc.color }} />

                                <div className="flex items-start justify-between gap-3 mb-3">
                                    <div className="flex items-center gap-3">
                                        {/* Real icon */}
                                        <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                                            style={{ background: svc.color + '18', border: `1px solid ${svc.color}30` }}>
                                            <Icon className="w-5 h-5" style={{ color: svc.color }} />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-white text-sm">{svc.title}</h3>
                                            <span className="text-[10px] uppercase tracking-wider font-medium capitalize"
                                                style={{ color: svc.color }}>{svc.category}</span>
                                        </div>
                                    </div>
                                    {/* Actions */}
                                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button onClick={() => togglePublished(svc)} title={svc.published ? 'Unpublish' : 'Publish'}
                                            className="p-1.5 rounded-lg text-slate-500 hover:text-amber-400 hover:bg-amber-500/10 transition-all">
                                            {svc.published ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                                        </button>
                                        <button onClick={() => setModal(svc)}
                                            className="p-1.5 rounded-lg text-slate-500 hover:text-[hsl(193,82%,50%)] hover:bg-[hsl(193,82%,50%,0.1)] transition-all">
                                            <Pencil className="w-3.5 h-3.5" />
                                        </button>
                                        <button onClick={() => handleDelete(svc._id)}
                                            className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-all">
                                            <Trash2 className="w-3.5 h-3.5" />
                                        </button>
                                    </div>
                                </div>

                                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed mb-3">
                                    {svc.shortDesc || svc.description}
                                </p>

                                {/* Feature chip preview */}
                                {svc.features?.length > 0 && (
                                    <div className="flex flex-wrap gap-1 mb-3">
                                        {svc.features.slice(0, 3).map((f, i) => (
                                            <span key={i}
                                                className="text-[9px] px-2 py-0.5 rounded-full border font-medium truncate max-w-[130px]"
                                                style={{ borderColor: svc.color + '40', color: svc.color }}>
                                                {f}
                                            </span>
                                        ))}
                                        {svc.features.length > 3 && (
                                            <span className="text-[9px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-500">
                                                +{svc.features.length - 3} more
                                            </span>
                                        )}
                                    </div>
                                )}

                                <div className="flex items-center gap-2">
                                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${svc.published ? 'text-emerald-400 bg-emerald-500/10' : 'text-slate-500 bg-slate-800'}`}>
                                        {svc.published ? '● Published' : '○ Draft'}
                                    </span>
                                    <span className="text-[10px] text-slate-600">
                                        {svc.features?.length || 0} features · order {svc.order}
                                    </span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {modal && (
                <ServiceModal
                    service={modal === 'new' ? null : modal}
                    onClose={() => setModal(null)}
                    onSave={handleSave}
                />
            )}
        </div>
    );
}
