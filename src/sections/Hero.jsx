import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
    const containerRef = useRef(null);
    const splashRef = useRef(null);

    useEffect(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        // Animate text elements
        tl.fromTo('.hero-text-anim',
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.2, stagger: 0.15, delay: 0.1 }
        )
            .fromTo(splashRef.current,
                { scale: 1.4, opacity: 0, x: 100 },
                { scale: 1.25, opacity: 0.95, x: 0, duration: 1.5, ease: 'power2.out' },
                '-=1.0'
            )
            .fromTo('.hero-btn-anim',
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, stagger: 0.1 },
                '-=1'
            );

        // Subtle parallax on scroll
        gsap.set(splashRef.current, { willChange: 'transform' });
        gsap.fromTo(splashRef.current,
            { yPercent: -5 },
            {
                yPercent: 5,
                ease: 'none',
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top top',
                    end: 'bottom top',
                    scrub: 1
                }
            }
        );

    }, []);

    return (
        <section ref={containerRef} className="relative min-h-[90vh] md:min-h-screen w-full flex items-center bg-gradient-to-br from-[#0B3D2E] via-[#08120d] to-[#040805] overflow-hidden pt-28 pb-16 md:pt-20 md:pb-0 border-b border-cream/5">

            {/* Premium Studio Lighting Effects */}
            <div className="absolute top-[-10%] left-[-10%] w-[70vw] h-[70vw] max-w-[800px] max-h-[800px] bg-[radial-gradient(circle_at_center,rgba(198,167,94,0.15)_0%,rgba(198,167,94,0)_70%)] pointer-events-none mix-blend-screen"></div>
            <div className="absolute bottom-[-20%] right-[-10%] w-[80vw] h-[80vw] max-w-[1000px] max-h-[1000px] bg-[radial-gradient(circle_at_center,rgba(11,61,46,0.8)_0%,rgba(11,61,46,0)_70%)] pointer-events-none mix-blend-screen"></div>

            {/* Architectural Grid Lines (Premium Touch) */}
            <div className="absolute inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-cream/10 to-transparent top-[20%]"></div>
            <div className="absolute inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-cream/10 to-transparent bottom-[20%]"></div>
            <div className="absolute inset-y-0 w-[1px] bg-gradient-to-b from-transparent via-cream/10 to-transparent left-[10%] lg:left-[15%]"></div>
            <div className="absolute inset-y-0 w-[1px] bg-gradient-to-b from-transparent via-cream/10 to-transparent right-[10%] lg:right-[15%]"></div>

            {/* Coffee Splash Image - MOVED TO THE RIGHT as pure art */}
            <div className="absolute top-0 right-0 w-full lg:w-[55%] h-full z-[0] pointer-events-none flex items-center justify-end md:justify-center lg:justify-end">
                <img
                    ref={splashRef}
                    src="/assets/splash.png"
                    alt="Artistic Liquid Splash"
                    className="absolute w-full h-[110%] -top-[5%] object-cover lg:object-contain object-right md:object-right scale-125 md:scale-150 lg:scale-[1.25] translate-x-[20%] md:translate-x-[15%] drop-shadow-[0_40px_80px_rgba(0,0,0,0.9)] opacity-95"
                />
            </div>

            <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10 pt-[5vh] lg:pt-0">

                {/* Left Text Column */}
                <div className="flex flex-col items-start bg-[#08120d]/30 lg:bg-transparent backdrop-blur-sm lg:backdrop-blur-none p-4 lg:p-0 rounded-2xl border border-cream/5 lg:border-none">

                    <div className="hero-text-anim flex items-center space-x-4 mb-6 md:mb-8">
                        <div className="h-[1px] w-12 bg-gold"></div>
                        <span className="font-sans text-[10px] sm:text-xs tracking-[0.4em] font-bold text-gold uppercase">Culinary Excellence</span>
                    </div>

                    <h1 className="hero-text-anim font-sans font-black text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-cream leading-[0.9] tracking-tighter uppercase mb-2">
                        Everyday <br />
                        With
                    </h1>
                    <h2 className="hero-text-anim font-serif italic text-6xl sm:text-7xl md:text-8xl lg:text-[10rem] text-gold mb-8 -mt-2 lg:-mt-6 relative z-10 drop-shadow-xl" style={{ textShadow: '0 10px 30px rgba(198,167,94,0.2)' }}>
                        Bite Craft
                    </h2>

                    <p className="hero-text-anim font-sans text-cream/80 text-sm md:text-base max-w-md mb-12 leading-relaxed font-light border-l border-gold/40 pl-6 shadow-sm">
                        Crafted Flavors. Elevated Experience. Discover premium gourmet food delivery and artisan tea & coffee, meticulously curated under one luxury ecosystem.
                    </p>

                    <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 w-full sm:w-auto">
                        <button className="hero-btn-anim bg-gold text-forest font-bold tracking-widest text-[11px] md:text-xs uppercase px-8 py-4 hover:bg-cream transition-colors magnetic flex justify-center items-center shadow-[0_0_20px_rgba(198,167,94,0.3)] hover:shadow-[0_0_30px_rgba(245,241,232,0.5)] rounded-sm w-full sm:w-auto">
                            Order Now
                        </button>
                        <button className="hero-btn-anim bg-charcoal/40 backdrop-blur-md text-cream font-bold tracking-widest text-[11px] md:text-xs uppercase px-8 py-4 border border-cream/30 hover:bg-cream/10 hover:border-gold transition-colors magnetic flex justify-center items-center rounded-sm w-full sm:w-auto">
                            Explore Menu
                        </button>
                    </div>

                    {/* Socials Bottom Left */}
                    <div className="hero-text-anim mt-20 md:mt-24 flex space-x-6 items-center">
                        <span className="text-[10px] font-sans tracking-[0.2em] text-cream/40 uppercase">Follow Us</span>
                        <div className="h-[1px] w-8 bg-cream/20"></div>
                        <a href="#" className="text-cream/80 hover:text-gold text-[10px] md:text-xs font-medium tracking-widest uppercase transition-colors magnetic">Ig</a>
                        <a href="#" className="text-cream/80 hover:text-gold text-[10px] md:text-xs font-medium tracking-widest uppercase transition-colors magnetic">Fb</a>
                        <a href="#" className="text-cream/80 hover:text-gold text-[10px] md:text-xs font-medium tracking-widest uppercase transition-colors magnetic">X</a>
                    </div>
                </div>

                {/* Right Column completely empty to let the background Splash Image breathe */}
                <div className="hidden lg:block relative h-full w-full"></div>

            </div>
        </section>
    );
}
