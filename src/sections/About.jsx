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
        const texts = textContainerRef.current.querySelectorAll('.about-text');

        gsap.fromTo(texts,
            { y: 40, opacity: 0 },
            {
                y: 0, opacity: 1,
                duration: 1,
                stagger: 0.2,
                ease: 'power3.out',
                scrollTrigger: { trigger: containerRef.current, start: 'top 70%' }
            }
        );

        gsap.fromTo(underlineRef.current,
            { scaleX: 0 },
            {
                scaleX: 1,
                duration: 1.5,
                ease: 'power3.inOut',
                scrollTrigger: { trigger: containerRef.current, start: 'top 65%' }
            }
        );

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
        <section
            id="about"
            ref={containerRef}
            className="bg-cream overflow-hidden"
            style={{ padding: 'var(--space-section) var(--px-page)' }}
        >
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center" style={{ gap: 'clamp(2rem,6vw,6rem)' }}>

                {/* Left: Text */}
                <div ref={textContainerRef} className="w-full md:w-1/2 relative z-10">
                    <div className="inline-block relative" style={{ marginBottom: 'clamp(1.5rem,4vw,2.5rem)' }}>
                        <h2 className="fluid-section font-serif text-forest about-text leading-tight">
                            Two Crafts. <br /> One Passion.
                        </h2>
                        <div
                            ref={underlineRef}
                            className="absolute left-0 w-[120%] bg-gold origin-left"
                            style={{ bottom: 'clamp(-0.75rem,-2vw,-1rem)', height: 'clamp(2px,0.3vw,4px)' }}
                        />
                    </div>

                    <p className="fluid-body text-charcoal/80 font-light leading-relaxed about-text" style={{ marginBottom: 'clamp(0.75rem,2vw,1.5rem)' }}>
                        We believe that extraordinary flavor shouldn't be confined to a single discipline. Bite Craft and Daily Cup were born from a singular vision: to elevate everyday dining and drinking into a unified, premium experience.
                    </p>

                    <p className="fluid-body text-charcoal/80 font-light leading-relaxed about-text">
                        While Bite Craft obsesses over the perfect gourmet ingredients and artisanal cooking techniques, Daily Cup focuses on the precise art of brewing calming teas and rich coffees. Together, they form a complete symphony of taste.
                    </p>
                </div>

                {/* Right: Parallax Image */}
                <div
                    className="w-full md:w-1/2 relative overflow-hidden rounded-2xl flex-shrink-0"
                    style={{ height: 'clamp(18rem,45vw,44rem)' }}
                >
                    <div
                        ref={imageRef}
                        className="absolute inset-0 w-full h-[130%] -top-[15%] bg-cover bg-center"
                        style={{ backgroundImage: 'url(./assets/img-2.jpg)' }}
                    />
                </div>
            </div>
        </section>
    );
}
