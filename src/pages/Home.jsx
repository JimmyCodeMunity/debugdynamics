import Hero from '@/components/Hero'
import TechStack from '@/components/TechStack'
import ServicesSection from '@/components/ServicesSection'
import WhyUs from '@/components/WhyUs'
import BentoGrid from '@/components/BentoGrid'
import WebSection from '@/components/WebSection'
import MobileSection from '@/components/MobileSection'
import Products from '@/components/Products'
import Testimonials from '@/components/Testimonials'
import CTASection from '@/components/CTASection'

export default function Home() {
    return (
        <div>
            <Hero />
            <TechStack />
            <ServicesSection />
            <BentoGrid />
            <WhyUs />
            <WebSection />
            <MobileSection />
            <Products />
            <Testimonials />
            <CTASection />
        </div>
    )
}
