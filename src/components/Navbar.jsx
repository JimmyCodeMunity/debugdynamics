import { NavLink, Link } from 'react-router-dom'
import { ThemeToggle } from '@/components/ThemeToggle'
import { cn } from '@/lib/utils'
import { Button } from './ui/button'
import { MenuIcon, X } from 'lucide-react'
import { useState, useEffect } from 'react'
import InquiryModal from './InquiryModal'

const links = [
    { to: '/', label: 'Home', end: true },
    { to: '/about', label: 'About' },
    { to: '/services', label: 'Services' },
    { to: '/products', label: 'Products' },
    { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const [open, setOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20)
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <div
            className={cn(
                'fixed top-0 left-0 right-0 z-50 flex justify-center transition-all duration-300',
                scrolled ? 'pt-3' : 'pt-6'
            )}
        >
            <header
                className={cn(
                    'w-[95%] md:w-[75%] rounded-2xl border transition-all duration-300',
                    scrolled
                        ? 'border-[hsl(var(--border))] bg-[hsl(var(--background)/0.95)] backdrop-blur shadow-lg'
                        : 'border-white/15 bg-white/8 backdrop-blur'
                )}
            >
                <div className="flex h-14 items-center justify-between px-5">
                    {/* Brand */}
                    <Link to="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-[hsl(193,82%,50%)] flex items-center justify-center">
                            <span className="text-slate-950 font-bold text-sm">DD</span>
                        </div>
                        <span className="text-base font-semibold  hover:text-[hsl(var(--primary))] transition-colors">
                            Debug Dynamics
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-1">
                        {links.map(({ to, label, end }) => (
                            <NavLink
                                key={to}
                                to={to}
                                end={end}
                                className={({ isActive }) =>
                                    cn(
                                        'rounded-lg px-3 py-1.5 text-sm font-medium transition-colors',
                                        isActive
                                            ? 'bg-[hsl(var(--primary)/0.12)] text-[hsl(var(--primary))]'
                                            : 'text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--muted))] hover:text-[hsl(var(--foreground))]'
                                    )
                                }
                            >
                                {label}
                            </NavLink>
                        ))}
                    </nav>

                    <div className="hidden md:flex items-center gap-2">
                        <ThemeToggle />

                        <Button
                            onClick={() => setOpen(true)}
                            className="h-9 rounded-xl bg-[hsl(193,82%,50%)] hover:bg-[hsl(193,82%,42%)] text-white font-semibold text-sm px-4">
                            Start Project
                        </Button>

                    </div>

                    {/* Mobile menu toggle */}
                    <div className="md:hidden flex items-center gap-2">
                        <ThemeToggle />
                        <button
                            onClick={() => setMenuOpen(!menuOpen)}
                            aria-label="Toggle menu"
                            className="p-2 rounded-lg hover:bg-[hsl(var(--muted))] transition-colors"
                        >
                            {menuOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Nav */}
                {menuOpen && (
                    <nav className="md:hidden border-t border-[hsl(var(--border))] px-3 pb-3 pt-2 flex flex-col gap-1">
                        {links.map(({ to, label, end }) => (
                            <NavLink
                                key={to}
                                to={to}
                                end={end}
                                onClick={() => setMenuOpen(false)}
                                className={({ isActive }) =>
                                    cn(
                                        'rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                                        isActive
                                            ? 'bg-[hsl(var(--primary)/0.12)] text-[hsl(var(--primary))]'
                                            : 'text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--muted))] hover:text-[hsl(var(--foreground))]'
                                    )
                                }
                            >
                                {label}
                            </NavLink>
                        ))}

                        <Button
                            onClick={() => setOpen(true)}
                            className="w-full mt-2 bg-[hsl(193,82%,50%)] hover:bg-[hsl(193,82%,42%)] text-slate-950 font-semibold">
                            Start Project
                        </Button>


                    </nav>
                )}
            </header>
            {open && <InquiryModal onClose={() => setOpen(false)} />}
        </div>
    )
}
