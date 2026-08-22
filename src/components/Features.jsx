import React from 'react'
import MagicBento from './MagicBento'
import Magic from './Magic'

const Features = () => {
    return (
        <div className="w-full flex flex-row items-center justify-center">

            {/* <MagicBento className="w-full"
                textAutoHide={true}
                enableStars
                enableSpotlight
                enableBorderGlow={true}
                enableTilt={false}
                enableMagnetism={false}
                clickEffect
                spotlightRadius={400}
                particleCount={12}
                glowColor="132, 0, 255"
                disableAnimations={false}
            /> */}
            <Magic />
        </div>
    )
}

export default Features