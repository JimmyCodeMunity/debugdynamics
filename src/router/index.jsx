import { lazy } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import RootLayout from '@/layouts/RootLayout'
import NotFound from '@/pages/NotFound'

// Lazy load every page — the Suspense in RootLayout shows PageLoader automatically
const Home = lazy(() => import('@/pages/Home'))
const About = lazy(() => import('@/pages/About'))

export const router = createBrowserRouter([
    {
        path: '/',
        element: <RootLayout />,
        children: [
            { index: true, element: <Home /> },
            { path: 'about', element: <About /> },
            // 🔧 Add more routes here
        ],
    },
    { path: '*', element: <NotFound /> },
])
