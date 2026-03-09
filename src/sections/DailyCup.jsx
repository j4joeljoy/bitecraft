import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const beverages = [
    { name: 'Signature Matcha Latte', desc: 'Ceremonial grade matcha, steamed oat milk.', price: '$6.50' },
    { name: 'Artisan Cold Brew', desc: '24-hour steeped single-origin Ethiopian blend.', price: '$5.50' },
    { name: 'Golden Turmeric Tea', desc: 'Healing blend of turmeric, ginger, and black pepper.', price: '$5.00' },
    { name: 'Pour Over V60', desc: 'Precision brewed, bright acidity, floral notes.', price: '$6.00' }
];

export default function DailyCup() {
    const sectionRef = useRef(null);
    const itemsRef = useRef(null);
    const badgeRef = useRef(null);
    const imageContainerRef = useRef(null);

    useEffect(() => {
        // Rotating Badge Animation
        gsap.to(badgeRef.current, {
            rotation: 360,
            duration: 20,
            repeat: -1,
            ease: 'none'
        });

        // Image Parallax & Scale on Scroll
        gsap.set(imageContainerRef.current, { willChange: 'transform' });

        gsap.fromTo(imageContainerRef.current,
            { y: 100, scale: 0.95 },
            {
                y: 0,
                scale: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 80%',
                    end: 'center center',
                    scrub: 1
                }
            }
        );

        // List items reveal sequence
        const items = itemsRef.current.querySelectorAll('.beverage-item');
        gsap.fromTo(items,
            { opacity: 0, y: 30 },
            {
                opacity: 1,
                y: 0,
                duration: 0.8,
                stagger: 0.15,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 60%'
                }
            }
        );

    }, []);

    return (
        <section id="daily-cup" ref={sectionRef} className="py-32 bg-forest text-cream relative overflow-hidden">

            {/* Removed the massive radial gradient overlay as it causes overdraw lag on mobile scrolling */}

            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center relative z-10">

                {/* Left: Premium Image Layout */}
                <div className="col-span-1 lg:col-span-5 relative" ref={imageContainerRef}>
                    <div className="relative w-full aspect-[4/5] rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
                        {/* The actual image */}
                        <div
                            className="absolute inset-0 w-full h-full bg-cover bg-center transition-transform duration-1000 hover:scale-105"
                            style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1497935586351-b67a49e012bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80)' }}
                        ></div>
                        {/* Dark gradient overlay for elegance */}
                        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent"></div>
                    </div>

                    {/* Rotating Premium Badge */}
                    <div className="absolute -bottom-8 -right-8 w-32 h-32 md:w-40 md:h-40 bg-forest rounded-full flex items-center justify-center p-2 shadow-xl border border-gold/20 z-20">
                        <div className="relative w-full h-full border border-dashed border-gold/40 rounded-full flex items-center justify-center">
                            <svg ref={badgeRef} viewBox="0 0 100 100" className="w-full h-full text-gold origin-center">
                                <path id="curve" d="M 50 50 m -35 0 a 35 35 0 1 1 70 0 a 35 35 0 1 1 -70 0" fill="transparent" />
                                <text width="500" className="text-[14px] font-sans font-bold tracking-[0.2em] uppercase">
                                    <textPath href="#curve" startOffset="0%">
                                        • ARTISAN BREWS • PREMIUM QUALITY
                                    </textPath>
                                </text>
                            </svg>
                            {/* Inner Center icon */}
                            <div className="absolute inset-0 flex items-center justify-center text-gold">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1" /><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" /><line x1="6" x2="6" y1="2" y2="4" /><line x1="10" x2="10" y1="2" y2="4" /><line x1="14" x2="14" y1="2" y2="4" /></svg>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right: Content & Menu */}
                <div className="col-span-1 lg:col-span-7 pt-12 lg:pt-0">
                    <div className="mb-16">
                        <div className="flex items-center space-x-4 mb-6">
                            <div className="h-[1px] w-8 bg-gold text-gold"></div>
                            <span className="font-sans text-xs tracking-[0.3em] font-bold text-gold uppercase">Daily Cup</span>
                        </div>
                        <h2 className="font-serif text-5xl md:text-6xl text-cream leading-tight mb-6">
                            The Art of <br /><span className="text-gold italic font-light">Brewing Calm.</span>
                        </h2>
                        <p className="font-sans font-light text-cream/70 text-lg max-w-lg leading-relaxed">
                            Discover our curated selection of single-origin beans and ceremonial grade teas, crafted to bring precision and peace to your daily ritual.
                        </p>
                    </div>

                    <div ref={itemsRef} className="space-y-2">
                        {beverages.map((bev, index) => (
                            <div key={index} className="beverage-item group relative flex flex-col justify-center py-6 border-b border-cream/10 cursor-pointer overflow-hidden">
                                {/* Hover Background Swipe */}
                                <div className="absolute inset-0 bg-gold/5 -translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] z-0"></div>

                                <div className="relative z-10 flex justify-between items-end px-4">
                                    <div className="flex flex-col">
                                        <h3 className="font-serif text-2xl md:text-3xl text-cream group-hover:text-gold transition-colors duration-300 mb-2">{bev.name}</h3>
                                        <p className="font-sans font-light text-sm text-cream/50 group-hover:text-cream/80 transition-colors duration-300">{bev.desc}</p>
                                    </div>
                                    <span className="font-sans font-bold text-gold text-lg mb-1">{bev.price}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-16 text-center lg:text-left">
                        <button className="magnetic font-sans text-xs font-bold tracking-widest uppercase text-forest bg-gold px-8 py-4 rounded-full hover:bg-cream transition-all shadow-[0_0_30px_rgba(198,167,94,0.2)] hover:shadow-[0_0_40px_rgba(245,241,232,0.4)]">
                            Explore Full Menu
                        </button>
                    </div>
                </div>

            </div>
        </section>
    );
}
