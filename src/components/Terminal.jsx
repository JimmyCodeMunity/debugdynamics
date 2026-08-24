import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { Terminal as TerminalIcon, Circle } from 'lucide-react'

const lines = [
    { delay: 0, text: '$ debug-dynamics init --project="your-business"', color: 'text-[hsl(193,82%,60%)]' },
    { delay: 800, text: '✔ Analyzing business requirements...', color: 'text-emerald-400' },
    { delay: 1600, text: '✔ Designing scalable architecture...', color: 'text-emerald-400' },
    { delay: 2400, text: '✔ Building custom software solution...', color: 'text-emerald-400' },
    { delay: 3200, text: '$ integrating M-Pesa payment gateway', color: 'text-[hsl(193,82%,60%)]' },
    { delay: 4000, text: '✔ Payment gateway connected (C2B + B2C)', color: 'text-emerald-400' },
    { delay: 4800, text: '$ deploy --env=production --region=ke-nairobi', color: 'text-[hsl(193,82%,60%)]' },
    { delay: 5600, text: '✔ Deploying to cloud infrastructure...', color: 'text-emerald-400' },
    { delay: 6400, text: '✔ SSL certificate issued', color: 'text-emerald-400' },
    // { delay: 7200, text: '✔ Auto-scaling configured (0 → ∞)', color: 'text-emerald-400' },
    // { delay: 8000, text: '$ ai-automation --enable --mode=full', color: 'text-[hsl(193,82%,60%)]' },
    // { delay: 8800, text: '✔ AI workflow automation active', color: 'text-emerald-400' },
    // { delay: 9600, text: '✔ Real-time analytics dashboard live', color: 'text-emerald-400' },
    // { delay: 10400, text: '🚀 Your business is now running on Debug Dynamics!', color: 'text-amber-400 font-bold' },
]

function TypingLine({ text, color, startDelay, onDone }) {
    const [displayed, setDisplayed] = useState('')
    const [started, setStarted] = useState(false)

    useEffect(() => {
        const t = setTimeout(() => setStarted(true), startDelay)
        return () => clearTimeout(t)
    }, [startDelay])

    useEffect(() => {
        if (!started) return
        let i = 0
        const iv = setInterval(() => {
            i++
            setDisplayed(text.slice(0, i))
            if (i >= text.length) {
                clearInterval(iv)
                onDone?.()
            }
        }, 18)
        return () => clearInterval(iv)
    }, [started, text, onDone])

    if (!started) return null
    return (
        <div className={`font-mono text-xs sm:text-sm leading-6 ${color}`}>
            {displayed}
            {displayed.length < text.length && (
                <span className="inline-block w-2 h-4 bg-current ml-0.5 animate-pulse" />
            )}
        </div>
    )
}

export default function Terminal() {
    const [visibleCount, setVisibleCount] = useState(0)
    const [running, setRunning] = useState(false)
    const bodyRef = useRef(null)

    // reset + restart loop
    useEffect(() => {
        if (!running) return
        setVisibleCount(0)
        const timer = setTimeout(() => {
            // restart after full cycle
        }, lines[lines.length - 1].delay + 2000)
        return () => clearTimeout(timer)
    }, [running])

    // auto-scroll terminal body
    useEffect(() => {
        if (bodyRef.current) {
            bodyRef.current.scrollTop = bodyRef.current.scrollHeight
        }
    }, [visibleCount])

    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            onViewportEnter={() => setRunning(true)}
            className="w-full max-w-2xl mx-auto"
        >
            {/* Window chrome */}
            <div className="rounded-2xl overflow-hidden border border-slate-700 shadow-2xl shadow-black/40">
                {/* Title bar */}
                <div className="flex items-center gap-2 px-4 py-3 bg-slate-800 border-b border-slate-700">
                    <Circle className="w-3 h-3 fill-red-500 text-red-500" />
                    <Circle className="w-3 h-3 fill-amber-400 text-amber-400" />
                    <Circle className="w-3 h-3 fill-emerald-400 text-emerald-400" />
                    <div className="flex-1 text-center">
                        <span className="text-xs text-slate-400 font-mono flex items-center justify-center gap-1.5">
                            <TerminalIcon className="w-3 h-3" />
                            debug-dynamics — bash
                        </span>
                    </div>
                </div>

                {/* Body */}
                <div
                    ref={bodyRef}
                    className="bg-slate-950 px-5 py-4 h-72 overflow-y-auto space-y-1 scrollbar-none"
                    style={{ scrollbarWidth: 'none' }}
                >
                    <div className="text-slate-500 font-mono text-xs mb-3">
                        Debug Dynamics CLI v2.4.0 — Nairobi, Kenya 🇰🇪
                    </div>
                    {running && lines.map((line, i) => (
                        <TypingLine
                            key={i}
                            text={line.text}
                            color={line.color}
                            startDelay={line.delay}
                            onDone={() => setVisibleCount(c => c + 1)}
                        />
                    ))}
                </div>
            </div>
        </motion.div>
    )
}
