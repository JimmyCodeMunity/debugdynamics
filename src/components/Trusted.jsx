import LogoLoop from './LogoLoop';
import { SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, SiJavascript, SiPhp, SiNodedotjs, SiMongodb, SiAiohttp, SiAndroid, SiSwift } from 'react-icons/si';

const techLogos = [
    { node: <SiReact color='#1bbde4' />, title: "React", href: "https://react.dev" },
    { node: <SiNextdotjs color='#1bbde4' />, title: "Next.js", href: "https://nextjs.org" },
    { node: <SiTypescript color='#1bbde4' />, title: "TypeScript", href: "https://www.typescriptlang.org" },
    { node: <SiTailwindcss color='#1bbde4' />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
    { node: <SiJavascript />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
    { node: <SiPhp />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
    { node: <SiNodedotjs color='#1bbde4' />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
    { node: <SiMongodb />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
    { node: <SiAiohttp />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
    { node: <SiAndroid />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
    { node: <SiSwift />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
];

// Alternative with image sources
const imageLogos = [
    { src: "/logos/company1.png", alt: "Company 1", href: "https://company1.com" },
    { src: "/logos/company2.png", alt: "Company 2", href: "https://company2.com" },
    { src: "/logos/company3.png", alt: "Company 3", href: "https://company3.com" },
];

export const Trusted = () => {
    return (
        <div style={{ height: '200px', position: 'relative', overflow: 'hidden' }}>
            {/* Basic horizontal loop */}
            <LogoLoop
                logos={techLogos}
                speed={100}
                direction="left"
                logoHeight={60}
                gap={60}
                hoverSpeed={0}
                scaleOnHover
                fadeIn
                // fadeOutColor=""
                ariaLabel="Technology partners"
            />

            {/* Vertical loop with deceleration on hover */}
            {/* <LogoLoop
                logos={techLogos}
                useCustomRender={false}
            /> */}
        </div>
    );
}