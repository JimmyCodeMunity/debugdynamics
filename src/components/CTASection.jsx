import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { ArrowRight, Phone } from 'lucide-react'
import { Button } from './ui/button'

export default function CTASection() {
    return (
        <section className="py-24 px-4">
            <div className="max-w-5xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="relative rounded-3xl overflow-hidden"
                >
                    {/* Background */}
                    <div className="absolute inset-0">
                        <img
                            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80"
                            alt="Team collaboration"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/92 via-[hsl(193,82%,12%)/88] to-slate-950/90" />
                        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,hsl(193,82%,50%,0.2),transparent_60%)]" />
                    </div>

                    <div className="relative z-10 px-8 py-16 sm:px-16 sm:py-20 text-center space-y-8">
                        <div className="space-y-4">
                            <span className="inline-block text-[hsl(193,82%,60%)] text-sm font-semibold uppercase tracking-widest">
                                Get In Touch
                            </span>
                            <h2 className="text-4xl sm:text-5xl font-bold text-white leading-tight">
                                Ready to Transform Your
                                <br />
                                <span className="text-[hsl(193,82%,50%)]">Business?</span>
                            </h2>
                            <p className="text-slate-300 max-w-xl mx-auto text-lg">
                                Let's build something powerful together. Contact us today and let our team
                                design the perfect solution for your business needs.
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center justify-center gap-4">
                            <Link to="/contact">
                                <Button size="lg" className="bg-[hsl(193,82%,50%)] hover:bg-[hsl(193,82%,42%)] text-slate-950 font-semibold h-12 px-8 rounded-xl gap-2">
                                    Start a Project
                                    <ArrowRight className="w-4 h-4" />
                                </Button>
                            </Link>
                            <a href="tel:+254795623633">
                                <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 h-12 px-8 rounded-xl gap-2">
                                    <Phone className="w-4 h-4" />
                                    +254 795 623 633
                                </Button>
                            </a>
                        </div>

                        <div className="flex flex-wrap justify-center gap-8 text-sm text-slate-400 pt-2">
                            {[
                                'Gateway Mall, Mombasa Road, Nairobi',
                                'ddsinfo@debugdynamics.co.ke',
                                '+254 795 623 633',
                            ].map(info => (
                                <span key={info} className="text-slate-300">{info}</span>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
