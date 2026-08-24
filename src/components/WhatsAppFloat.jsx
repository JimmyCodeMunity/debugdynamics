import { motion } from 'motion/react'
import { FaWhatsapp } from 'react-icons/fa'

export default function WhatsAppFloat() {
    return (
        <motion.a
            href="https://wa.me/254795623633?text=Hi%20Debug%20Dynamics%2C%20I%20would%20like%20to%20know%20more%20about%20your%20services."
            target="_blank"
            rel="noopener noreferrer"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 1 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="fixed bottom-5 right-5 z-50 w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-xl"
            aria-label="Chat on WhatsApp"
            title="Chat with us on WhatsApp"
        >
            <FaWhatsapp className="text-white text-3xl" />
            {/* Ping pulse */}
            <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-50 animate-ping" />
        </motion.a>
    )
}
