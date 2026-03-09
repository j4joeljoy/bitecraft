import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { gsap } from 'gsap';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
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
        { name: 'HOME', href: '#' },
        { name: 'PRODUCT', href: '#bite-craft' },
        { name: 'ABOUT', href: '#about' },
        { name: 'CONTACT', href: '#footer' }
    ];

    return (
        <>
            <nav className={`fixed w-full z-[90] transition-all duration-500 ${scrolled ? 'py-3 bg-forest/80 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.1)] border-b border-cream/10' : 'py-5 bg-transparent'}`}>
                <div className="max-w-7xl mx-auto px-6 flex justify-between items-center h-20 md:h-24">

                    {/* Logo Container pushed to absolute top left */}
                    <div className="flex items-center magnetic cursor-pointer z-[100] mt-2 ml-[-1.5rem] md:ml-[-2rem] lg:ml-[-8rem] xl:ml-[-17rem]">
                        <img
                            src="/assets/logo-1.png"
                            alt="Bite Craft Logo"
                            className="h-16 md:h-20 lg:h-24 w-auto object-contain"
                            onError={(e) => {
                                // Fallback if logo fails
                                e.target.style.display = 'none';
                                e.target.nextSibling.style.display = 'flex';
                            }}
                        />
                        {/* Fallback Text-based logo */}
                        <div className="hidden flex-col">
                            <span className="font-sans font-black text-xl leading-none text-cream">YOUR</span>
                            <span className="font-sans font-black text-xl leading-none text-cream">LOGO</span>
                        </div>
                    </div>

                    {/* Desktop Nav centered - updated to match the larger, bolder image style */}
                    <div className="hidden md:flex flex-1 justify-center items-center ml-10">
                        <div className="flex space-x-12 lg:space-x-20">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className="relative group font-sans text-[13px] lg:text-[15px] font-bold tracking-[0.15em] text-cream hover:text-gold transition-colors uppercase magnetic py-2"
                                >
                                    {link.name}
                                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gold transform scale-x-0 origin-left transition-transform duration-300 ease-out group-hover:scale-x-100"></span>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Right Side CTA & Desktop Extras */}
                    <div className="hidden md:flex items-center space-x-6">
                        <button className="magnetic font-sans text-xs font-bold tracking-widest uppercase text-forest bg-cream px-6 py-3 rounded-full hover:bg-gold transition-colors shadow-lg">
                            Reserve
                        </button>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        className="md:hidden text-cream z-[100] relative magnetic hover:text-gold transition-colors"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu */}
            <div
                className={`fixed inset-0 bg-forest z-[85] flex flex-col items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${isOpen ? 'translate-y-0' : '-translate-y-full'}`}
            >
                <div className="flex flex-col space-y-8 text-center">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={() => setIsOpen(false)}
                            className="mobile-link text-3xl font-sans font-bold tracking-widest uppercase text-cream hover:text-gold transition-colors"
                        >
                            {link.name}
                        </a>
                    ))}
                </div>
            </div>
        </>
    );
}
