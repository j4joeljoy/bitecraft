import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const menuItems = [
    { id: 1, name: 'Truffle Mushroom Risotto', category: 'Veg', price: '$24', image: '/assets/dp-1.jpg' },
    { id: 2, name: 'Wagyu Beef Burger', category: 'Non-Veg', price: '$32', image: '/assets/dp-2.jpg' },
    { id: 3, name: 'Burrata Salad', category: 'Veg', price: '$18', image: '/assets/dp-3.jpg' },
    { id: 4, name: 'Lobster Ravioli', category: 'Specials', price: '$38', image: '/assets/dp-1.jpg' },
    { id: 5, name: 'Herb Roasted Chicken', category: 'Non-Veg', price: '$28', image: '/assets/dp-2.jpg' },
    { id: 6, name: 'Vegan Paella', category: 'Specials', price: '$26', image: '/assets/dp-3.jpg' }
];

export default function BiteCraft() {
    const [filter, setFilter] = useState('All');
    const sectionRef = useRef(null);
    const gridRef = useRef(null);

    const filteredItems = filter === 'All' ? menuItems : menuItems.filter(item => item.category === filter);

    useEffect(() => {
        // Scroll reveal for cards
        const cards = gridRef.current.querySelectorAll('.food-card');

        gsap.fromTo(cards,
            { y: 60, opacity: 0 },
            {
                y: 0, opacity: 1,
                duration: 0.8,
                stagger: 0.15,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 60%',
                }
            }
        );
    }, [filter]); // Re-run animation when filter changes

    return (
        <section id="bite-craft" ref={sectionRef} className="py-24 md:py-32 bg-cream text-charcoal relative">
            <div className="max-w-7xl mx-auto px-6">

                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-16">
                    <div>
                        <h2 className="font-serif text-4xl md:text-5xl text-forest mb-4">Bite Craft Food</h2>
                        <p className="font-sans text-charcoal/60 text-lg">Finely crafted gourmet cuisine.</p>
                    </div>

                    {/* Filters */}
                    <div className="flex space-x-4 mt-8 md:mt-0 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
                        {['All', 'Veg', 'Non-Veg', 'Specials'].map(cat => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`whitespace-nowrap px-6 py-2 rounded-full border transition-all magnetic ${filter === cat
                                    ? 'bg-forest text-cream border-forest'
                                    : 'bg-transparent text-forest border-forest/30 hover:border-forest'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Grid */}
                <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredItems.map(item => (
                        <div
                            key={item.id}
                            className="food-card group bg-white rounded-2xl overflow-hidden shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)] transition-all hover:-translate-y-2 hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.15)] cursor-pointer magnetic"
                        >
                            <div className="w-full h-64 overflow-hidden relative">
                                <div
                                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-110"
                                    style={{ backgroundImage: `url(${item.image})` }}
                                ></div>
                            </div>

                            <div className="p-6">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="font-serif text-xl font-medium text-forest group-hover:text-gold transition-colors">{item.name}</h3>
                                    <span className="font-serif text-lg text-gold">{item.price}</span>
                                </div>
                                <span className="inline-block px-3 py-1 bg-cream rounded-full text-xs font-medium text-forest/70 uppercase tracking-wider mt-4">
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
