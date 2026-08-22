import { Suspense } from 'react'
import { Outlet, NavLink } from 'react-router-dom'
import { Toaster } from 'sonner'
import { ThemeToggle } from '@/components/ThemeToggle'
import { PageLoader } from '@/components/ui/loader'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function RootLayout() {
    return (
        <div className="min-h-screen bg-[hsl(var(--background))] text-[hsl(var(--foreground))]">

            {/* ── Navbar ── */}
            {/* <header className="sticky top-0 z-40 border-b border-[hsl(var(--border))] bg-[hsl(var(--background)/0.8)] backdrop-blur-sm">
                <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
                    <NavLink to="/" className="text-lg font-semibold tracking-tight">
                        MyApp
                    </NavLink>

                    <div className="flex items-center gap-1">
                        <NavLink
                            to="/"
                            end
                            className={({ isActive }) =>
                                `rounded-md px-3 py-1.5 text-sm transition-colors ${isActive
                                    ? 'bg-[hsl(var(--accent)/0.15)] text-[hsl(var(--primary))] font-medium'
                                    : 'text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]'
                                }`
                            }
                        >
                            Home
                        </NavLink>
                        <NavLink
                            to="/about"
                            className={({ isActive }) =>
                                `rounded-md px-3 py-1.5 text-sm transition-colors ${isActive
                                    ? 'bg-[hsl(var(--accent)/0.15)] text-[hsl(var(--primary))] font-medium'
                                    : 'text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]'
                                }`
                            }
                        >
                            About
                        </NavLink>
                        <div className="ml-2">
                            <ThemeToggle />
                        </div>
                    </div>
                </nav>
            </header> */}
            <Navbar />

            {/* ── Page content — lazy routes get PageLoader as fallback ── */}
            <main className="mx-auto min-h-screen max-w-6xl px-4 py-8">
                <Suspense fallback={<PageLoader />}>
                    <Outlet />
                </Suspense>
            </main>

            {/* ── Toast notifications (Sonner) ── */}
            <Toaster
                position="bottom-right"
                richColors
                toastOptions={{
                    style: {
                        fontFamily: 'var(--font-sans)',
                    },
                }}
            />
            <Footer />
        </div>
    )
}
