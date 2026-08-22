import React from 'react'
import { Button } from './ui/button'
import { Badge } from './ui/badge'

const Hero = () => {
    return (
        <section className="relative flex flex-col items-center text-center pt-20 pb-10 gap-6 overflow-hidden">
            <img src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/hero/gridPatternBg.svg" alt="hero-bg" class="absolute bottom-0 left-0 w-full pointer-events-none"></img>
            {/* Background glow */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[hsl(var(--primary)/0.12)] blur-3xl"
            />

            {/* Eyebrow badge */}
            <Badge className="gap-1.5 px-3 py-1 text-xs font-medium bg-[#1bbde4]">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-pink-500" />
                Now in public beta — try it free
            </Badge>

            {/* Headline */}
            <h1 className="animate-jump-in animate-once animate-duration-[4000ms] relative max-w-3xl text-5xl sm:text-6xl font-bold leading-tight tracking-tight text-[hsl(var(--foreground))]">
                Transforming.{' '}
                <span className="text-[#1bbde4]">Businesses.</span>Through
                <br />
                Modern <span className="text-[#1bbde4]">Technology</span>.
            </h1>

            {/* Sub-headline */}
            <p className="relative max-w-xl text-lg text-[hsl(var(--muted-foreground))] leading-relaxed">
                Debug Dynamics gives engineering teams the observability, tooling, and automation they
                need to move fast without breaking things.
            </p>

            {/* CTA buttons */}
            <div className="relative flex flex-wrap items-center justify-center gap-3 pt-2">
                <Button
                    className="bg-pink-500"
                    size="lg"
                    onClick={() => toast.success('Welcome aboard! Check your inbox.')}
                >
                    Get started free
                </Button>
                <Button size="lg" variant="outline">
                    View Services →
                </Button>
            </div>

            {/* Trust line */}
            <p className="relative text-xs text-[hsl(var(--muted-foreground))]">
                No credit card required · SOC 2 Type II certified · GDPR compliant
            </p>
        </section>
    )
}

export default Hero