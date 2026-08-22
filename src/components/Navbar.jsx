import { NavLink } from 'react-router-dom'
import { ThemeToggle } from '@/components/ThemeToggle'
import { cn } from '@/lib/utils'
import { Button } from './ui/button'
import { MenuIcon, X } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'

const links = [
    { to: '/', label: 'Home', end: true },
    { to: '/about', label: 'About' },
    { to: '/services', label: 'Services' },
    { to: '/contact', label: 'Contact' },
    // 🔧 Add nav links here
]



export default function Navbar() {
    const [menuOPen, setMenuOpen] = useState(false);

    const handleMenu = () => {
        setMenuOpen(!menuOPen)
    }
    return (
        <div className="mx-auto md:w-[60%] w-[90%] sticky top-8 z-40">
            <header className=" rounded-3xl  w-full border border-[hsl(var(--border))] bg-[hsl(var(--background)/0.8)] backdrop-blur supports-[backdrop-filter]:bg-[hsl(var(--background)/0.4)]">
                {/* <div className="w-full bg-[#1bbde4] h-6"></div> */}
                <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
                    {/* Brand */}
                    <NavLink
                        to="/"
                        className="text-lg font-semibold text-[hsl(var(--foreground))] hover:text-[hsl(var(--primary))] transition-colors"
                    >
                        Debug Dynamics
                    </NavLink>

                    {/* Nav links */}
                    <nav className="md:flex hidden items-center gap-1">
                        {links.map(({ to, label, end }) => (
                            <NavLink
                                key={to}
                                to={to}
                                end={end}
                                className={({ isActive }) =>
                                    cn(
                                        'rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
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
                    <div className="md:flex flex-row items-center space-x-4 hidden">
                        <ThemeToggle />
                        <Button className="h-10 rounded-2xl">Get Started</Button>

                    </div>
                    <div className="md:hidden block">
                        <button onClick={handleMenu}>
                            {
                                !menuOPen ? <MenuIcon /> : <X />
                            }
                        </button>
                    </div>
                </div>

                {
                    menuOPen && <nav className="md:hidden  flex flex-col animate animate-fade-in-down items-center gap-1">
                        {links.map(({ to, label, end }) => (
                            <NavLink
                                key={to}
                                to={to}
                                end={end}
                                className={({ isActive }) =>
                                    cn(
                                        'rounded-md px-3 py-1.5 text-sm font-medium transition-colors border border-t-0 border-r-0 border-l-0 border-b w-full',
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
                }

            </header>
        </div>
    )
}
