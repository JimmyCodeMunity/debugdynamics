import { lazy } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import RootLayout from '@/layouts/RootLayout'
import AdminLayout from '@/layouts/AdminLayout'
import NotFound from '@/pages/NotFound'

// Public pages
const Home = lazy(() => import('@/pages/Home'))
const About = lazy(() => import('@/pages/About'))
const Services = lazy(() => import('@/pages/Services'))
const Products = lazy(() => import('@/pages/Products'))
const Contact = lazy(() => import('@/pages/Contact'))

// Admin pages (no lazy — they're behind auth anyway)
import AdminLogin from '@/pages/admin/Login'
import AdminDashboard from '@/pages/admin/Dashboard'
import AdminContacts from '@/pages/admin/Contacts'
import AdminLeads from '@/pages/admin/Leads'
import AdminServices from '@/pages/admin/Services'
import AdminProducts from '@/pages/admin/Products'

export const router = createBrowserRouter([
    // ── Public ──────────────────────────────────────────────────────────────
    {
        path: '/',
        element: <RootLayout />,
        children: [
            { index: true, element: <Home /> },
            { path: 'about', element: <About /> },
            { path: 'services', element: <Services /> },
            { path: 'products', element: <Products /> },
            { path: 'contact', element: <Contact /> },
        ],
    },

    // ── Admin login (no layout) ──────────────────────────────────────────────
    { path: '/admin/login', element: <AdminLogin /> },

    // ── Admin (protected layout) ─────────────────────────────────────────────
    {
        path: '/admin',
        element: <AdminLayout />,
        children: [
            { index: true, element: <AdminDashboard /> },
            { path: 'contacts', element: <AdminContacts /> },
            { path: 'leads', element: <AdminLeads /> },
            { path: 'services', element: <AdminServices /> },
            { path: 'products', element: <AdminProducts /> },
        ],
    },

    { path: '*', element: <NotFound /> },
])
