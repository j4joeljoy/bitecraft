import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const menuItems = [
    { id: 1, name: 'Truffle Mushroom Risotto', category: 'Veg',      price: '$24', image: './assets/dp-1.jpg' },
    { id: 2, name: 'Wagyu Beef Burger',         category: 'Non-Veg', price: '$32', image: './assets/dp-2.jpg' },
    { id: 3, name: 'Burrata Salad',             category: 'Veg',      price: '$18', image: './assets/dp-3.jpg' },
    { id: 4, name: 'Lobster Ravioli',           category: 'Specials', price: '$38', image: './assets/dp-1.jpg' },
    { id: 5, name: 'Herb Roasted Chicken',      category: 'Non-Veg', price: '$28', image: './assets/dp-2.jpg' },
    { id: 6, name: 'Vegan Paella',              category: 'Specials', price: '$26', image: './assets/dp-3.jpg' },
];

export default function BiteCraft() {
    const [filter, setFilter] = useState('All');
    const sectionRef = useRef(null);
    const gridRef = useRef(null);

    const filteredItems = filter === 'All' ? menuItems : menuItems.filter(i => i.category === filter);

    useEffect(() => {
        const cards = gridRef.current.querySelectorAll('.food-card');
        gsap.fromTo(cards,
            { y: 60, opacity: 0 },
            {
                y: 0, opacity: 1,
                duration: 0.8,
                stagger: 0.15,
                ease: 'power2.out',
                scrollTrigger: { trigger: sectionRef.current, start: 'top 60%' }
            }
        );
    }, [filter]);

    return (
        <section
            id="bite-craft"
            ref={sectionRef}
            className="bg-cream text-charcoal relative"
            style={{ padding: 'var(--space-section) var(--px-page)' }}
        >
            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div
                    className="flex flex-col md:flex-row justify-between items-start md:items-end"
                    style={{ marginBottom: 'clamp(2rem,5vw,4rem)', gap: 'clamp(1rem,3vw,1.5rem)' }}
                >
                    <div>
                        <h2 className="fluid-section font-serif text-forest" style={{ marginBottom: 'clamp(0.5rem,1vw,0.75rem)' }}>
                            Bite Craft Food
                        </h2>
                        <p className="fluid-body font-sans text-charcoal/60">Finely crafted gourmet cuisine.</p>
                    </div>

                    {/* Filter tabs — horizontally scrollable on mobile */}
                    <div className="flex gap-2 overflow-x-auto pb-1 w-full md:w-auto no-scrollbar">
                        {['All', 'Veg', 'Non-Veg', 'Specials'].map(cat => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`whitespace-nowrap flex-shrink-0 rounded-full border transition-all font-sans font-medium
                                    ${filter === cat
                                        ? 'bg-forest text-cream border-forest'
                                        : 'bg-transparent text-forest border-forest/30 hover:border-forest'
                                    }`}
                                style={{
                                    fontSize: 'clamp(0.7rem,1.2vw,0.875rem)',
                                    padding: 'clamp(0.35rem,0.8vw,0.5rem) clamp(0.9rem,2vw,1.5rem)'
                                }}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Grid */}
                <div
                    ref={gridRef}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                    style={{ gap: 'clamp(1rem,2.5vw,2rem)' }}
                >
                    {filteredItems.map(item => (
                        <div
                            key={item.id}
                            className="food-card group bg-white rounded-2xl overflow-hidden
                                       shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)]
                                       transition-all hover:-translate-y-2 hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.15)] cursor-pointer"
                        >
                            {/* Image */}
                            <div
                                className="w-full overflow-hidden relative"
                                style={{ height: 'clamp(10rem,18vw,16rem)' }}
                            >
                                <div
                                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-110"
                                    style={{ backgroundImage: `url(${item.image})` }}
                                />
                            </div>

                            {/* Info */}
                            <div style={{ padding: 'clamp(1rem,2vw,1.5rem)' }}>
                                <div className="flex justify-between items-start" style={{ marginBottom: 'clamp(0.5rem,1vw,0.75rem)' }}>
                                    <h3
                                        className="font-serif font-medium text-forest group-hover:text-gold transition-colors"
                                        style={{ fontSize: 'clamp(1rem,2vw,1.25rem)' }}
                                    >
                                        {item.name}
                                    </h3>
                                    <span
                                        className="font-serif text-gold ml-2 flex-shrink-0"
                                        style={{ fontSize: 'clamp(0.9rem,1.8vw,1.125rem)' }}
                                    >
                                        {item.price}
                                    </span>
                                </div>
                                <span
                                    className="inline-block bg-cream rounded-full font-sans font-medium text-forest/70 uppercase tracking-wider"
                                    style={{
                                        fontSize: 'clamp(0.6rem,0.9vw,0.75rem)',
                                        padding: 'clamp(0.2rem,0.4vw,0.25rem) clamp(0.5rem,1vw,0.75rem)'
                                    }}
                                >
                                    {item.category}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
