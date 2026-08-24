import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { CheckCircle2, ArrowRight } from 'lucide-react'
import { Button } from './ui/button'
import { useFetch } from '@/hooks/useFetch'
import { publicApi } from '@/lib/api'
import { FALLBACK_PRODUCTS } from '@/lib/fallbackData'

function SkeletonProduct({ reverse }) {
    return (
        <div className={`grid lg:grid-cols-2 gap-12 items-center ${reverse ? 'lg:grid-flow-dense' : ''}`}>
            <div className={`h-72 rounded-2xl bg-[hsl(var(--muted))] animate-pulse ${reverse ? 'lg:col-start-2' : ''}`} />
            <div className={`space-y-4 ${reverse ? 'lg:col-start-1' : ''}`}>
                <div className="h-7 w-1/3 bg-[hsl(var(--muted))] rounded animate-pulse" />
                <div className="h-4 w-full bg-[hsl(var(--muted))] rounded animate-pulse" />
                <div className="h-4 w-5/6 bg-[hsl(var(--muted))] rounded animate-pulse" />
                <div className="space-y-2 pt-2">
                    {[1, 2, 3, 4].map(i => <div key={i} className="h-4 bg-[hsl(var(--muted))] rounded animate-pulse" />)}
                </div>
            </div>
        </div>
    )
}

export default function ProductsSection() {
    const { data: products, loading } = useFetch(publicApi.getProducts, FALLBACK_PRODUCTS)

    return (
        <section className="py-24 px-4">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16 space-y-4"
                >
                    <span className="inline-block text-[hsl(193,82%,50%)] text-sm font-semibold uppercase tracking-widest">
                        Our Products
                    </span>
                    <h2 className="text-4xl sm:text-5xl font-bold">Showcasing Our Solutions</h2>
                    <p className="text-[hsl(var(--muted-foreground))] max-w-2xl mx-auto text-lg">
                        Purpose-built SaaS platforms designed for real business challenges across Africa.
                    </p>
                </motion.div>

                <div className="space-y-20">
                    {loading
                        ? [0, 1, 2].map(i => <SkeletonProduct key={i} reverse={i % 2 === 1} />)
                        : (products || []).map((product, i) => (
                            <motion.div
                                key={product._id || product.slug}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.7 }}
                                className={`grid lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? 'lg:grid-flow-dense' : ''}`}
                            >
                                {/* Image */}
                                <div className={`relative ${i % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                                    <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                        <div
                                            className="absolute inset-0"
                                            style={{ background: `linear-gradient(135deg, ${product.color || '#1bbde4'}30, transparent 60%)` }}
                                        />
                                        <div
                                            className="absolute top-5 left-5 px-4 py-2 rounded-full text-sm font-bold text-white shadow-lg"
                                            style={{ backgroundColor: product.color || '#1bbde4' }}
                                        >
                                            {product.badge}
                                        </div>
                                    </div>
                                    <div
                                        className="absolute -inset-4 rounded-3xl blur-3xl opacity-20 -z-10"
                                        style={{ backgroundColor: product.color || '#1bbde4' }}
                                    />
                                </div>

                                {/* Content */}
                                <div className={`space-y-6 ${i % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                                    <div>
                                        <h3 className="text-3xl font-bold mb-2" style={{ color: product.color || '#1bbde4' }}>
                                            {product.name}
                                        </h3>
                                        <p className="text-lg font-medium text-[hsl(var(--foreground))]">{product.tagline}</p>
                                    </div>
                                    <p className="text-[hsl(var(--muted-foreground))] leading-relaxed">{product.description}</p>

                                    <ul className="space-y-3">
                                        {(product.features || []).slice(0, 5).map(f => (
                                            <li key={f} className="flex items-start gap-3 text-sm">
                                                <CheckCircle2
                                                    className="w-4 h-4 mt-0.5 flex-shrink-0"
                                                    style={{ color: product.color || '#1bbde4' }}
                                                />
                                                <span className="text-[hsl(var(--muted-foreground))]">{f}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <Link to="/contact">
                                        <Button
                                            className="rounded-xl gap-2 font-semibold mt-2"
                                            style={{ backgroundColor: product.color || '#1bbde4', color: '#0f172a' }}
                                        >
                                            Request a Demo <ArrowRight className="w-4 h-4" />
                                        </Button>
                                    </Link>
                                </div>
                            </motion.div>
                        ))
                    }
                </div>
            </div>
        </section>
    )
}
