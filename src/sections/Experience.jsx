import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
    const containerRef = useRef(null);
    const imageRef = useRef(null);

    useEffect(() => {
        // Parallax image with performance optimizations for large images
        gsap.set(imageRef.current, { willChange: 'transform' });

        gsap.fromTo(imageRef.current,
            { y: 150, scale: 0.9, rotation: -5 },
            {
                y: -50,
                scale: 1.1,
                rotation: 5,
                ease: 'none',
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 1
                }
            }
        );

        // Text reveal
        gsap.fromTo('.exp-text-anim',
            { y: 50, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1,
                stagger: 0.15,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 70%',
                }
            }
        );

    }, []);

    return (
        <section ref={containerRef} className="relative min-h-[90vh] bg-cream overflow-hidden flex items-center py-20 border-t border-b border-forest/10">

            {/* Background Decorative Wavy Lines */}
            <svg className="absolute top-10 left-10 w-32 h-32 text-gold/20 pointer-events-none" viewBox="0 0 100 100">
                <path d="M0,20 Q10,0 20,20 T40,20 T60,20 T80,20 T100,20" fill="none" stroke="currentColor" strokeWidth="2" />
                <path d="M0,40 Q10,20 20,40 T40,40 T60,40 T80,40 T100,40" fill="none" stroke="currentColor" strokeWidth="2" />
                <path d="M0,60 Q10,40 20,60 T40,60 T60,60 T80,60 T100,60" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>

            <svg className="absolute bottom-10 right-1/2 w-48 h-48 text-forest/5 pointer-events-none" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
                <circle cx="50" cy="50" r="20" fill="none" stroke="currentColor" strokeWidth="1" />
            </svg>

            {/* Coffee Splash Image - Positioned to the right */}
            <div className="absolute top-0 right-0 w-full lg:w-[60%] h-full flex items-center justify-end pointer-events-none z-0">
                <img
                    ref={imageRef}
                    src="/assets/coffee-beans-splash.png"
                    alt="Coffee Bean Splash"
                    className="w-[150%] max-w-none lg:w-full lg:max-w-[1200px] object-contain object-right drop-shadow-2xl translate-x-[20%] lg:translate-x-0"
                />
            </div>

            {/* Content Container */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                {/* Left side text */}
                <div className="flex flex-col items-start bg-cream/40 backdrop-blur-xl p-8 md:p-12 rounded-[2.5rem] border border-forest/5 shadow-[0_30px_60px_rgba(11,61,46,0.08)]">

                    <div className="exp-text-anim flex items-center space-x-4 mb-6">
                        <div className="h-[2px] w-12 bg-gold"></div>
                        <span className="font-sans text-xs tracking-[0.3em] font-bold text-forest uppercase">Aromatic Energy</span>
                    </div>

                    <h2 className="exp-text-anim font-serif text-5xl md:text-7xl lg:text-8xl text-charcoal leading-[1.05] mb-6">
                        Burst Of <br />
                        <span className="text-gold italic font-light drop-shadow-sm">Flavor</span>
                    </h2>

                    <p className="exp-text-anim font-sans text-charcoal/70 text-sm md:text-base leading-relaxed mb-10 max-w-md font-medium">
                        Experience the explosive moment when premium roasting meets culinary perfection. Our artisan coffees and gourmet dishes are crafted to ignite your senses and elevate your daily ritual into pure luxury.
                    </p>

                    <div className="exp-text-anim flex items-center gap-8">
                        <button className="magnetic font-sans text-xs font-bold tracking-widest uppercase text-cream bg-forest px-8 py-4 rounded-full hover:bg-gold hover:text-forest transition-colors shadow-2xl hover:shadow-gold/20">
                            Discover More
                        </button>
                        <div className="flex flex-col pl-4 border-l-2 border-gold/30">
                            <span className="text-charcoal font-serif text-3xl font-black leading-none mb-1">100%</span>
                            <span className="text-forest text-[9px] font-bold tracking-[0.2em] uppercase">Artisan Made</span>
                        </div>
                    </div>

                </div>

                {/* Empty column to let the immense image show through on Desktop */}
                <div className="hidden lg:block"></div>

            </div>

        </section>
    );
}
