import { cn } from '@/lib/utils'
import { AnimatedList } from '@/components/ui/animated-list'

const notifications = [
    {
        name: 'Staff360',
        description: 'Payroll processed for 42 employees',
        icon: '💼',
        color: 'hsl(193,82%,50%)',
        borderColor: 'hsl(193,82%,50%,0.3)',
        bgColor: 'hsl(193,82%,50%,0.08)',
        time: 'just now',
    },
    {
        name: 'DD POS',
        description: 'New booking: Table 7 — 4 guests',
        icon: '🍽️',
        color: 'hsl(267,86%,75%)',
        borderColor: 'hsl(267,86%,75%,0.3)',
        bgColor: 'hsl(267,86%,75%,0.08)',
        time: '2m ago',
    },
    {
        name: 'MFI Pro',
        description: 'Loan KES 50,000 disbursed via M-Pesa',
        icon: '💰',
        color: 'hsl(158,64%,52%)',
        borderColor: 'hsl(158,64%,52%,0.3)',
        bgColor: 'hsl(158,64%,52%,0.08)',
        time: '5m ago',
    },
    {
        name: 'Cloud Monitor',
        description: 'All systems operational · 99.9% uptime',
        icon: '☁️',
        color: 'hsl(217,91%,60%)',
        borderColor: 'hsl(217,91%,60%,0.3)',
        bgColor: 'hsl(217,91%,60%,0.08)',
        time: '8m ago',
    },
    {
        name: 'AI Automation',
        description: 'Workflow completed: Invoice reconciliation',
        icon: '🤖',
        color: 'hsl(38,92%,50%)',
        borderColor: 'hsl(38,92%,50%,0.3)',
        bgColor: 'hsl(38,92%,50%,0.08)',
        time: '12m ago',
    },
    {
        name: 'M-Pesa Gateway',
        description: 'C2B payment KES 12,500 received',
        icon: '📱',
        color: 'hsl(142,71%,45%)',
        borderColor: 'hsl(142,71%,45%,0.3)',
        bgColor: 'hsl(142,71%,45%,0.08)',
        time: '15m ago',
    },
]

function NotificationItem({ name, description, icon, color, borderColor, bgColor, time }) {
    return (
        <figure
            className={cn(
                'relative mx-auto w-full cursor-pointer overflow-hidden rounded-xl p-3',
                'border bg-[hsl(var(--card))]',
                'hover:bg-[hsl(var(--muted)/0.5)] transition-colors duration-200'
            )}
            style={{ borderColor }}
        >
            <div className="flex items-center gap-3">
                {/* Icon badge */}
                <div
                    className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl text-base"
                    style={{ background: bgColor, border: `1px solid ${borderColor}` }}
                >
                    {icon}
                </div>

                {/* Text */}
                <div className="flex-1 min-w-0">
                    <figcaption className="flex items-center justify-between gap-2">
                        <span
                            className="text-xs font-semibold truncate"
                            style={{ color }}
                        >
                            {name}
                        </span>
                        <span className="text-[10px] text-[hsl(var(--muted-foreground))] flex-shrink-0">
                            {time}
                        </span>
                    </figcaption>
                    <p className="text-[11px] text-[hsl(var(--muted-foreground))] truncate mt-0.5">
                        {description}
                    </p>
                </div>

                {/* Live dot */}
                <div
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0 animate-pulse"
                    style={{ backgroundColor: color }}
                />
            </div>
        </figure>
    )
}

export default function AnimatedListDemo({ className }) {
    return (
        <div className={cn('relative flex h-full w-full flex-col overflow-hidden p-2', className)}>
            <AnimatedList delay={1400}>
                {notifications.map((item, idx) => (
                    <NotificationItem key={idx} {...item} />
                ))}
            </AnimatedList>
        </div>
    )
}
