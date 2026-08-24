import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { dashApi } from '@/lib/api';
import { toast } from 'sonner';
import { MessageSquare, Kanban, Wrench, Package, TrendingUp, Clock, ArrowRight } from 'lucide-react';

const CYAN = 'hsl(193,82%,50%)';

function StatCard({ label, value, sub, icon: Icon, color = CYAN, to }) {
    return (
        <Link to={to || '#'} className="block group">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 hover:border-slate-700 hover:bg-slate-800/50 transition-all">
                <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${color}18`, border: `1px solid ${color}30` }}>
                        <Icon className="w-5 h-5" style={{ color }} />
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-slate-400 transition-colors" />
                </div>
                <div className="text-2xl font-bold text-white">{value ?? '—'}</div>
                <div className="text-sm text-slate-400 mt-0.5">{label}</div>
                {sub && <div className="text-xs text-slate-600 mt-1">{sub}</div>}
            </div>
        </Link>
    );
}

function RecentItem({ item, type }) {
    const statusColors = {
        new: 'text-[hsl(193,82%,60%)] bg-[hsl(193,82%,50%,0.1)]',
        read: 'text-slate-400 bg-slate-800',
        replied: 'text-emerald-400 bg-emerald-500/10',
        archived: 'text-slate-600 bg-slate-800',
        contacted: 'text-amber-400 bg-amber-500/10',
        qualified: 'text-purple-400 bg-purple-500/10',
        won: 'text-emerald-400 bg-emerald-500/10',
        lost: 'text-red-400 bg-red-500/10',
    };

    return (
        <div className="flex items-center justify-between py-2.5 border-b border-slate-800 last:border-0">
            <div className="min-w-0">
                <p className="text-sm font-medium text-white truncate">{item.name}</p>
                <p className="text-xs text-slate-500 truncate">{item.email} {item.company ? `· ${item.company}` : ''}</p>
            </div>
            <div className="flex items-center gap-2 ml-3 flex-shrink-0">
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${statusColors[item.status] || 'text-slate-400 bg-slate-800'}`}>
                    {item.status}
                </span>
            </div>
        </div>
    );
}

export default function Dashboard() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        dashApi.stats()
            .then(r => setData(r.data))
            .catch(() => toast.error('Failed to load stats'))
            .finally(() => setLoading(false));
    }, []);

    const { stats, recentContacts = [], recentLeads = [], leadsByStatus = [] } = data || {};

    const statCards = [
        { label: 'Total Contacts', value: stats?.totalContacts, sub: `${stats?.newContacts || 0} new`, icon: MessageSquare, color: CYAN, to: '/admin/contacts' },
        { label: 'Total Leads', value: stats?.totalLeads, sub: `${stats?.newLeads || 0} new`, icon: Kanban, color: '#a78bfa', to: '/admin/leads' },
        { label: 'Won Leads', value: stats?.wonLeads, sub: 'Closed deals', icon: TrendingUp, color: '#34d399', to: '/admin/leads' },
        { label: 'This Week', value: stats?.contactsThisWeek, sub: 'New inquiries', icon: Clock, color: '#f59e0b', to: '/admin/contacts' },
        { label: 'Services', value: stats?.totalServices, sub: 'Published', icon: Wrench, color: '#fb7185', to: '/admin/services' },
        { label: 'Products', value: stats?.totalProducts, sub: 'Published', icon: Package, color: '#60a5fa', to: '/admin/products' },
    ];

    if (loading) return (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 h-32 animate-pulse" />
            ))}
        </div>
    );

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-white">Dashboard</h1>
                <p className="text-slate-400 text-sm mt-0.5">Overview of Debug Dynamics operations</p>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {statCards.map(card => <StatCard key={card.label} {...card} />)}
            </div>

            {/* Lead pipeline */}
            {leadsByStatus.length > 0 && (
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                    <h2 className="text-sm font-semibold text-white mb-4">Lead Pipeline</h2>
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                        {['new', 'contacted', 'qualified', 'proposal', 'won', 'lost'].map(status => {
                            const entry = leadsByStatus.find(l => l._id === status);
                            const colors = { new: CYAN, contacted: '#f59e0b', qualified: '#a78bfa', proposal: '#60a5fa', won: '#34d399', lost: '#fb7185' };
                            return (
                                <div key={status} className="text-center">
                                    <div className="text-xl font-bold text-white">{entry?.count || 0}</div>
                                    <div className="text-[10px] uppercase tracking-wider mt-0.5 font-medium capitalize" style={{ color: colors[status] }}>
                                        {status}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* Recent tables */}
            <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-sm font-semibold text-white">Recent Contacts</h2>
                        <Link to="/admin/contacts" className="text-xs text-[hsl(193,82%,50%)] hover:underline">View all</Link>
                    </div>
                    {recentContacts.length === 0
                        ? <p className="text-slate-500 text-sm">No contacts yet</p>
                        : recentContacts.map(c => <RecentItem key={c._id} item={c} type="contact" />)
                    }
                </div>
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-sm font-semibold text-white">Recent Leads</h2>
                        <Link to="/admin/leads" className="text-xs text-[hsl(193,82%,50%)] hover:underline">View all</Link>
                    </div>
                    {recentLeads.length === 0
                        ? <p className="text-slate-500 text-sm">No leads yet</p>
                        : recentLeads.map(l => <RecentItem key={l._id} item={l} type="lead" />)
                    }
                </div>
            </div>
        </div>
    );
}
