import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
    const containerRef = useRef(null);
    const splashRef = useRef(null);

    useEffect(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.fromTo('.hero-text-anim',
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.2, stagger: 0.15, delay: 0.1 }
        )
        .fromTo(splashRef.current,
            { scale: 1.4, opacity: 0, x: 100 },
            { scale: 1, opacity: 0.95, x: 0, duration: 1.5, ease: 'power2.out' },
            '-=1.0'
        )
        .fromTo('.hero-btn-anim',
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, stagger: 0.1 },
            '-=1'
        );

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

        return () => ScrollTrigger.getAll().forEach(t => t.kill());
    }, []);

    return (
        <section
            ref={containerRef}
            className="relative min-h-[100svh] w-full flex items-center bg-gradient-to-br from-[#0B3D2E] via-[#08120d] to-[#040805] overflow-hidden border-b border-cream/5"
            style={{ paddingTop: 'clamp(4.5rem,9vw,7rem)', paddingBottom: 'clamp(1.5rem,4vw,3rem)' }}
        >
            {/* Studio Lighting */}
            <div className="absolute top-[-10%] left-[-10%] w-[70vw] h-[70vw] max-w-[800px] max-h-[800px] bg-[radial-gradient(circle_at_center,rgba(198,167,94,0.15)_0%,rgba(198,167,94,0)_70%)] pointer-events-none mix-blend-screen" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[80vw] h-[80vw] max-w-[1000px] max-h-[1000px] bg-[radial-gradient(circle_at_center,rgba(11,61,46,0.8)_0%,rgba(11,61,46,0)_70%)] pointer-events-none mix-blend-screen" />

            {/* Grid Lines */}
            <div className="absolute inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-cream/10 to-transparent top-[20%]" />
            <div className="absolute inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-cream/10 to-transparent bottom-[20%]" />
            <div className="hidden lg:block absolute inset-y-0 w-[1px] bg-gradient-to-b from-transparent via-cream/10 to-transparent left-[15%]" />
            <div className="hidden lg:block absolute inset-y-0 w-[1px] bg-gradient-to-b from-transparent via-cream/10 to-transparent right-[15%]" />

            {/* Coffee Splash
                — h-full + w-auto lets the image scale to fill the section height
                  without cropping it into a box. right-0 top-0 anchors it to the right edge.
            */}
            <div className="absolute inset-y-0 right-0 w-full lg:w-[60%] z-0 pointer-events-none flex items-stretch justify-end">
                <img
                    ref={splashRef}
                    src="./assets/splash.png"
                    alt="Artistic Liquid Splash"
                    className="h-full w-auto max-w-none object-right
                               drop-shadow-[0_40px_80px_rgba(0,0,0,0.9)]
                               opacity-30 sm:opacity-60 lg:opacity-95
                               translate-x-[28%] sm:translate-x-[32%] lg:translate-x-[42%]"
                />
            </div>

            <div className="px-page max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-8 items-center relative z-10">

                {/* Left Text Column */}
                <div className="flex flex-col items-start">

                    <div className="hero-text-anim flex items-center gap-3 mb-[clamp(1rem,3vw,2rem)]">
                        <div className="h-[1px] bg-gold" style={{ width: 'clamp(2rem,4vw,3rem)' }} />
                        <span className="fluid-label font-sans font-bold tracking-[0.35em] text-gold uppercase">Culinary Excellence</span>
                    </div>

                    <h1
                        className="hero-text-anim fluid-hero-h1 font-sans font-black text-cream leading-[0.9] tracking-tighter uppercase"
                        style={{ marginBottom: 'clamp(0.25rem,1vw,0.5rem)' }}
                    >
                        Everyday <br />With
                    </h1>

                    <h2
                        className="hero-text-anim fluid-hero-h2 font-serif italic text-gold relative z-10 drop-shadow-xl"
                        style={{
                            textShadow: '0 10px 30px rgba(198,167,94,0.2)',
                            marginTop: 'clamp(-0.5rem,-2vw,-1.5rem)',
                            marginBottom: 'clamp(1.25rem,3vw,2rem)'
                        }}
                    >
                        Bite Craft
                    </h2>

                    <p
                        className="hero-text-anim fluid-body font-sans text-cream/80 font-light leading-relaxed border-l border-gold/40"
                        style={{
                            paddingLeft: 'clamp(0.75rem,2vw,1.5rem)',
                            maxWidth: 'min(28rem, 90%)',
                            marginBottom: 'clamp(1.5rem,4vw,3rem)'
                        }}
                    >
                        Crafted Flavors. Elevated Experience. Discover premium gourmet food delivery and artisan tea &amp; coffee, meticulously curated under one luxury ecosystem.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                        <button
                            className="hero-btn-anim bg-gold text-forest font-bold tracking-widest uppercase rounded-sm
                                       flex justify-center items-center transition-colors
                                       shadow-[0_0_20px_rgba(198,167,94,0.3)] hover:bg-cream hover:shadow-[0_0_30px_rgba(245,241,232,0.5)]
                                       w-full sm:w-auto"
                            style={{ fontSize: 'clamp(0.625rem,1vw,0.75rem)', padding: 'clamp(0.75rem,1.5vw,1rem) clamp(1.5rem,3vw,2rem)' }}
                        >
                            Order Now
                        </button>
                        <button
                            className="hero-btn-anim bg-charcoal/40 backdrop-blur-md text-cream font-bold tracking-widest uppercase border border-cream/30
                                       hover:bg-cream/10 hover:border-gold transition-colors flex justify-center items-center rounded-sm
                                       w-full sm:w-auto"
                            style={{ fontSize: 'clamp(0.625rem,1vw,0.75rem)', padding: 'clamp(0.75rem,1.5vw,1rem) clamp(1.5rem,3vw,2rem)' }}
                        >
                            Explore Menu
                        </button>
                    </div>

                    {/* Socials */}
                    <div
                        className="hero-text-anim flex items-center gap-4"
                        style={{ marginTop: 'clamp(1.5rem,4vw,4rem)' }}
                    >
                        <span className="fluid-label font-sans tracking-[0.2em] text-cream/40 uppercase">Follow Us</span>
                        <div className="h-[1px] w-6 bg-cream/20" />
                        {['Ig','Fb','X'].map(s => (
                            <a key={s} href="#" className="fluid-label font-sans font-medium tracking-widest uppercase text-cream/80 hover:text-gold transition-colors">{s}</a>
                        ))}
                    </div>
                </div>

                {/* Right: empty — splash shows through */}
                <div className="hidden lg:block" />
            </div>
        </section>
    );
}
