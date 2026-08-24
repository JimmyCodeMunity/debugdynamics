import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import { Toaster } from 'sonner'
import { PageLoader } from '@/components/ui/loader'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WhatsAppFloat from '@/components/WhatsAppFloat'
import ScrollToTop from '@/components/ScrollToTop'

export default function RootLayout() {
    return (
        <div className="min-h-screen bg-[hsl(var(--background))] text-[hsl(var(--foreground))]">
            <Navbar />

            <main className="w-full">
                <Suspense fallback={<PageLoader />}>
                    <Outlet />
                </Suspense>
            </main>

            <Footer />

            {/* Floating utilities */}
            <WhatsAppFloat />
            <ScrollToTop />

            <Toaster
                position="bottom-right"
                richColors
                toastOptions={{ style: { fontFamily: 'var(--font-sans)' } }}
            />
        </div>
    )
}
