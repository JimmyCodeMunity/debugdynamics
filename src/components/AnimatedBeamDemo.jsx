import { useRef } from 'react'
import { AnimatedBeam } from '@/components/ui/animated-beam'
import { cn } from '@/lib/utils'
import {
    Code2, Cloud, BrainCircuit, Smartphone,
    Database, Globe, Building2,
} from 'lucide-react'

function Node({ ref: _ref, forwardRef, className, children }) {
    return (
        <div
            ref={forwardRef}
            className={cn(
                'z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-[#161B22] shadow-lg',
                className
            )}
        >
            {children}
        </div>
    )
}

export default function AnimatedBeamDemo({ className }) {
    const containerRef = useRef(null)
    const centerRef = useRef(null)
    const ref1 = useRef(null)
    const ref2 = useRef(null)
    const ref3 = useRef(null)
    const ref4 = useRef(null)
    const ref5 = useRef(null)
    const ref6 = useRef(null)

    const inputs = [ref1, ref2, ref3]
    const outputs = [ref4, ref5, ref6]

    const icons = [Code2, Cloud, Smartphone, BrainCircuit, Database, Globe]
    const colors = ['#1bbde4', '#a78bfa', '#34d399', '#f59e0b', '#fb7185', '#60a5fa']
    const labels = ['Dev', 'Cloud', 'Mobile', 'AI', 'Data', 'Web']

    return (
        <div
            ref={containerRef}
            className={cn('relative flex h-full w-full items-center justify-center', className)}
        >
            {/* Left column — inputs */}
            <div className="flex flex-col justify-center gap-4 mr-10">
                {inputs.map((ref, i) => {
                    const Icon = icons[i]
                    return (
                        <Node key={i} forwardRef={ref}>
                            <Icon className="w-5 h-5" style={{ color: colors[i] }} />
                        </Node>
                    )
                })}
            </div>

            {/* Center — DD hub */}
            <div
                ref={centerRef}
                className="z-10 flex h-16 w-16 flex-col items-center justify-center rounded-2xl border border-[hsl(193,82%,50%,0.4)] bg-[#0D1117] shadow-[0_0_30px_hsl(193,82%,50%,0.25)]"
            >
                <span className="text-[hsl(193,82%,50%)] font-black text-sm">DD</span>
            </div>

            {/* Right column — outputs */}
            <div className="flex flex-col justify-center gap-4 ml-10">
                {outputs.map((ref, i) => {
                    const Icon = icons[i + 3]
                    return (
                        <Node key={i} forwardRef={ref}>
                            <Icon className="w-5 h-5" style={{ color: colors[i + 3] }} />
                        </Node>
                    )
                })}
            </div>

            {/* Beams — inputs → center */}
            {inputs.map((ref, i) => (
                <AnimatedBeam
                    key={`in-${i}`}
                    containerRef={containerRef}
                    fromRef={ref}
                    toRef={centerRef}
                    duration={3 + i * 0.6}
                    delay={i * 0.4}
                    gradientStartColor={colors[i]}
                    gradientStopColor="#1bbde4"
                    pathColor="#21262D"
                    curvature={i === 0 ? 40 : i === 2 ? -40 : 0}
                />
            ))}

            {/* Beams — center → outputs */}
            {outputs.map((ref, i) => (
                <AnimatedBeam
                    key={`out-${i}`}
                    containerRef={containerRef}
                    fromRef={centerRef}
                    toRef={ref}
                    reverse
                    duration={3 + i * 0.6}
                    delay={i * 0.4 + 0.2}
                    gradientStartColor="#1bbde4"
                    gradientStopColor={colors[i + 3]}
                    pathColor="#21262D"
                    curvature={i === 0 ? -40 : i === 2 ? 40 : 0}
                />
            ))}
        </div>
    )
}
