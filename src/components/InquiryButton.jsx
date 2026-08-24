import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles } from 'lucide-react';
import InquiryModal from './InquiryModal';

export default function InquiryButton() {
    const [open, setOpen] = useState(false);

    return (
        <>
            <motion.button
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 1.5 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setOpen(true)}
                className="fixed bottom-24 left-5 z-50 flex items-center gap-2 px-4 py-2.5 rounded-full bg-pink-500 text-[hsl(var(--background))] text-sm font-semibold shadow-lg hover:shadow-xl transition-shadow"
                aria-label="Start a project inquiry"
            >
                <Sparkles className="w-4 h-4" />
                <span className="hidden sm:inline">Start a Project</span>
            </motion.button>

            <AnimatePresence>
                {open && <InquiryModal onClose={() => setOpen(false)} />}
            </AnimatePresence>
        </>
    );
}
