import { motion } from 'motion/react'
import {
    SiReact, SiNextdotjs, SiTypescript, SiTailwindcss,
    SiNodedotjs, SiMongodb, SiPhp, SiAndroid,
    SiPostgresql, SiDocker, SiLaravel, SiPython,
    SiDjango,
    SiBootstrap,
    SiJavascript,
    SiAib,
    SiCypress,
    SiSqlite,
    SiMongoose,
    SiCursor,
    SiGit,
    SiGoogleads,
    SiWordpress,
} from 'react-icons/si'

const techs = [
    { Icon: SiReact, label: 'React', color: '#61DAFB' },
    { Icon: SiNextdotjs, label: 'Next.js' },
    { Icon: SiTypescript, label: 'TypeScript', color: '#3178C6' },
    { Icon: SiLaravel, label: 'Laravel' },
    { Icon: SiDjango, label: 'Django' },
    { Icon: SiPython, label: 'Python', color: '#3776AB' },
    { Icon: SiDocker, label: 'Docker', color: '#2496ED' },
    { Icon: SiBootstrap, label: 'Bootstrap' },
    { Icon: SiJavascript, label: 'Javascript' },
    { Icon: SiAndroid, label: 'Android', color: '#3DDC84' },
    { Icon: SiPostgresql, label: 'PostgreSQL', color: '#4169E1' },
    { Icon: SiCypress, label: 'Cypress' },
    { Icon: SiSqlite, label: 'Sqlite' },
    { Icon: SiMongodb, label: 'MongoDB', color: '#47A248' },
    { Icon: SiPhp, label: 'PHP', color: '#777BB4' },
    { Icon: SiMongoose, label: 'MongoDB' },
    { Icon: SiCursor, label: 'Cursor' },
    { Icon: SiTailwindcss, label: 'Tailwind', color: '#06B6D4' },
    { Icon: SiNodedotjs, label: 'Node.js', color: '#339933' },
    { Icon: SiGit, label: 'Git' },
    { Icon: SiGoogleads, label: 'Google Leads' },
    { Icon: SiWordpress, label: 'Wordpress' },
]

// Duplicate for seamless marquee loop
const doubled = [...techs, ...techs]

export default function TechStack() {
    return (
        <section className="py-14 border-y border-[hsl(var(--border))] overflow-hidden">
            <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-center text-xs text-[hsl(var(--muted-foreground))] uppercase tracking-widest mb-8"
            >
                Built with modern technologies
            </motion.p>

            {/* Marquee track */}
            <div className="relative">
                {/* Fade masks */}
                <div className="absolute left-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-r from-[hsl(var(--background))] to-transparent pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-l from-[hsl(var(--background))] to-transparent pointer-events-none" />

                <motion.div
                    animate={{ x: ['0%', '-50%'] }}
                    transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                    className="flex gap-8 w-max"
                >
                    {doubled.map(({ Icon, label, color }, i) => (
                        <div
                            key={i}
                            className="flex flex-col items-center gap-2 group flex-shrink-0"
                        >
                            <div className="w-14 h-14 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] flex items-center justify-center group-hover:shadow-md group-hover:scale-110 transition-all duration-200">
                                <Icon className="text-2xl" style={{ color }} />
                            </div>
                            <span className="text-[10px] text-[hsl(var(--muted-foreground))]">{label}</span>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
