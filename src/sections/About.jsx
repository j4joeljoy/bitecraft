import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
    const containerRef = useRef(null);
    const textContainerRef = useRef(null);
    const imageRef = useRef(null);
    const underlineRef = useRef(null);

    useEffect(() => {
        // Text Reveal
        const texts = textContainerRef.current.querySelectorAll('.about-text');

        gsap.fromTo(texts,
            { y: 40, opacity: 0 },
            {
                y: 0, opacity: 1,
                duration: 1,
                stagger: 0.2,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 70%',
                }
            }
        );

        // Animated Underline
        gsap.fromTo(underlineRef.current,
            { scaleX: 0 },
            {
                scaleX: 1,
                duration: 1.5,
                ease: 'power3.inOut',
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 65%',
                }
            }
        );

        // Parallax Image
        gsap.to(imageRef.current, {
            yPercent: 15,
            ease: 'none',
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
            }
        });

    }, []);

    return (
        <section id="about" ref={containerRef} className="py-24 md:py-40 px-6 bg-cream overflow-hidden">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 md:gap-24">

                {/* Left: Text Content */}
                <div ref={textContainerRef} className="w-full md:w-1/2 relative z-10">
                    <div className="inline-block relative mb-8">
                        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-forest about-text leading-tight">
                            Two Crafts. <br /> One Passion.
                        </h2>
                        <div
                            ref={underlineRef}
                            className="absolute -bottom-4 left-0 w-[120%] h-1 bg-gold origin-left"
                        ></div>
                    </div>

                    <p className="text-charcoal/80 text-lg md:text-xl font-light leading-relaxed mb-6 about-text">
                        We believe that extraordinary flavor shouldn't be confined to a single discipline. Bite Craft and Daily Cup were born from a singular vision: to elevate everyday dining and drinking into a unified, premium experience.
                    </p>

                    <p className="text-charcoal/80 text-lg md:text-xl font-light leading-relaxed about-text">
                        While Bite Craft obsesses over the perfect gourmet ingredients and artisanal cooking techniques, Daily Cup focuses on the precise art of brewing calming teas and rich coffees. Together, they form a complete symphony of taste.
                    </p>
                </div>

                {/* Right: Parallax Image */}
                <div className="w-full md:w-1/2 h-[50vh] md:h-[70vh] relative overflow-hidden rounded-2xl">
                    <div
                        ref={imageRef}
                        className="absolute inset-0 w-full h-[130%] -top-[15%] bg-cover bg-center"
                        style={{ backgroundImage: 'url(/assets/img-2.jpg)' }}
                    ></div>
                </div>

            </div>
        </section>
    );
}
