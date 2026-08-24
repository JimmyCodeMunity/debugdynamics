import { useEffect, useState } from 'react';
import { leadsApi } from '@/lib/api';
import { toast } from 'sonner';
import { Plus, Trash2, X, Mail, Phone, Building2, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { motion, AnimatePresence } from 'motion/react';

const COLUMNS = [
    { id: 'new', label: 'New', color: 'hsl(193,82%,50%)' },
    { id: 'contacted', label: 'Contacted', color: '#f59e0b' },
    { id: 'qualified', label: 'Qualified', color: '#a78bfa' },
    { id: 'proposal', label: 'Proposal', color: '#60a5fa' },
    { id: 'won', label: 'Won', color: '#34d399' },
    { id: 'lost', label: 'Lost', color: '#fb7185' },
];

const PRIORITY_COLORS = {
    low: 'text-slate-400',
    medium: 'text-amber-400',
    high: 'text-red-400',
};

function LeadCard({ lead, onMove, onDelete, onOpen }) {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-slate-800 border border-slate-700 rounded-xl p-3 cursor-pointer hover:border-slate-600 transition-all group"
            onClick={() => onOpen(lead)}
        >
            <div className="flex items-start justify-between gap-2 mb-2">
                <p className="text-sm font-semibold text-white leading-tight">{lead.name}</p>
                <button
                    onClick={e => { e.stopPropagation(); onDelete(lead._id); }}
                    className="opacity-0 group-hover:opacity-100 p-1 rounded text-slate-600 hover:text-red-400 transition-all flex-shrink-0"
                >
                    <Trash2 className="w-3 h-3" />
                </button>
            </div>
            {lead.company && <p className="text-xs text-slate-500 mb-1 flex items-center gap-1"><Building2 className="w-3 h-3" />{lead.company}</p>}
            {lead.service && <p className="text-xs text-slate-500 truncate mb-2">{lead.service}</p>}
            <div className="flex items-center justify-between">
                {lead.budget && <span className="text-[10px] text-slate-500 flex items-center gap-1"><DollarSign className="w-2.5 h-2.5" />{lead.budget}</span>}
                <span className={`text-[10px] font-semibold ml-auto capitalize ${PRIORITY_COLORS[lead.priority]}`}>
                    {lead.priority}
                </span>
            </div>
            <p className="text-[10px] text-slate-600 mt-1.5">{new Date(lead.createdAt).toLocaleDateString()}</p>
        </motion.div>
    );
}

