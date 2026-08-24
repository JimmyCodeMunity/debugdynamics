import { useState } from 'react';
import { NavLink, Outlet, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { PageLoader } from '@/components/ui/loader';
import {
    LayoutDashboard, MessageSquare, Kanban,
    Settings, ChevronRight, LogOut, Menu, X,
    Package, Wrench,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const nav = [
    { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
    { to: '/admin/contacts', label: 'Contacts', icon: MessageSquare },
    { to: '/admin/leads', label: 'Leads', icon: Kanban },
    { to: '/admin/services', label: 'Services', icon: Wrench },
    { to: '/admin/products', label: 'Products', icon: Package },
];

export default function AdminLayout() {
    const { user, loading, logout } = useAuth();
    const navigate = useNavigate();
    const [collapsed, setCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    if (loading) return <PageLoader />;
    if (!user) return <Navigate to="/admin/login" replace />;

    const handleLogout = () => { logout(); navigate('/admin/login'); };

    const Sidebar = ({ mobile = false }) => (
        <aside className={cn(
            'flex flex-col h-full bg-slate-950 border-r border-slate-800 transition-all duration-300',
            mobile ? 'w-64' : collapsed ? 'w-16' : 'w-56'
        )}>
            {/* Logo */}
            <div className="flex items-center gap-3 px-4 py-4 border-b border-slate-800">
                <div className="w-8 h-8 rounded-lg bg-[hsl(193,82%,50%)] flex items-center justify-center flex-shrink-0">
                    <span className="text-slate-950 font-black text-xs">DD</span>
                </div>
                {(!collapsed || mobile) && (
                    <span className="text-white font-semibold text-sm truncate">Admin Panel</span>
                )}
            </div>

            {/* Nav */}
            <nav className="flex-1 py-4 space-y-1 px-2 overflow-y-auto">
                {nav.map(({ to, label, icon: Icon, end }) => (
                    <NavLink
                        key={to}
                        to={to}
                        end={end}
                        onClick={() => mobile && setMobileOpen(false)}
                        className={({ isActive }) => cn(
                            'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group',
                            isActive
                                ? 'bg-[hsl(193,82%,50%,0.15)] text-[hsl(193,82%,60%)]'
                                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                        )}
                    >
                        <Icon className="w-4 h-4 flex-shrink-0" />
                        {(!collapsed || mobile) && <span>{label}</span>}
                    </NavLink>
                ))}
            </nav>

            {/* User + logout */}
            <div className="border-t border-slate-800 p-3 space-y-1">
                {(!collapsed || mobile) && (
                    <div className="px-3 py-2">
                        <p className="text-xs text-white font-medium truncate">{user?.username}</p>
                        <p className="text-[10px] text-slate-500 truncate">{user?.email}</p>
                    </div>
                )}
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 w-full px-3 py-2 rounded-xl text-sm text-slate-400 hover:bg-slate-800 hover:text-red-400 transition-all"
                >
                    <LogOut className="w-4 h-4 flex-shrink-0" />
                    {(!collapsed || mobile) && <span>Logout</span>}
                </button>
            </div>
        </aside>
    );

    return (
        <div className="flex h-screen bg-slate-900 overflow-hidden">
            {/* Desktop sidebar */}
            <div className="hidden md:flex flex-col relative">
                <Sidebar />
                <button
                    onClick={() => setCollapsed(c => !c)}
                    className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-slate-700 border border-slate-600 flex items-center justify-center text-slate-400 hover:text-white z-10"
                >
                    <ChevronRight className={cn('w-3 h-3 transition-transform', collapsed && 'rotate-180')} />
                </button>
            </div>

            {/* Mobile sidebar */}
            {mobileOpen && (
                <div className="md:hidden fixed inset-0 z-50 flex">
                    <div className="flex-shrink-0"><Sidebar mobile /></div>
                    <div className="flex-1 bg-black/50" onClick={() => setMobileOpen(false)} />
                </div>
            )}

            {/* Main */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Topbar */}
                <header className="h-14 bg-slate-950 border-b border-slate-800 flex items-center justify-between px-4 flex-shrink-0">
                    <button
                        className="md:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
                        onClick={() => setMobileOpen(true)}
                    >
                        <Menu className="w-5 h-5" />
                    </button>
                    <div className="flex items-center gap-2 ml-auto">
                        <div className="w-7 h-7 rounded-full bg-[hsl(193,82%,50%,0.2)] border border-[hsl(193,82%,50%,0.4)] flex items-center justify-center">
                            <span className="text-[hsl(193,82%,60%)] text-xs font-bold">
                                {user?.username?.[0]?.toUpperCase()}
                            </span>
                        </div>
                        <span className="text-sm text-slate-300 hidden sm:block">{user?.username}</span>
                    </div>
                </header>

                {/* Page */}
                <main className="flex-1 overflow-y-auto bg-slate-900 p-4 md:p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
