import React from 'react'
import { Button } from './ui/button'

const AboutUs = () => {
    return (
        <div>
            <section class="py-24 relative">
                <div class="w-full max-w-7xl px-4 md:px-5 lg:px-5 mx-auto">
                    <div className="text-center mb-12">
                        <h1 className="text-4xl font-semibold">About Us</h1>
                    </div>
                    <div class="w-full justify-start items-center gap-12 grid lg:grid-cols-2 grid-cols-1">
                        <div
                            class="animate-fade-right animate-once animate-duration-[800ms] animate-ease-in-out w-full justify-center items-start gap-6 grid sm:grid-cols-2 grid-cols-1 lg:order-first order-last">
                            <div class="pt-24 lg:justify-center sm:justify-end justify-start items-start gap-2.5 flex">
                                <img class=" rounded-xl object-cover" src="./images/mobile.jpeg" alt="about Us image" />
                            </div>
                            <img class="sm:ml-0 ml-auto rounded-xl object-cover" src="./images/mob2.jpeg"
                                alt="about Us image" />
                        </div>
                        <div class="animate-fade-left animate-once animate-duration-[800ms] animate-ease-in-out w-full flex-col justify-center lg:items-start items-center gap-10 inline-flex">
                            <div class="w-full flex-col justify-center items-start gap-8 flex">
                                <div class="w-full flex-col justify-start lg:items-start items-center gap-3 flex">
                                    <h2
                                        class="text-4xl font-bold font-manrope leading-normal lg:text-start text-center">
                                        Empowering Each Other to Succeed</h2>
                                    <p class="text-[hsl(var(--muted-foreground))] text-base font-normal leading-relaxed lg:text-start text-center">
                                        Every project we've undertaken has been a collaborative effort, where every person
                                        involved has left their mark. Together, we've not only constructed buildings but also
                                        built enduring connections that define our success story.</p>
                                </div>
                                <div class="w-full lg:justify-start justify-center items-center sm:gap-10 gap-5 inline-flex">
                                    <div class="flex-col justify-start items-start inline-flex">
                                        <h3 class="text-pink-500 text-4xl font-bold font-manrope leading-normal">33+</h3>
                                        <h6 class="text-gray-500 text-base font-normal leading-relaxed">Years of Experience</h6>
                                    </div>
                                    <div class="flex-col justify-start items-start inline-flex">
                                        <h4 class="text-pink-500 text-4xl font-bold font-manrope leading-normal">125+</h4>
                                        <h6 class="text-gray-500 text-base font-normal leading-relaxed">Successful Projects</h6>
                                    </div>
                                    <div class="flex-col justify-start items-start inline-flex">
                                        <h4 class="text-pink-500 text-4xl font-bold font-manrope leading-normal">52+</h4>
                                        <h6 class="text-gray-500 text-base font-normal leading-relaxed">Happy Clients</h6>
                                    </div>
                                </div>
                            </div>
                            <Button
                                size="lg"
                                variant="secondary"
                                onClick={() => toast.success('Talk to sales request sent!')}
                            >
                                Read More
                            </Button>
                        </div>
                    </div>
                </div>
            </section>


        </div>
    )
}

export default AboutUs