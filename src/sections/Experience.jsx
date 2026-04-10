import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
    const containerRef = useRef(null);
    const imageRef = useRef(null);

    useEffect(() => {
        gsap.set(imageRef.current, { willChange: 'transform' });
        gsap.fromTo(imageRef.current,
            { y: 0, scale: 1, rotation: 0 },
            {
                y: -20, scale: 1.02, rotation: 1, ease: 'none',
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 1
                }
            }
        );

        gsap.fromTo('.exp-text-anim',
            { y: 50, opacity: 0 },
            {
                y: 0, opacity: 1,
                duration: 1,
                stagger: 0.15,
                ease: 'power3.out',
                scrollTrigger: { trigger: containerRef.current, start: 'top 70%' }
            }
        );
    }, []);

    return (
        <section
            ref={containerRef}
            className="relative bg-cream overflow-hidden flex items-center -mt-[1px]"
            style={{
                minHeight: 'clamp(28rem,80vw,56rem)',
                padding: 'var(--space-section) 0'
            }}
        >
            {/* Wavy deco */}
            <svg className="absolute top-10 left-10 text-gold/20 pointer-events-none" style={{ width: 'clamp(5rem,8vw,8rem)', height: 'clamp(5rem,8vw,8rem)' }} viewBox="0 0 100 100">
                <path d="M0,20 Q10,0 20,20 T40,20 T60,20 T80,20 T100,20" fill="none" stroke="currentColor" strokeWidth="2" />
                <path d="M0,40 Q10,20 20,40 T40,40 T60,40 T80,40 T100,40" fill="none" stroke="currentColor" strokeWidth="2" />
                <path d="M0,60 Q10,40 20,60 T40,60 T60,60 T80,60 T100,60" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>

            {/* Coffee splash — fades on small screens */}
            <div className="absolute top-0 right-0 w-full lg:w-[60%] h-full pointer-events-none z-0">
                <img
                    ref={imageRef}
                    src="./assets/coffee-beans-splash.png"
                    alt="Coffee Bean Splash"
                    className="w-full max-w-none h-full object-cover object-top drop-shadow-2xl
                               opacity-15 sm:opacity-35 lg:opacity-100
                               translate-x-[20%] lg:translate-x-0"
                />
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-page w-full grid grid-cols-1 lg:grid-cols-2 items-center" style={{ gap: 'clamp(2rem,4vw,3rem)', paddingLeft: 'var(--px-page)', paddingRight: 'var(--px-page)' }}>

                <div
                    className="flex flex-col items-start bg-cream/70 sm:bg-cream/50 backdrop-blur-xl border border-forest/5 shadow-[0_30px_60px_rgba(11,61,46,0.08)]"
                    style={{
                        padding: 'clamp(1.5rem,4vw,3rem)',
                        borderRadius: 'clamp(1.5rem,3vw,2.5rem)'
                    }}
                >
                    <div className="exp-text-anim flex items-center gap-3" style={{ marginBottom: 'clamp(1rem,2vw,1.5rem)' }}>
                        <div className="bg-gold" style={{ width: 'clamp(2rem,4vw,3rem)', height: '2px' }} />
                        <span className="fluid-label font-sans font-bold tracking-[0.3em] text-forest uppercase">Aromatic Energy</span>
                    </div>

                    <h2
                        className="exp-text-anim font-serif text-charcoal leading-[1.05]"
                        style={{ fontSize: 'clamp(2.5rem,7vw,6rem)', marginBottom: 'clamp(1rem,2vw,1.5rem)' }}
                    >
                        Burst Of <br />
                        <span className="text-gold italic font-light">Flavor</span>
                    </h2>

                    <p
                        className="exp-text-anim fluid-body font-sans text-charcoal/70 leading-relaxed font-medium"
                        style={{ maxWidth: '28rem', marginBottom: 'clamp(1.5rem,3vw,2.5rem)' }}
                    >
                        Experience the explosive moment when premium roasting meets culinary perfection. Our artisan coffees and gourmet dishes are crafted to ignite your senses.
                    </p>

                    <div className="exp-text-anim flex flex-col sm:flex-row items-start sm:items-center gap-5">
                        <button
                            className="font-sans font-bold tracking-widest uppercase text-cream bg-forest rounded-full
                                       hover:bg-gold hover:text-forest transition-colors shadow-2xl hover:shadow-gold/20
                                       w-full sm:w-auto"
                            style={{
                                fontSize: 'clamp(0.625rem,1vw,0.75rem)',
                                padding: 'clamp(0.75rem,1.5vw,1rem) clamp(1.5rem,3vw,2rem)'
                            }}
                        >
                            Discover More
                        </button>
                        <div className="flex flex-col pl-4 border-l-2 border-gold/30">
                            <span className="text-charcoal font-serif font-black leading-none" style={{ fontSize: 'clamp(1.5rem,3vw,2rem)', marginBottom: '0.2rem' }}>100%</span>
                            <span className="text-forest font-sans font-bold uppercase tracking-[0.2em]" style={{ fontSize: 'clamp(0.5rem,0.7vw,0.6rem)' }}>Artisan Made</span>
                        </div>
                    </div>
                </div>

                <div className="hidden lg:block" />
            </div>
        </section>
    );
}
