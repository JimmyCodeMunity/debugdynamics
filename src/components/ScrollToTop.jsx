import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { ChevronUp } from 'lucide-react'

export default function ScrollToTop() {
    const [visible, setVisible] = useState(false)

    useEffect(() => {
        const handleScroll = () => setVisible(window.scrollY > 400)
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <AnimatePresence>
            {visible && (
                <motion.button
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="fixed bottom-24 right-5 z-50 w-11 h-11 rounded-full bg-[hsl(193,82%,50%)] hover:bg-[hsl(193,82%,42%)] text-slate-950 flex items-center justify-center shadow-lg transition-colors"
                    aria-label="Scroll to top"
                    title="Back to top"
                >
                    <ChevronUp className="w-5 h-5 font-bold" strokeWidth={2.5} />
                </motion.button>
            )}
        </AnimatePresence>
    )
}
