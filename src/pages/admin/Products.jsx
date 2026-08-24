import { useEffect, useState } from 'react';
import { productsApi } from '@/lib/api';
import { toast } from 'sonner';
import { Plus, Pencil, Trash2, X, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const EMPTY = { name: '', tagline: '', description: '', badge: '', color: '#1bbde4', image: '', features: '', audience: '', published: true, order: 0 };

function ProductModal({ product, onClose, onSave }) {
    const [form, setForm] = useState(product
        ? { ...product, features: product.features?.join('\n') || '' }
        : EMPTY
    );
    const [loading, setLoading] = useState(false);
    const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

    const handleSave = async () => {
        if (!form.name || !form.description) { toast.error('Name and description are required'); return; }
        setLoading(true);
        try {
            const payload = { ...form, features: form.features.split('\n').map(f => f.trim()).filter(Boolean) };
            await onSave(payload);
            onClose();
        } catch (e) { toast.error(e.message); }
        finally { setLoading(false); }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 py-6" onClick={onClose}>
            <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto p-6 space-y-4" onClick={e => e.stopPropagation()}>
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-white">{product ? 'Edit Product' : 'New Product'}</h2>
                    <button onClick={onClose}><X className="w-5 h-5 text-slate-500" /></button>
                </div>

                <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                        <Input placeholder="Product Name *" value={form.name} onChange={e => set('name', e.target.value)}
                            className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500" />
                        <Input placeholder="Badge (e.g. HR & Payroll)" value={form.badge} onChange={e => set('badge', e.target.value)}
                            className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500" />
                    </div>
                    <Input placeholder="Tagline / Subtitle" value={form.tagline} onChange={e => set('tagline', e.target.value)}
                        className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500" />
                    <textarea placeholder="Full description *" value={form.description} onChange={e => set('description', e.target.value)}
                        rows={4} className="w-full bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-sm text-white placeholder:text-slate-500 resize-none" />
                    <div className="flex items-center gap-2">
                        <input type="color" value={form.color} onChange={e => set('color', e.target.value)}
                            className="w-10 h-9 rounded cursor-pointer bg-transparent border border-slate-700" />
                        <Input placeholder="Accent color hex" value={form.color} onChange={e => set('color', e.target.value)}
                            className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500" />
                    </div>
                    <Input placeholder="Image URL" value={form.image} onChange={e => set('image', e.target.value)}
                        className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500" />
                    <textarea placeholder="Features (one per line)" value={form.features} onChange={e => set('features', e.target.value)}
                        rows={5} className="w-full bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-sm text-white placeholder:text-slate-500 resize-none font-mono" />
                    <Input placeholder="Ideal for (audience)" value={form.audience} onChange={e => set('audience', e.target.value)}
                        className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500" />
                    <div className="flex items-center justify-between">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input type="checkbox" checked={form.published} onChange={e => set('published', e.target.checked)} className="rounded" />
                            <span className="text-sm text-slate-300">Published</span>
                        </label>
                        <Input type="number" placeholder="Order" value={form.order} onChange={e => set('order', Number(e.target.value))}
                            className="bg-slate-800 border-slate-700 text-white w-24" />
                    </div>
                </div>

                <div className="flex gap-3 pt-2">
                    <Button variant="outline" onClick={onClose} className="flex-1 border-slate-700 text-slate-300">Cancel</Button>
                    <Button onClick={handleSave} disabled={loading} className="flex-1 bg-[hsl(193,82%,50%)] text-slate-950 font-bold">
                        {loading ? 'Saving…' : product ? 'Save Changes' : 'Create Product'}
                    </Button>
                </div>
            </div>
        </div>
    );
}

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
        if (!confirm('Delete this product?')) return;
        await productsApi.remove(id);
        setProducts(ps => ps.filter(p => p._id !== id));
        toast.success('Product deleted');
    };

    const togglePublished = async (prod) => {
        const { data } = await productsApi.update(prod._id, { published: !prod.published });
        setProducts(ps => ps.map(p => p._id === prod._id ? data : p));
    };

    return (
        <div className="space-y-5 max-w-5xl">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white">Products</h1>
                    <p className="text-slate-400 text-sm">{products.length} products</p>
                </div>
                <Button onClick={() => setModal('new')} className="bg-[hsl(193,82%,50%)] text-slate-950 font-bold gap-2">
                    <Plus className="w-4 h-4" /> New Product
                </Button>
            </div>

            {loading ? (
                <div className="grid md:grid-cols-3 gap-4">
                    {[...Array(3)].map((_, i) => <div key={i} className="h-56 bg-slate-900 border border-slate-800 rounded-2xl animate-pulse" />)}
                </div>
            ) : products.length === 0 ? (
                <div className="text-center py-20 text-slate-500">No products yet.</div>
            ) : (
                <div className="grid md:grid-cols-3 gap-4">
                    {products.map(prod => (
                        <div key={prod._id} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-slate-700 transition-all group">
                            {/* Color band */}
                            <div className="h-1.5" style={{ backgroundColor: prod.color }} />
                            {prod.image && (
                                <div className="h-32 overflow-hidden">
                                    <img src={prod.image} alt={prod.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                </div>
                            )}
                            <div className="p-4 space-y-2">
                                <div className="flex items-start justify-between gap-2">
                                    <div>
                                        <h3 className="font-bold text-white" style={{ color: prod.color }}>{prod.name}</h3>
                                        {prod.tagline && <p className="text-xs text-slate-400">{prod.tagline}</p>}
                                    </div>
                                    {prod.badge && (
                                        <span className="text-[10px] px-2 py-0.5 rounded-full text-white font-bold flex-shrink-0" style={{ backgroundColor: prod.color }}>
                                            {prod.badge}
                                        </span>
                                    )}
                                </div>
                                <p className="text-xs text-slate-400 line-clamp-2">{prod.description}</p>
                                <div className="flex items-center justify-between pt-1">
                                    <div className="flex items-center gap-1">
                                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${prod.published ? 'text-emerald-400 bg-emerald-500/10' : 'text-slate-500 bg-slate-800'}`}>
                                            {prod.published ? 'Live' : 'Draft'}
                                        </span>
                                        <span className="text-[10px] text-slate-600">{prod.features?.length || 0} features</span>
                                    </div>
                                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button onClick={() => togglePublished(prod)} className="p-1.5 rounded text-slate-500 hover:text-amber-400 transition-colors">
                                            {prod.published ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                                        </button>
                                        <button onClick={() => setModal(prod)} className="p-1.5 rounded text-slate-500 hover:text-[hsl(193,82%,50%)] transition-colors">
                                            <Pencil className="w-3.5 h-3.5" />
                                        </button>
                                        <button onClick={() => handleDelete(prod._id)} className="p-1.5 rounded text-slate-500 hover:text-red-400 transition-colors">
                                            <Trash2 className="w-3.5 h-3.5" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {modal && <ProductModal product={modal === 'new' ? null : modal} onClose={() => setModal(null)} onSave={handleSave} />}
        </div>
    );
}
