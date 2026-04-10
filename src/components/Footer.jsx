import React from 'react';
import { Instagram, Facebook, Twitter, Phone } from 'lucide-react';

export default function Footer() {
    return (
        <footer
            id="footer"
            className="bg-forest text-cream relative overflow-hidden border-t border-gold/10"
            style={{ padding: 'var(--space-section) var(--px-page) clamp(2rem,4vw,3rem)' }}
        >
            {/* Top CTA */}
            <div className="max-w-7xl mx-auto text-center relative z-10" style={{ marginBottom: 'clamp(3rem,6vw,5rem)' }}>
                <span className="fluid-label font-sans tracking-[0.3em] text-gold uppercase font-bold block" style={{ marginBottom: '1rem' }}>
                    Stay Connected
                </span>
                <h2
                    className="font-serif text-cream tracking-tight"
                    style={{ fontSize: 'clamp(1.8rem,5vw,3.5rem)', marginBottom: 'clamp(1.5rem,3vw,2rem)' }}
                >
                    Craving The{' '}
                    <span className="italic font-light text-gold">Extraordinary?</span>
                </h2>

                {/* Email bar */}
                <div className="flex justify-center">
                    <div
                        className="flex flex-col sm:flex-row items-stretch sm:items-center border border-cream/20 bg-cream/5 backdrop-blur-md w-full max-w-md hover:border-gold/50 transition-colors overflow-hidden"
                        style={{
                            borderRadius: 'clamp(0.75rem,2vw,9999px)',
                            padding: 'clamp(0.2rem,0.5vw,0.25rem)',
                            gap: 'clamp(0.25rem,0.5vw,0.35rem)'
                        }}
                    >
                        <input
                            type="email"
                            placeholder="Your email address"
                            className="bg-transparent outline-none text-cream placeholder-cream/40 flex-1"
                            style={{
                                fontSize: 'clamp(0.75rem,1.2vw,0.875rem)',
                                padding: 'clamp(0.5rem,1vw,0.75rem) clamp(0.75rem,2vw,1.5rem)'
                            }}
                        />
                        <button
                            className="bg-gold text-forest font-bold uppercase tracking-widest hover:bg-cream transition-colors flex-shrink-0 rounded-full"
                            style={{
                                fontSize: 'clamp(0.6rem,0.9vw,0.75rem)',
                                padding: 'clamp(0.5rem,1vw,0.75rem) clamp(0.75rem,2vw,1.5rem)'
                            }}
                        >
                            Subscribe
                        </button>
                    </div>
                </div>
            </div>

            {/* Main grid */}
            <div className="max-w-7xl mx-auto relative z-10">
                <div
                    className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 border-t border-cream/10"
                    style={{ paddingTop: 'clamp(2rem,4vw,4rem)', gap: 'clamp(2rem,4vw,3rem)' }}
                >
                    {/* Brand */}
                    <div className="sm:col-span-2 md:col-span-5 lg:col-span-4">
                        <img src="./assets/logo-1.png" alt="Bite Craft Logo" className="w-auto opacity-90" style={{ height: 'clamp(2.5rem,5vw,3.5rem)', marginBottom: 'clamp(1rem,2vw,1.5rem)' }} />
                        <p
                            className="font-sans font-light text-cream/60 leading-relaxed"
                            style={{ fontSize: 'clamp(0.75rem,1.2vw,0.875rem)', maxWidth: '17rem', marginBottom: 'clamp(1.5rem,3vw,2rem)' }}
                        >
                            Premium gourmet food delivery and artisan tea &amp; coffee, seamlessly unified under one luxury ecosystem.
                        </p>
                        <div className="flex gap-2">
                            {[Instagram, Facebook, Twitter].map((Icon, i) => (
                                <a
                                    key={i}
                                    href="#"
                                    className="rounded-full border border-cream/20 flex items-center justify-center hover:bg-gold hover:border-gold hover:text-forest transition-all"
                                    style={{ width: 'clamp(2rem,3.5vw,2.5rem)', height: 'clamp(2rem,3.5vw,2.5rem)' }}
                                >
                                    <Icon size={14} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    <div className="md:col-span-4 lg:col-span-3 lg:col-start-6">
                        <h3
                            className="font-sans font-bold uppercase tracking-widest text-gold"
                            style={{ fontSize: 'clamp(0.6rem,0.9vw,0.75rem)', marginBottom: 'clamp(1rem,2vw,1.5rem)' }}
                        >
                            Menu &amp; Story
                        </h3>
                        <ul className="space-y-3 font-sans font-light text-cream/70" style={{ fontSize: 'clamp(0.75rem,1.2vw,0.875rem)' }}>
                            {[['#about','Our Origins'],['#bite-craft','Bite Craft Gourmet'],['#daily-cup','Daily Cup Brews']].map(([href, label]) => (
                                <li key={href}>
                                    <a href={href} className="hover:text-gold transition-colors inline-block relative group">
                                        {label}
                                        <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gold transition-all group-hover:w-full" />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="md:col-span-3">
                        <h3
                            className="font-sans font-bold uppercase tracking-widest text-gold"
                            style={{ fontSize: 'clamp(0.6rem,0.9vw,0.75rem)', marginBottom: 'clamp(1rem,2vw,1.5rem)' }}
                        >
                            Contact
                        </h3>
                        <p
                            className="font-sans font-light text-cream/70"
                            style={{ fontSize: 'clamp(0.75rem,1.2vw,0.875rem)', marginBottom: 'clamp(1rem,2vw,1.5rem)' }}
                        >
                            Ready to experience culinary excellence?
                        </p>
                        <a
                            href="https://wa.me/1234567890"
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 bg-gradient-to-r from-[#25D366] to-[#1DA851] text-white rounded-full font-bold hover:shadow-[0_0_20px_rgba(37,211,102,0.4)] transition-all"
                            style={{
                                fontSize: 'clamp(0.7rem,1.1vw,0.875rem)',
                                padding: 'clamp(0.5rem,1vw,0.75rem) clamp(1rem,2vw,1.25rem)'
                            }}
                        >
                            <Phone size={14} />
                            <span>WhatsApp Order</span>
                        </a>
                    </div>
                </div>

                {/* Copyright */}
                <div
                    className="flex flex-col sm:flex-row justify-between items-center border-t border-cream/5 text-cream/40 font-sans font-light gap-3 sm:gap-0"
                    style={{
                        marginTop: 'clamp(2rem,4vw,4rem)',
                        paddingTop: 'clamp(1rem,2vw,2rem)',
                        fontSize: 'clamp(0.625rem,1vw,0.75rem)'
                    }}
                >
                    <p>&copy; {new Date().getFullYear()} Bite Craft &amp; Daily Cup. All rights reserved.</p>
                    <div className="flex gap-5">
                        <a href="#" className="hover:text-cream transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-cream transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>

            {/* Glow */}
            <div className="absolute bottom-0 right-0 w-[30vw] max-w-[500px] aspect-square bg-gold/5 rounded-full blur-[100px] pointer-events-none translate-x-1/2 translate-y-1/2" />
        </footer>
    );
}
