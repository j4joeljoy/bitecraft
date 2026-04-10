import React, { useRef } from 'react';

export default function Gallery() {
    const containerRef = useRef(null);

    const galleryImages = [
        { src: './assets/img-1.jpg', cls: 'md:col-span-2 md:row-span-2' },
        { src: './assets/dp-1.jpg', cls: 'md:col-span-1 md:row-span-1' },
        { src: './assets/img-3.jpg', cls: 'md:col-span-1 md:row-span-2' },
        { src: './assets/dp-2.jpg', cls: 'md:col-span-1 md:row-span-1' },
        { src: './assets/dp-3.jpg', cls: 'md:col-span-2 md:row-span-1' },
    ];

    return (
        <section
            ref={containerRef}
            className="bg-[#08100d] relative overflow-hidden"
            style={{ padding: 'var(--space-section) var(--px-page)' }}
        >
            {/* Static Background */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="absolute top-[-20%] right-[-10%] w-[70vw] max-w-[1000px] aspect-square bg-[radial-gradient(circle_at_center,rgba(198,167,94,0.3)_0%,rgba(198,167,94,0)_70%)] mix-blend-screen" />
                <div className="absolute bottom-[-20%] left-[-20%] w-[80vw] max-w-[1200px] aspect-square bg-[radial-gradient(circle_at_center,rgba(11,61,46,0.9)_0%,rgba(11,61,46,0)_70%)] mix-blend-screen" />
                <div className="absolute inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-gold/60 to-transparent top-[15%]" />
                <div className="absolute inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-gold/60 to-transparent bottom-[15%]" />
                <div className="hidden sm:block absolute inset-y-0 w-[1px] bg-gradient-to-b from-transparent via-gold/60 to-transparent left-[10%]" />
                <div className="hidden sm:block absolute inset-y-0 w-[1px] bg-gradient-to-b from-transparent via-gold/60 to-transparent right-[10%]" />
            </div>

            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(17,17,17,0.85)_100%)] pointer-events-none z-0" />

            {/* Header */}
            <div className="max-w-7xl mx-auto w-full relative z-10 text-center" style={{ marginBottom: 'clamp(2rem,5vw,4rem)' }}>
                <h2
                    className="font-sans font-black text-cream tracking-tight uppercase"
                    style={{ fontSize: 'clamp(2rem,6vw,4rem)', marginBottom: 'clamp(0.5rem,1vw,1rem)' }}
                >
                    Visual <span className="text-gold font-serif italic font-normal normal-case">Experience</span>
                </h2>
                <p className="fluid-body font-sans text-cream/60 tracking-widest uppercase max-w-2xl mx-auto">
                    A glimpse into the exquisite presentation and crafting process of Bite Craft and Daily Cup.
                </p>
            </div>

            {/* Grid */}
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 md:grid-rows-3 gap-4 sm:gap-6">
                    {galleryImages.map((img, idx) => (
                        <div
                            key={idx}
                            className={`relative rounded-2xl overflow-hidden group cursor-pointer bg-forest border border-cream/10 shadow-2xl ${img.cls}`}
                            style={{ height: 'clamp(12rem,22vw,20rem)' }}
                        >
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-110"
                                style={{ backgroundImage: `url(${img.src})` }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
