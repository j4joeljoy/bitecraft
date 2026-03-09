import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Gallery() {
    const containerRef = useRef(null);
    const imagesRef = useRef([]);
    const flare1Ref = useRef(null);
    const flare2Ref = useRef(null);
    const ring1Ref = useRef(null);
    const ring2Ref = useRef(null);

    const galleryImages = [
        { src: '/assets/img-1.jpg', size: 'md:col-span-2 md:row-span-2 h-[300px] md:h-auto' },
        { src: '/assets/dp-1.jpg', size: 'md:col-span-1 md:row-span-1 h-[250px] md:h-auto' },
        { src: '/assets/img-3.jpg', size: 'md:col-span-1 md:row-span-2 h-[300px] md:h-auto' },
        { src: '/assets/dp-2.jpg', size: 'md:col-span-1 md:row-span-1 h-[250px] md:h-auto' },
        { src: '/assets/dp-3.jpg', size: 'md:col-span-2 md:row-span-1 h-[250px] md:h-auto' },
    ];

    useEffect(() => {
        const ctx = gsap.context(() => {

            // Premium Visible Background Animations
            gsap.to(flare1Ref.current, { scale: 1.2, duration: 8, repeat: -1, yoyo: true, ease: 'sine.inOut' });
            gsap.to(flare2Ref.current, { scale: 1.1, x: 50, duration: 10, repeat: -1, yoyo: true, ease: 'sine.inOut' });
            gsap.to(ring1Ref.current, { rotation: 360, duration: 40, repeat: -1, ease: 'none' });
            gsap.to(ring2Ref.current, { rotation: -360, duration: 30, repeat: -1, ease: 'none' });

            // Image scroll animations
            imagesRef.current.forEach((img, i) => {
                // Set will-change before animating to optimize scrolling performance
                gsap.set(img, { willChange: 'transform, opacity' });

                gsap.fromTo(img,
                    {
                        y: 100,
                        scale: 0.9,
                        opacity: 0,
                        rotation: Math.random() * 10 - 5
                    },
                    {
                        y: 0,
                        scale: 1,
                        opacity: 1,
                        rotation: 0,
                        duration: 1.2,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: img,
                            start: 'top 85%',
                            end: 'top 40%',
                            scrub: 1,
                        },
                        onComplete: () => gsap.set(img, { willChange: 'auto' }) // cleanup
                    }
                );
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="py-24 bg-[#08100d] relative overflow-hidden">

            {/* Premium Highly Visible Luxury Background */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                {/* Vibrant Gold Spotlight */}
                <div ref={flare1Ref} className="absolute top-[-20%] right-[-10%] w-[70vw] max-w-[1000px] aspect-square bg-[radial-gradient(circle_at_center,rgba(198,167,94,0.3)_0%,rgba(198,167,94,0)_70%)] mix-blend-screen"></div>

                {/* Lush Forest Green Spotlight */}
                <div ref={flare2Ref} className="absolute bottom-[-20%] left-[-20%] w-[80vw] max-w-[1200px] aspect-square bg-[radial-gradient(circle_at_center,rgba(11,61,46,0.9)_0%,rgba(11,61,46,0)_70%)] mix-blend-screen"></div>

                {/* Sharp, highly visible luxury grid lines */}
                <div className="absolute inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-gold/60 to-transparent top-[15%]"></div>
                <div className="absolute inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-gold/60 to-transparent bottom-[15%]"></div>
                <div className="absolute inset-y-0 w-[1px] bg-gradient-to-b from-transparent via-gold/60 to-transparent left-[10%]"></div>
                <div className="absolute inset-y-0 w-[1px] bg-gradient-to-b from-transparent via-gold/60 to-transparent right-[10%]"></div>

                {/* Rotating accent rings on the grid intersection */}
                <div className="absolute top-[15%] right-[10%] w-[800px] h-[800px] -mt-[400px] -mr-[400px] flex items-center justify-center">
                    <div ref={ring1Ref} className="absolute inset-0 rounded-full border-[2px] border-gold/40" style={{ borderStyle: 'dashed', borderDasharray: '15, 10' }}></div>
                    <div ref={ring2Ref} className="absolute inset-10 rounded-full border-[1px] border-gold/20"></div>
                </div>
            </div>

            {/* Elegant Vignette Overlay to focus on the center masonry */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(17,17,17,0.85)_100%)] pointer-events-none z-0"></div>

            <div className="max-w-7xl mx-auto px-6 w-full mb-16 relative z-10 text-center">
                <h2 className="font-sans font-black text-5xl md:text-6xl text-cream tracking-tight uppercase mb-4">
                    Visual <span className="text-gold font-serif italic font-normal normal-case">Experience</span>
                </h2>
                <p className="font-sans text-cream/60 tracking-widest uppercase text-sm max-w-2xl mx-auto">
                    A glimpse into the exquisite presentation and crafting process of Bite Craft and Daily Cup.
                </p>
            </div>

            <div className="max-w-6xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-3 gap-6 md:h-[800px]">
                    {galleryImages.map((img, idx) => (
                        <div
                            key={idx}
                            ref={el => imagesRef.current[idx] = el}
                            className={`relative rounded-2xl overflow-hidden group magnetic cursor-pointer ${img.size} shadow-2xl bg-forest border border-cream/10`}
                        >
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-110"
                                style={{ backgroundImage: `url(${img.src})` }}
                            ></div>
                            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        </div>
                    ))}
                </div>
            </div>

        </section>
    );
}
