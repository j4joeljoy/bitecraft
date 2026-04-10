import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const beverages = [
    { name: 'Signature Matcha Latte',  desc: 'Ceremonial grade matcha, steamed oat milk.',             price: '$6.50' },
    { name: 'Artisan Cold Brew',         desc: '24-hour steeped single-origin Ethiopian blend.',          price: '$5.50' },
    { name: 'Golden Turmeric Tea',       desc: 'Healing blend of turmeric, ginger, and black pepper.',   price: '$5.00' },
    { name: 'Pour Over V60',             desc: 'Precision brewed, bright acidity, floral notes.',         price: '$6.00' },
];

export default function DailyCup() {
    const sectionRef      = useRef(null);
    const itemsRef        = useRef(null);
    const badgeRef        = useRef(null);
    const imageContainerRef = useRef(null);

    useEffect(() => {
        gsap.to(badgeRef.current, { rotation: 360, duration: 20, repeat: -1, ease: 'none' });

        gsap.set(imageContainerRef.current, { willChange: 'transform' });
        gsap.fromTo(imageContainerRef.current,
            { y: 100, scale: 0.95 },
            {
                y: 0, scale: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 80%',
                    end: 'center center',
                    scrub: 1
                }
            }
        );

        const items = itemsRef.current.querySelectorAll('.beverage-item');
        gsap.fromTo(items,
            { opacity: 0, y: 30 },
            {
                opacity: 1, y: 0,
                duration: 0.8,
                stagger: 0.15,
                ease: 'power3.out',
                scrollTrigger: { trigger: sectionRef.current, start: 'top 60%' }
            }
        );
    }, []);

    return (
        <section
            id="daily-cup"
            ref={sectionRef}
            className="bg-forest text-cream relative overflow-hidden"
            style={{ padding: 'var(--space-section) var(--px-page)' }}
        >
            <div
                className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-center"
                style={{ gap: 'clamp(3rem,6vw,6rem)' }}
            >

                {/* Left: Image */}
                <div className="col-span-1 lg:col-span-5 relative" ref={imageContainerRef}>
                    <div
                        className="relative w-full overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.3)]"
                        style={{
                            aspectRatio: '4/5',
                            borderRadius: 'clamp(1.5rem,4vw,3rem)'
                        }}
                    >
                        <div
                            className="absolute inset-0 w-full h-full bg-cover bg-center transition-transform duration-1000 hover:scale-105"
                            style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1497935586351-b67a49e012bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80)' }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent" />
                    </div>

                    {/* Rotating Badge */}
                    <div
                        className="absolute bg-forest rounded-full flex items-center justify-center shadow-xl border border-gold/20 z-20"
                        style={{
                            bottom: 'clamp(-1.5rem,-3vw,-2rem)',
                            right:  'clamp(-1rem,-2vw,-2rem)',
                            width:  'clamp(5rem,10vw,10rem)',
                            height: 'clamp(5rem,10vw,10rem)',
                            padding: 'clamp(0.3rem,0.5vw,0.5rem)'
                        }}
                    >
                        <div className="relative w-full h-full border border-dashed border-gold/40 rounded-full flex items-center justify-center">
                            <svg ref={badgeRef} viewBox="0 0 100 100" className="w-full h-full text-gold origin-center">
                                <path id="curve" d="M 50 50 m -35 0 a 35 35 0 1 1 70 0 a 35 35 0 1 1 -70 0" fill="transparent" />
                                <text width="500" className="font-sans font-bold uppercase" style={{ fontSize: '14px', letterSpacing: '0.2em' }}>
                                    <textPath href="#curve" startOffset="0%">• ARTISAN BREWS • PREMIUM QUALITY</textPath>
                                </text>
                            </svg>
                            <div className="absolute inset-0 flex items-center justify-center text-gold">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
                                    <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
                                    <line x1="6" x2="6" y1="2" y2="4" />
                                    <line x1="10" x2="10" y1="2" y2="4" />
                                    <line x1="14" x2="14" y1="2" y2="4" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right: Content */}
                <div className="col-span-1 lg:col-span-7" style={{ paddingTop: 'clamp(2rem,4vw,3rem)' }}>
                    <div style={{ marginBottom: 'clamp(2rem,4vw,4rem)' }}>
                        <div className="flex items-center gap-3" style={{ marginBottom: 'clamp(1rem,2vw,1.5rem)' }}>
                            <div className="h-[1px] bg-gold" style={{ width: 'clamp(1.5rem,3vw,2rem)' }} />
                            <span className="fluid-label font-sans font-bold tracking-[0.3em] text-gold uppercase">Daily Cup</span>
                        </div>

                        <h2
                            className="font-serif text-cream leading-tight"
                            style={{ fontSize: 'clamp(2rem,6vw,4rem)', marginBottom: 'clamp(1rem,2vw,1.5rem)' }}
                        >
                            The Art of <br />
                            <span className="text-gold italic font-light">Brewing Calm.</span>
                        </h2>

                        <p className="fluid-body font-sans font-light text-cream/70 leading-relaxed" style={{ maxWidth: '32rem' }}>
                            Discover our curated selection of single-origin beans and ceremonial grade teas, crafted to bring precision and peace to your daily ritual.
                        </p>
                    </div>

                    {/* Menu list */}
                    <div ref={itemsRef} className="space-y-0">
                        {beverages.map((bev, i) => (
                            <div
                                key={i}
                                className="beverage-item group relative flex flex-col justify-center border-b border-cream/10 cursor-pointer overflow-hidden"
                                style={{ paddingTop: 'clamp(1rem,2vw,1.5rem)', paddingBottom: 'clamp(1rem,2vw,1.5rem)' }}
                            >
                                <div className="absolute inset-0 bg-gold/5 -translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] z-0" />
                                <div className="relative z-10 flex justify-between items-end" style={{ paddingLeft: 'clamp(0.5rem,1vw,1rem)', paddingRight: 'clamp(0.5rem,1vw,1rem)' }}>
                                    <div className="flex flex-col flex-1 mr-4">
                                        <h3
                                            className="font-serif text-cream group-hover:text-gold transition-colors duration-300"
                                            style={{ fontSize: 'clamp(1.1rem,2.5vw,1.875rem)', marginBottom: 'clamp(0.2rem,0.5vw,0.35rem)' }}
                                        >
                                            {bev.name}
                                        </h3>
                                        <p className="fluid-label font-sans font-light text-cream/50 group-hover:text-cream/80 transition-colors duration-300">{bev.desc}</p>
                                    </div>
                                    <span
                                        className="font-sans font-bold text-gold flex-shrink-0"
                                        style={{ fontSize: 'clamp(0.875rem,1.5vw,1.125rem)' }}
                                    >
                                        {bev.price}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div style={{ marginTop: 'clamp(2rem,4vw,4rem)', textAlign: 'start' }}>
                        <button
                            className="font-sans font-bold tracking-widest uppercase text-forest bg-gold rounded-full
                                       hover:bg-cream transition-all shadow-[0_0_30px_rgba(198,167,94,0.2)] hover:shadow-[0_0_40px_rgba(245,241,232,0.4)]
                                       w-full sm:w-auto"
                            style={{
                                fontSize: 'clamp(0.625rem,1vw,0.75rem)',
                                padding: 'clamp(0.75rem,1.5vw,1rem) clamp(1.5rem,3vw,2rem)'
                            }}
                        >
                            Explore Full Menu
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
