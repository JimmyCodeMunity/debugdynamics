import { useEffect, useRef, useState } from 'react';
import { productsApi } from '@/lib/api';
import { toast } from 'sonner';
import { Plus, Pencil, Trash2, X, Eye, EyeOff, GripVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const EMPTY = {
    name: '', tagline: '', description: '', badge: '',
    color: '#1bbde4', image: '', features: [],
    audience: '', published: true, order: 0,
};

// ── Same dynamic feature list as Services ─────────────────────────────────────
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
                <Input ref={inputRef} value={draft} onChange={e => setDraft(e.target.value)}
                    onKeyDown={handleKey} placeholder="Type a feature and press Enter or +"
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

// ── Metrics list ──────────────────────────────────────────────────────────────
function MetricsList({ metrics, onChange }) {
    const [value, setValue] = useState('');
    const [label, setLabel] = useState('');

    const add = () => {
        if (!value.trim() || !label.trim()) return;
        onChange([...metrics, { value: value.trim(), label: label.trim() }]);
        setValue(''); setLabel('');
    };
    const remove = (idx) => onChange(metrics.filter((_, i) => i !== idx));

    return (
        <div className="space-y-2">
            <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                Metrics ({metrics.length})
            </label>
            {metrics.length > 0 && (
                <div className="flex flex-wrap gap-2">
                    {metrics.map((m, i) => (
                        <div key={i} className="flex items-center gap-2 bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 group">
                            <span className="text-sm font-bold text-white">{m.value}</span>
                            <span className="text-xs text-slate-400">{m.label}</span>
                            <button type="button" onClick={() => remove(i)}
                                className="p-0.5 text-slate-600 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100">
                                <X className="w-3 h-3" />
                            </button>
                        </div>
                    ))}
                </div>
            )}
            <div className="flex gap-2">
                <Input placeholder="Value (e.g. 80%)" value={value} onChange={e => setValue(e.target.value)}
                    className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 text-sm" />
                <Input placeholder="Label (e.g. Time saved)" value={label} onChange={e => setLabel(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && add()}
                    className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 text-sm" />
                <Button type="button" onClick={add} disabled={!value.trim() || !label.trim()}
                    className="bg-[hsl(193,82%,50%)] text-slate-950 font-bold px-3 flex-shrink-0">
                    <Plus className="w-4 h-4" />
                </Button>
            </div>
        </div>
    );
}

// ── Product modal ─────────────────────────────────────────────────────────────
function ProductModal({ product, onClose, onSave }) {
    const [form, setForm] = useState(
        product
            ? {
                ...EMPTY, ...product,
                features: Array.isArray(product.features) ? [...product.features] : [],
                metrics: Array.isArray(product.metrics) ? [...product.metrics] : [],
            }
            : { ...EMPTY, features: [], metrics: [] }
    );
    const [loading, setLoading] = useState(false);
    const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

    const handleSave = async () => {
        if (!form.name || !form.description) { toast.error('Name and description are required'); return; }
        setLoading(true);
        try { await onSave({ ...form }); onClose(); }
        catch (e) { toast.error(e.message); }
        finally { setLoading(false); }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 py-6" onClick={onClose}>
            <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-xl max-h-[92vh] overflow-y-auto p-6 space-y-4"
                onClick={e => e.stopPropagation()}>

                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-white">{product ? 'Edit Product' : 'New Product'}</h2>
                    <button onClick={onClose}><X className="w-5 h-5 text-slate-500" /></button>
                </div>

                <div className="space-y-4">
                    {/* Name + Badge */}
                    <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                            <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Name *</label>
                            <Input placeholder="e.g. Staff360" value={form.name} onChange={e => set('name', e.target.value)}
                                className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500" />
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Badge</label>
                            <Input placeholder="e.g. HR & Payroll" value={form.badge} onChange={e => set('badge', e.target.value)}
                                className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500" />
                        </div>
                    </div>

                    {/* Tagline */}
                    <div className="space-y-1">
                        <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Tagline</label>
                        <Input placeholder="Smart HR & Payroll Management Platform" value={form.tagline}
                            onChange={e => set('tagline', e.target.value)}
                            className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500" />
                    </div>

                    {/* Description */}
                    <div className="space-y-1">
                        <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Description *</label>
                        <textarea placeholder="Full product description…" value={form.description}
                            onChange={e => set('description', e.target.value)} rows={4}
                            className="w-full bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-sm text-white placeholder:text-slate-500 resize-none focus:outline-none focus:ring-2 focus:ring-[hsl(193,82%,50%)]" />
                    </div>

                    {/* Color */}
                    <div className="space-y-1">
                        <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Accent Color</label>
                        <div className="flex items-center gap-2">
                            <input type="color" value={form.color} onChange={e => set('color', e.target.value)}
                                className="w-9 h-9 rounded-lg cursor-pointer border border-slate-700 bg-transparent flex-shrink-0" />
                            <Input placeholder="#1bbde4" value={form.color} onChange={e => set('color', e.target.value)}
                                className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 font-mono" />
                        </div>
                    </div>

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

                    {/* Audience */}
                    <div className="space-y-1">
                        <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Target Audience</label>
                        <Input placeholder="SMEs · NGOs · Schools · Healthcare" value={form.audience}
                            onChange={e => set('audience', e.target.value)}
                            className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500" />
                    </div>

                    {/* Features — dynamic list */}
                    <FeatureList features={form.features} onChange={v => set('features', v)} />

                    {/* Metrics */}
                    <MetricsList metrics={form.metrics || []} onChange={v => set('metrics', v)} />

                    {/* Order + Published */}
                    <div className="flex items-center justify-between gap-4">
                        <label className="flex items-center gap-3 cursor-pointer">
                            <div onClick={() => set('published', !form.published)}
                                className={`relative w-10 h-5 rounded-full transition-colors ${form.published ? 'bg-[hsl(193,82%,50%)]' : 'bg-slate-700'}`}>
                                <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${form.published ? 'translate-x-5' : 'translate-x-0.5'}`} />
                            </div>
                            <span className="text-sm text-slate-300">
                                {form.published ? 'Published' : 'Draft'}
                            </span>
                        </label>
                        <div className="flex items-center gap-2">
                            <label className="text-xs text-slate-400 uppercase tracking-wider">Order</label>
                            <Input type="number" value={form.order} onChange={e => set('order', Number(e.target.value))}
                                className="bg-slate-800 border-slate-700 text-white w-20" />
                        </div>
                    </div>
                </div>

                <div className="flex gap-3 pt-2">
                    <Button variant="outline" onClick={onClose} className="flex-1 border-slate-700 text-slate-300 hover:text-white">
                        Cancel
                    </Button>
                    <Button onClick={handleSave} disabled={loading} className="flex-1 bg-[hsl(193,82%,50%)] text-slate-950 font-bold">
                        {loading
                            ? <><span className="w-4 h-4 border-2 border-slate-950/30 border-t-slate-950 rounded-full animate-spin" />Saving…</>
                            : product ? 'Save Changes' : 'Create Product'
                        }
                    </Button>
                </div>
            </div>
        </div>
    );
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function AdminProducts() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modal, setModal] = useState(null);

    const load = async () => {
        try { const { data } = await productsApi.list(); setProducts(data); }
        catch { toast.error('Failed to load products'); }
        finally { setLoading(false); }
    };

    useEffect(() => { load(); }, []);

    const handleSave = async (payload) => {
        if (modal !== 'new') {
            const { data } = await productsApi.update(modal._id, payload);
            setProducts(ps => ps.map(p => p._id === modal._id ? data : p));
            toast.success('Product updated');
        } else {
            const { data } = await productsApi.create(payload);
            setProducts(ps => [data, ...ps]);
            toast.success('Product created');
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('Delete this product? This cannot be undone.')) return;
        try {
            await productsApi.remove(id);
            setProducts(ps => ps.filter(p => p._id !== id));
            toast.success('Product deleted');
        } catch (e) { toast.error(e.message); }
    };

    const togglePublished = async (prod) => {
        try {
            const { data } = await productsApi.update(prod._id, { published: !prod.published });
            setProducts(ps => ps.map(p => p._id === prod._id ? data : p));
        } catch (e) { toast.error(e.message); }
    };

    return (
        <div className="space-y-5 max-w-5xl">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white">Products</h1>
                    <p className="text-slate-400 text-sm">{products.length} products configured</p>
                </div>
                <Button onClick={() => setModal('new')} className="bg-[hsl(193,82%,50%)] text-slate-950 font-bold gap-2">
                    <Plus className="w-4 h-4" /> New Product
                </Button>
            </div>

            {loading ? (
                <div className="grid md:grid-cols-3 gap-4">
                    {[...Array(3)].map((_, i) => (
                        <div key={i} className="h-56 bg-slate-900 border border-slate-800 rounded-2xl animate-pulse" />
                    ))}
                </div>
            ) : products.length === 0 ? (
                <div className="text-center py-20 text-slate-500">
                    <p className="text-lg mb-2">No products yet</p>
                    <p className="text-sm">Run <code className="bg-slate-800 px-1.5 py-0.5 rounded text-slate-300">node src/seed.js</code> to seed defaults.</p>
                </div>
            ) : (
                <div className="grid md:grid-cols-3 gap-4">
                    {products.map(prod => (
                        <div key={prod._id}
                            className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-slate-700 transition-all group">
                            {/* Color band */}
                            <div className="h-1.5" style={{ backgroundColor: prod.color }} />
                            {prod.image && (
                                <div className="h-32 overflow-hidden">
                                    <img src={prod.image} alt={prod.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                </div>
                            )}
                            <div className="p-4 space-y-2">
                                <div className="flex items-start justify-between gap-2">
                                    <div>
                                        <h3 className="font-bold" style={{ color: prod.color }}>{prod.name}</h3>
                                        {prod.tagline && <p className="text-xs text-slate-400 mt-0.5">{prod.tagline}</p>}
                                    </div>
                                    {prod.badge && (
                                        <span className="text-[10px] px-2 py-0.5 rounded-full text-white font-bold flex-shrink-0"
                                            style={{ backgroundColor: prod.color }}>
                                            {prod.badge}
                                        </span>
                                    )}
                                </div>

                                <p className="text-xs text-slate-400 line-clamp-2">{prod.description}</p>

                                {/* Feature chips */}
                                {prod.features?.length > 0 && (
                                    <div className="flex flex-wrap gap-1">
                                        {prod.features.slice(0, 2).map((f, i) => (
                                            <span key={i}
                                                className="text-[9px] px-2 py-0.5 rounded-full border truncate max-w-[140px]"
                                                style={{ borderColor: prod.color + '40', color: prod.color }}>
                                                {f}
                                            </span>
                                        ))}
                                        {prod.features.length > 2 && (
                                            <span className="text-[9px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-500">
                                                +{prod.features.length - 2}
                                            </span>
                                        )}
                                    </div>
                                )}

                                <div className="flex items-center justify-between pt-1">
                                    <div className="flex items-center gap-1">
                                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${prod.published ? 'text-emerald-400 bg-emerald-500/10' : 'text-slate-500 bg-slate-800'}`}>
                                            {prod.published ? '● Live' : '○ Draft'}
                                        </span>
                                        <span className="text-[10px] text-slate-600">{prod.features?.length || 0} features</span>
                                    </div>
                                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button onClick={() => togglePublished(prod)} title={prod.published ? 'Unpublish' : 'Publish'}
                                            className="p-1.5 rounded text-slate-500 hover:text-amber-400 hover:bg-amber-500/10 transition-all">
                                            {prod.published ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                                        </button>
                                        <button onClick={() => setModal(prod)}
                                            className="p-1.5 rounded text-slate-500 hover:text-[hsl(193,82%,50%)] hover:bg-[hsl(193,82%,50%,0.1)] transition-all">
                                            <Pencil className="w-3.5 h-3.5" />
                                        </button>
                                        <button onClick={() => handleDelete(prod._id)}
                                            className="p-1.5 rounded text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-all">
                                            <Trash2 className="w-3.5 h-3.5" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {modal && (
                <ProductModal
                    product={modal === 'new' ? null : modal}
                    onClose={() => setModal(null)}
                    onSave={handleSave}
                />
            )}
        </div>
    );
}
