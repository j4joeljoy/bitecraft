import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { gsap } from 'gsap';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (isOpen) {
            gsap.fromTo('.mobile-link',
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.4, stagger: 0.1, ease: 'power2.out' }
            );
        }
    }, [isOpen]);

    const navLinks = [
        { name: 'HOME',    href: '#' },
        { name: 'PRODUCT', href: '#bite-craft' },
        { name: 'ABOUT',   href: '#about' },
        { name: 'CONTACT', href: '#footer' },
    ];

    return (
        <>
            <nav
                className={`fixed w-full z-[90] transition-all duration-500 ${
                    scrolled
                        ? 'bg-forest/80 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.1)] border-b border-cream/10'
                        : 'bg-transparent'
                }`}
                style={{ paddingTop: 'clamp(0.6rem,1.5vw,1.25rem)', paddingBottom: 'clamp(0.6rem,1.5vw,1.25rem)' }}
            >
                <div
                    className="max-w-7xl mx-auto flex justify-between items-center"
                    style={{ paddingLeft: 'var(--px-page)', paddingRight: 'var(--px-page)' }}
                >
                    {/* Logo */}
                    <div className="flex items-center cursor-pointer z-[100] flex-shrink-0">
                        <img
                            src="./assets/logo-1.png"
                            alt="Bite Craft Logo"
                            className="w-auto object-contain"
                            style={{ height: 'clamp(2.5rem,5vw,5rem)' }}
                            onError={e => {
                                e.target.style.display = 'none';
                                e.target.nextSibling.style.display = 'flex';
                            }}
                        />
                        <div className="hidden flex-col">
                            <span className="font-sans font-black text-xl leading-none text-cream">BITE</span>
                            <span className="font-sans font-black text-xl leading-none text-cream">CRAFT</span>
                        </div>
                    </div>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex flex-1 justify-center items-center">
                        <div className="flex" style={{ gap: 'clamp(2rem,4vw,5rem)' }}>
                            {navLinks.map(link => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className="relative group font-sans font-bold tracking-[0.15em] text-cream hover:text-gold transition-colors uppercase py-2"
                                    style={{ fontSize: 'clamp(0.65rem,1vw,0.8rem)' }}
                                >
                                    {link.name}
                                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gold transform scale-x-0 origin-left transition-transform duration-300 ease-out group-hover:scale-x-100" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* CTA */}
                    <div className="hidden md:flex items-center flex-shrink-0">
                        <button
                            className="font-sans font-bold tracking-widest uppercase text-forest bg-cream rounded-full hover:bg-gold transition-colors shadow-lg whitespace-nowrap"
                            style={{
                                fontSize: 'clamp(0.6rem,0.9vw,0.75rem)',
                                padding: 'clamp(0.4rem,0.8vw,0.75rem) clamp(1rem,2vw,1.5rem)'
                            }}
                        >
                            Reserve
                        </button>
                    </div>

                    {/* Mobile hamburger */}
                    <button
                        className="md:hidden text-cream z-[100] hover:text-gold transition-colors"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Toggle menu"
                        style={{ padding: 'clamp(0.25rem,0.5vw,0.5rem)' }}
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <div
                className={`fixed inset-0 bg-forest z-[85] flex flex-col items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
                    isOpen ? 'translate-y-0' : '-translate-y-full'
                }`}
            >
                <div className="flex flex-col text-center" style={{ gap: 'clamp(1.5rem,4vw,2.5rem)' }}>
                    {navLinks.map(link => (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={() => setIsOpen(false)}
                            className="mobile-link font-sans font-bold tracking-widest uppercase text-cream hover:text-gold transition-colors"
                            style={{ fontSize: 'clamp(1.5rem,5vw,2.25rem)' }}
                        >
                            {link.name}
                        </a>
                    ))}
                </div>
            </div>
        </>
    );
}
