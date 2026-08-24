import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'sonner';
import { Eye, EyeOff, LogIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function AdminLogin() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [form, setForm] = useState({ email: '', password: '' });
    const [show, setShow] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await login(form.email, form.password);
            navigate('/admin');
        } catch (err) {
            toast.error(err.message || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
            {/* Background glow */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_50%_-10%,hsl(193,82%,50%,0.12),transparent)]" />

            <div className="relative w-full max-w-sm">
                {/* Logo */}
                <div className="text-center mb-8">
                    <div className="w-14 h-14 rounded-2xl bg-[hsl(193,82%,50%)] flex items-center justify-center mx-auto mb-4 shadow-lg shadow-[hsl(193,82%,50%,0.3)]">
                        <span className="text-slate-950 font-black text-xl">DD</span>
                    </div>
                    <h1 className="text-2xl font-bold text-white">Admin Portal</h1>
                    <p className="text-slate-400 text-sm mt-1">Debug Dynamics Dashboard</p>
                </div>

                <form onSubmit={handleSubmit} className="bg-slate-900 border border-slate-800 rounded-2xl p-7 space-y-5 shadow-2xl">
                    <div className="space-y-1.5">
                        <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Email</label>
                        <Input
                            type="email"
                            value={form.email}
                            onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                            placeholder="admin@debugdynamics.co.ke"
                            className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 focus:border-[hsl(193,82%,50%)]"
                            required
                        />
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Password</label>
                        <div className="relative">
                            <Input
                                type={show ? 'text' : 'password'}
                                value={form.password}
                                onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
                                placeholder="••••••••"
                                className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 focus:border-[hsl(193,82%,50%)] pr-10"
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShow(s => !s)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                            >
                                {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                        </div>
                    </div>

                    <Button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-[hsl(193,82%,50%)] hover:bg-[hsl(193,82%,42%)] text-slate-950 font-bold rounded-xl gap-2"
                    >
                        {loading
                            ? <><span className="w-4 h-4 border-2 border-slate-950/30 border-t-slate-950 rounded-full animate-spin" />Signing in…</>
                            : <><LogIn className="w-4 h-4" />Sign In</>
                        }
                    </Button>
                </form>

                <p className="text-center text-xs text-slate-600 mt-6">
                    © {new Date().getFullYear()} Debug Dynamics
                </p>
            </div>
        </div>
    );
}
