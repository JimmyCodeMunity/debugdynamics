import React from 'react'
import MagicRings from './MagicRings'
import { Button } from './ui/button'

const Magic = () => {
    return (
        <div>

            <div className="w-full flex flex-col items-center justify-center" style={{ width: '1200px', height: '400px', position: 'relative' }}>

                <MagicRings
                    color="#52A9BF"
                    colorTwo="#1bbde4"
                    ringCount={6}
                    speed={1}
                    attenuation={10}
                    lineThickness={2}
                    baseRadius={0.35}
                    radiusStep={0.1}
                    scaleRate={0.1}
                    opacity={1}
                    blur={0}
                    noiseAmount={0.1}
                    rotation={0}
                    ringGap={1.5}
                    fadeIn={0.7}
                    fadeOut={0.5}
                    followMouse={false}
                    mouseInfluence={0.2}
                    hoverScale={1.2}
                    parallax={0.05}
                    clickBurst={false}
                />
                <div className="absolute">
                    <Button
                    >Get Started Now</Button>
                </div>
            </div>
        </div>
    )
}

export default Magic