import React from 'react'
import ScrollExpand from './ScrollExpand'

const FeatureOffered = () => {
    return (
        <div>

            <ScrollExpand
                src="https://images.pexels.com/photos/38519/macbook-laptop-ipad-apple-38519.jpeg"
                alt="Product hero"
                title="Built to scale"
                scrollHint="Scroll inside the frame"
                useWindowScroll
                startWidth={80}
                startHeight={50}
                startRadius={24}
                endRadius={20}
                enabled
            >
                <h2 className="">Every pixel, everywhere</h2>
                <p className="text-[hsl(var(--secondary))]">The frame opens up as you scroll and hands the whole stage to your media.</p>
            </ScrollExpand>

            {/* <div style={{ height: '520px' }}>
                <ScrollExpand src="https://images.pexels.com/photos/38519/macbook-laptop-ipad-apple-38519.jpeg" title="Built to scale"
                    startWidth={80}
                    startHeight={58}
                    startRadius={24}
                    endRadius={0}
                    mediaZoom={1.35}
                    scrollDistance={1.2}
                    holdDistance={0.35}
                    smoothing={0.1}
                    overlayScrim={0.45}
                    enabled
                />
            </div> */}
        </div>
    )
}

export default FeatureOffered