function NewLeadModal({ onClose, onSave }) {
    const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', service: '', budget: '', description: '', priority: 'medium', status: 'new' });
    const [loading, setLoading] = useState(false);
    const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

    const handleSave = async () => {
        if (!form.name || !form.email) { toast.error('Name and email required'); return; }
        setLoading(true);
        try { await onSave(form); onClose(); }
        catch (e) { toast.error(e.message); }
        finally { setLoading(false); }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4" onClick={onClose}>
            <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full p-6 space-y-4" onClick={e => e.stopPropagation()}>
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-white">New Lead</h2>
                    <button onClick={onClose} className="text-slate-500 hover:text-white"><X className="w-5 h-5" /></button>
                </div>
                <div className="grid grid-cols-2 gap-3">
                    {[
                        { k: 'name', p: 'Full Name *', col: 2 },
                        { k: 'email', p: 'Email *', col: 2 },
                        { k: 'phone', p: 'Phone' },
                        { k: 'company', p: 'Company' },
                        { k: 'service', p: 'Service', col: 2 },
                        { k: 'budget', p: 'Budget' },
                    ].map(({ k, p, col }) => (
                        <div key={k} className={col === 2 ? 'col-span-2' : ''}>
                            <Input
                                placeholder={p}
                                value={form[k]}
                                onChange={e => set(k, e.target.value)}
                                className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 text-sm"
                            />
                        </div>
                    ))}
                    <div className="col-span-2 grid grid-cols-2 gap-3">
                        <select value={form.priority} onChange={e => set('priority', e.target.value)}
                            className="bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-sm text-white">
                            <option value="low">Low Priority</option>
                            <option value="medium">Medium Priority</option>
                            <option value="high">High Priority</option>
                        </select>
                        <select value={form.status} onChange={e => set('status', e.target.value)}
                            className="bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-sm text-white">
                            {COLUMNS.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
                        </select>
                    </div>
                    <textarea
                        placeholder="Notes / Description"
                        value={form.description}
                        onChange={e => set('description', e.target.value)}
                        rows={3}
                        className="col-span-2 bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-sm text-white placeholder:text-slate-500 resize-none"
                    />
                </div>
                <div className="flex gap-3 pt-1">
                    <Button variant="outline" onClick={onClose} className="flex-1 border-slate-700 text-slate-300">Cancel</Button>
                    <Button onClick={handleSave} disabled={loading} className="flex-1 bg-[hsl(193,82%,50%)] text-slate-950 font-bold">
                        {loading ? 'Saving…' : 'Create Lead'}
                    </Button>
                </div>
            </div>
        </div>
    );
}

function LeadDetailModal({ lead, onClose, onUpdate }) {
    const [status, setStatus] = useState(lead.status);
    const [notes, setNotes] = useState(lead.notes || '');
    const [saving, setSaving] = useState(false);

    const save = async () => {
        setSaving(true);
        try { await onUpdate(lead._id, { status, notes }); toast.success('Lead updated'); onClose(); }
        catch (e) { toast.error(e.message); }
        finally { setSaving(false); }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4" onClick={onClose}>
            <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-lg p-6 space-y-4" onClick={e => e.stopPropagation()}>
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-white">{lead.name}</h2>
                    <button onClick={onClose}><X className="w-5 h-5 text-slate-500" /></button>
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm">
                    {[
                        { icon: Mail, label: 'Email', value: lead.email },
                        { icon: Phone, label: 'Phone', value: lead.phone },
                        { icon: Building2, label: 'Company', value: lead.company },
                        { icon: DollarSign, label: 'Budget', value: lead.budget },
                    ].filter(i => i.value).map(({ icon: Icon, label, value }) => (
                        <div key={label} className="flex items-center gap-2 p-2.5 bg-slate-800 rounded-lg">
                            <Icon className="w-3.5 h-3.5 text-[hsl(193,82%,50%)]" />
                            <div><p className="text-[10px] text-slate-500">{label}</p><p className="text-white text-xs">{value}</p></div>
                        </div>
                    ))}
                </div>
                {lead.description && (
                    <div className="p-3 bg-slate-800 rounded-lg">
                        <p className="text-[10px] text-slate-500 mb-1">Description</p>
                        <p className="text-sm text-slate-300">{lead.description}</p>
                    </div>
                )}
                <div className="space-y-2">
                    <label className="text-xs text-slate-400 uppercase tracking-wider">Move to Stage</label>
                    <div className="flex flex-wrap gap-2">
                        {COLUMNS.map(c => (
                            <button key={c.id} onClick={() => setStatus(c.id)}
                                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${status === c.id ? 'text-slate-950 border-transparent' : 'border-slate-700 text-slate-400 hover:text-white'}`}
                                style={status === c.id ? { backgroundColor: c.color, borderColor: c.color } : {}}
                            >{c.label}</button>
                        ))}
                    </div>
                </div>
                <textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="Add notes…" rows={3}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white placeholder:text-slate-500 resize-none" />
                <Button onClick={save} disabled={saving} className="w-full bg-[hsl(193,82%,50%)] text-slate-950 font-bold">
                    {saving ? 'Saving…' : 'Save Changes'}
                </Button>
            </div>
        </div>
    );
}

export default function Leads() {
    const [kanban, setKanban] = useState({ new: [], contacted: [], qualified: [], proposal: [], won: [], lost: [] });
    const [loading, setLoading] = useState(true);
    const [showNew, setShowNew] = useState(false);
    const [detailLead, setDetailLead] = useState(null);

    const load = async () => {
        try {
            const { kanban: k } = await leadsApi.list();
            setKanban(k);
        } catch { toast.error('Failed to load leads'); }
        finally { setLoading(false); }
    };

    useEffect(() => { load(); }, []);

    const handleCreate = async (body) => {
        const { data } = await leadsApi.create(body);
        setKanban(k => ({ ...k, [data.status]: [data, ...(k[data.status] || [])] }));
        toast.success('Lead created');
    };

    const handleUpdate = async (id, body) => {
        const { data } = await leadsApi.update(id, body);
        setKanban(k => {
            const next = { ...k };
            COLUMNS.forEach(c => { next[c.id] = (next[c.id] || []).filter(l => l._id !== id); });
            next[data.status] = [data, ...(next[data.status] || [])];
            return next;
        });
    };

    const handleDelete = async (id) => {
        if (!confirm('Delete this lead?')) return;
        await leadsApi.remove(id);
        setKanban(k => {
            const next = { ...k };
            COLUMNS.forEach(c => { next[c.id] = (next[c.id] || []).filter(l => l._id !== id); });
            return next;
        });
        toast.success('Lead deleted');
    };

    const totalLeads = COLUMNS.reduce((s, c) => s + (kanban[c.id]?.length || 0), 0);

    return (
        <div className="space-y-5">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white">Leads Kanban</h1>
                    <p className="text-slate-400 text-sm">{totalLeads} total leads</p>
                </div>
                <Button onClick={() => setShowNew(true)} className="bg-[hsl(193,82%,50%)] text-slate-950 font-bold gap-2">
                    <Plus className="w-4 h-4" /> New Lead
                </Button>
            </div>

            {loading ? (
                <div className="flex gap-4">
                    {[...Array(6)].map((_, i) => <div key={i} className="flex-1 h-64 bg-slate-900 border border-slate-800 rounded-2xl animate-pulse" />)}
                </div>
            ) : (
                <div className="flex gap-3 overflow-x-auto pb-4" style={{ minHeight: '70vh' }}>
                    {COLUMNS.map(col => (
                        <div key={col.id} className="flex-shrink-0 w-60 flex flex-col bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
                            {/* Column header */}
                            <div className="px-3 py-3 border-b border-slate-800 flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: col.color }} />
                                    <span className="text-xs font-semibold text-white">{col.label}</span>
                                </div>
                                <span className="text-[10px] text-slate-500 bg-slate-800 px-1.5 py-0.5 rounded-full">
                                    {kanban[col.id]?.length || 0}
                                </span>
                            </div>
                            {/* Cards */}
                            <div className="flex-1 p-2 space-y-2 overflow-y-auto">
                                <AnimatePresence>
                                    {(kanban[col.id] || []).map(lead => (
                                        <LeadCard
                                            key={lead._id}
                                            lead={lead}
                                            onMove={handleUpdate}
                                            onDelete={handleDelete}
                                            onOpen={setDetailLead}
                                        />
                                    ))}
                                </AnimatePresence>
                                {(kanban[col.id] || []).length === 0 && (
                                    <div className="h-20 border-2 border-dashed border-slate-800 rounded-xl flex items-center justify-center">
                                        <p className="text-[10px] text-slate-700">No leads</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {showNew && <NewLeadModal onClose={() => setShowNew(false)} onSave={handleCreate} />}
            {detailLead && (
                <LeadDetailModal
                    lead={detailLead}
                    onClose={() => setDetailLead(null)}
                    onUpdate={async (id, body) => { await handleUpdate(id, body); setDetailLead(null); }}
                />
            )}
        </div>
    );
}
