import { useEffect, useState } from 'react';
import { contactsApi } from '@/lib/api';
import { toast } from 'sonner';
import { Trash2, Mail, Phone, Building2, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

const STATUS_OPTIONS = ['new', 'read', 'replied', 'archived'];
const STATUS_COLORS = {
    new: 'text-[hsl(193,82%,60%)] bg-[hsl(193,82%,50%,0.1)] border-[hsl(193,82%,50%,0.3)]',
    read: 'text-slate-300 bg-slate-800 border-slate-700',
    replied: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
    archived: 'text-slate-500 bg-slate-900 border-slate-800',
};

export default function Contacts() {
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('');
    const [selected, setSelected] = useState(null);

    const load = async () => {
        try {
            const qs = filter ? `?status=${filter}` : '';
            const { data } = await contactsApi.list(qs);
            setContacts(data);
        } catch { toast.error('Failed to load contacts'); }
        finally { setLoading(false); }
    };

    useEffect(() => { load(); }, [filter]);

    const updateStatus = async (id, status) => {
        try {
            const { data } = await contactsApi.updateStatus(id, status);
            setContacts(cs => cs.map(c => c._id === id ? data : c));
            if (selected?._id === id) setSelected(data);
            toast.success('Status updated');
        } catch { toast.error('Failed to update'); }
    };

    const remove = async (id) => {
        if (!confirm('Delete this contact?')) return;
        try {
            await contactsApi.remove(id);
            setContacts(cs => cs.filter(c => c._id !== id));
            if (selected?._id === id) setSelected(null);
            toast.success('Contact deleted');
        } catch { toast.error('Failed to delete'); }
    };

    return (
        <div className="space-y-5 ">
            <div className="flex items-center justify-between flex-wrap gap-3">
                <div>
                    <h1 className="text-2xl font-bold text-white">Contacts</h1>
                    <p className="text-slate-400 text-sm">{contacts.length} submissions</p>
                </div>
                {/* Filter tabs */}
                <div className="flex gap-2 flex-wrap">
                    {['', ...STATUS_OPTIONS].map(s => (
                        <button
                            key={s}
                            onClick={() => setFilter(s)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${filter === s
                                ? 'bg-[hsl(193,82%,50%)] text-slate-950'
                                : 'bg-slate-800 text-slate-400 hover:text-white'}`}
                        >
                            {s || 'All'}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid md:grid-cols-5 gap-4">
                {/* List */}
                <div className="md:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
                    {loading ? (
                        <div className="p-4 space-y-3">
                            {[...Array(5)].map((_, i) => <div key={i} className="h-16 bg-slate-800 rounded-xl animate-pulse" />)}
                        </div>
                    ) : contacts.length === 0 ? (
                        <div className="p-8 text-center text-slate-500">No contacts found</div>
                    ) : (
                        <div className="divide-y divide-slate-800 overflow-y-auto max-h-[70vh]">
                            {contacts.map(c => (
                                <button
                                    key={c._id}
                                    onClick={() => setSelected(c)}
                                    className={`w-full text-left px-4 py-3.5 hover:bg-slate-800 transition-colors ${selected?._id === c._id ? 'bg-slate-800' : ''}`}
                                >
                                    <div className="flex items-center justify-between gap-2">
                                        <p className="text-sm font-medium text-white truncate">{c.name}</p>
                                        <span className={`text-[10px] px-2 py-0.5 rounded-full border font-semibold flex-shrink-0 ${STATUS_COLORS[c.status]}`}>
                                            {c.status}
                                        </span>
                                    </div>
                                    <p className="text-xs text-slate-500 truncate mt-0.5">{c.email}</p>
                                    <p className="text-[10px] text-slate-600 mt-1">{new Date(c.createdAt).toLocaleDateString()}</p>
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Detail */}
                <div className="md:col-span-3 bg-slate-900 border border-slate-800 rounded-2xl p-5">
                    {!selected ? (
                        <div className="h-full flex items-center justify-center text-slate-600 text-sm">
                            Select a contact to view details
                        </div>
                    ) : (
                        <div className="space-y-5">
                            <div className="flex items-start justify-between gap-3">
                                <div>
                                    <h2 className="text-lg font-bold text-white">{selected.name}</h2>
                                    <p className="text-sm text-slate-400">{new Date(selected.createdAt).toLocaleString()}</p>
                                </div>
                                <button onClick={() => remove(selected._id)} className="p-2 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-all">
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>

                            {/* Contact info */}
                            <div className="grid sm:grid-cols-2 gap-3">
                                {[
                                    { icon: Mail, label: 'Email', value: selected.email, href: `mailto:${selected.email}` },
                                    { icon: Phone, label: 'Phone', value: selected.phone, href: `tel:${selected.phone}` },
                                    { icon: Building2, label: 'Company', value: selected.company },
                                ].filter(i => i.value).map(({ icon: Icon, label, value, href }) => (
                                    <div key={label} className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-800">
                                        <Icon className="w-4 h-4 text-[hsl(193,82%,50%)] flex-shrink-0" />
                                        <div className="min-w-0">
                                            <p className="text-[10px] text-slate-500 uppercase tracking-wider">{label}</p>
                                            {href
                                                ? <a href={href} className="text-sm text-white hover:text-[hsl(193,82%,50%)] truncate block">{value}</a>
                                                : <p className="text-sm text-white truncate">{value}</p>
                                            }
                                        </div>
                                    </div>
                                ))}
                                {selected.service && (
                                    <div className="p-3 rounded-xl bg-slate-800">
                                        <p className="text-[10px] text-slate-500 uppercase tracking-wider">Service</p>
                                        <p className="text-sm text-white">{selected.service}</p>
                                    </div>
                                )}
                                {selected.budget && (
                                    <div className="p-3 rounded-xl bg-slate-800">
                                        <p className="text-[10px] text-slate-500 uppercase tracking-wider">Budget</p>
                                        <p className="text-sm text-white">{selected.budget}</p>
                                    </div>
                                )}
                            </div>

                            {/* Message */}
                            <div className="p-4 rounded-xl bg-slate-800 border border-slate-700">
                                <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-2">Message</p>
                                <p className="text-sm text-slate-300 leading-relaxed">{selected.message}</p>
                            </div>

                            {/* Status change */}
                            <div className="flex items-center gap-3 flex-wrap">
                                <p className="text-xs text-slate-500">Change status:</p>
                                {STATUS_OPTIONS.map(s => (
                                    <button
                                        key={s}
                                        onClick={() => updateStatus(selected._id, s)}
                                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all capitalize ${selected.status === s
                                            ? STATUS_COLORS[s]
                                            : 'border-slate-700 text-slate-500 hover:text-white hover:border-slate-600'
                                            }`}
                                    >
                                        {s}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
