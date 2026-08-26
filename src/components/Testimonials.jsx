import { motion } from 'motion/react'
import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Marquee } from '@/components/ui/marquee'

const testimonials = [
    {
        name: 'Chris Otieno',
        username: '@chriso · Nairobi Logistics',
        avatar: 'https://avatar.vercel.sh/chrisotieno',
        role: 'Operations Director',
        rating: 5,
        body: 'Debug Dynamics has changed how we operate. Their systems simplified our HR processes, making it much easier to manage staff and resources across all our branches.',
    },
    {
        name: 'Sarah Mutyota',
        username: '@sarahm · Savannah Hotels',
        avatar: 'https://avatar.vercel.sh/sarahmutyota',
        role: 'IT Manager',
        rating: 5,
        body: "The cloud infrastructure provided by Debug Dynamics boosted our operational efficiency immensely. We couldn't be happier with the uptime and support we receive.",
    },
    {
        name: 'Jessica Eve',
        username: '@jessicae · FinBridge SACCO',
        avatar: 'https://avatar.vercel.sh/jessicaeve',
        role: 'CEO',
        rating: 5,
        body: "With AI automation, we've saved a considerable amount of time and resources, allowing us to focus on growth. MFI Pro transformed how we manage our loan portfolio.",
    },
    {
        name: 'James Kamau',
        username: '@jkamau · Kamau & Sons Group',
        avatar: 'https://avatar.vercel.sh/jameskamau',
        role: 'Managing Director',
        rating: 5,
        body: 'The DD POS system has revolutionized our restaurant operations. Orders are processed faster, our kitchen is more efficient, and our customers are happier.',
    },
    {
        name: 'Amina Odhiambo',
        username: '@aminao · East Africa Tours',
        avatar: 'https://avatar.vercel.sh/aminaodhiambo',
        role: 'HR Director',
        rating: 5,
        body: 'Staff360 handles our complex payroll across multiple countries effortlessly. The statutory compliance features alone save us hours every month.',
    },
    {
        name: 'Peter Njoroge',
        username: '@pnjoroge · Umoja SACCO',
        avatar: 'https://avatar.vercel.sh/peternjoroge',
        role: 'Finance Manager',
        rating: 5,
        body: "The M-Pesa integration in MFI Pro is seamless. Collections and disbursements that used to take days now happen in minutes. It's been a game-changer.",
    },
    {
        name: 'Grace Wanjiku',
        username: '@gracew · Serene Apartments',
        avatar: 'https://avatar.vercel.sh/gracewanjiku',
        role: 'General Manager',
        rating: 5,
        body: 'Their custom web platform took our property management to the next level. Bookings, payments, and tenant communication all in one place. Exceptional work.',
    },
    {
        name: 'David Oduya',
        username: '@davidod · Lakeside Tours',
        avatar: 'https://avatar.vercel.sh/davidoduya',
        role: 'CEO',
        rating: 5,
        body: "Debug Dynamics built our booking platform from scratch in record time. The mobile experience is seamless and our customers love it. Sales have gone up 40%.",
    },
]

const firstRow = testimonials.slice(0, Math.ceil(testimonials.length / 2))
const secondRow = testimonials.slice(Math.ceil(testimonials.length / 2))

function ReviewCard({ avatar, name, username, role, rating, body }) {
    return (
        <figure
            className={cn(
                'relative h-full w-72 mx-3 cursor-pointer overflow-hidden rounded-2xl border p-5 flex flex-col gap-3',
                'border-[hsl(var(--border))] bg-[hsl(var(--card))]',
                'hover:bg-[hsl(var(--muted)/0.5)] hover:border-[hsl(193,82%,50%,0.35)]',
                'hover:shadow-lg hover:shadow-[hsl(193,82%,50%,0.08)]',
                'transition-all duration-300'
            )}
        >
            {/* Stars */}
            <div className="flex gap-0.5">
                {Array.from({ length: rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                ))}
            </div>

            {/* Body */}
            <blockquote className="text-sm text-[hsl(var(--muted-foreground))] leading-relaxed flex-1">
                "{body}"
            </blockquote>

            {/* Author */}
            <div className="flex items-center gap-3 pt-2 border-t border-[hsl(var(--border))]">
                {/* <img
                    src={avatar}
                    alt={name}
                    width={36}
                    height={36}
                    className="rounded-full border border-[hsl(var(--border))]"
                /> */}
                <div className="min-w-0">
                    <figcaption className="text-sm font-semibold truncate">{name}</figcaption>
                    <p className="text-xs text-[hsl(193,82%,50%)] truncate">{role}</p>
                    <p className="text-[10px] text-[hsl(var(--muted-foreground))] truncate">{username}</p>
                </div>
            </div>

            {/* Bottom accent line on hover */}
            <div className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full bg-gradient-to-r from-[hsl(193,82%,50%)] to-transparent transition-all duration-500" />
        </figure>
    )
}

export default function Testimonials() {
    return (
        <section className="py-24 overflow-hidden bg-[hsl(var(--muted)/0.25)]">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-center mb-14 space-y-4 px-4"
            >
                <span className="inline-block text-[hsl(193,82%,50%)] text-sm font-semibold uppercase tracking-widest">
                    Client Testimonials
                </span>
                <h2 className="text-4xl sm:text-5xl font-bold">What Our Clients Say</h2>
                <p className="text-[hsl(var(--muted-foreground))] max-w-xl mx-auto text-lg">
                    Hear from businesses that have transformed their operations with our solutions.
                </p>
            </motion.div>

            {/* Marquee rows */}
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative flex flex-col items-center gap-4"
            >
                {/* Row 1 — left */}
                <Marquee pauseOnHover className="[--duration:35s] [--gap:1rem]" repeat={3}>
                    {firstRow.map((r) => (
                        <ReviewCard key={r.username} {...r} />
                    ))}
                </Marquee>

                {/* Row 2 — right (reversed) */}
                <Marquee reverse pauseOnHover className="[--duration:35s] [--gap:1rem]" repeat={3}>
                    {secondRow.map((r) => (
                        <ReviewCard key={r.username} {...r} />
                    ))}
                </Marquee>

                {/* Fade masks */}
                <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[hsl(var(--muted)/0.25)] to-transparent" />
                <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[hsl(var(--muted)/0.25)] to-transparent" />
            </motion.div>
        </section>
    )
}
