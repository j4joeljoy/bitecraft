import React from 'react';
import { Instagram, Facebook, Twitter, Phone } from 'lucide-react';

export default function Footer() {
    return (
        <footer id="footer" className="bg-forest text-cream pt-24 pb-12 relative overflow-hidden border-t border-gold/10">

            {/* Top Minimalist CTA */}
            <div className="max-w-7xl mx-auto px-6 mb-20 text-center relative z-10">
                <span className="font-sans text-xs tracking-[0.3em] text-gold uppercase font-bold mb-4 block">Stay Connected</span>
                <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-cream tracking-tight mb-8">
                    Craving The <br className="md:hidden" />
                    <span className="italic font-light text-gold">Extraordinary?</span>
                </h2>
                <div className="flex justify-center">
                    <div className="flex items-center border border-cream/20 rounded-full p-1 bg-cream/5 backdrop-blur-md w-full max-w-md hover:border-gold/50 transition-colors">
                        <input
                            type="email"
                            placeholder="Your email address"
                            className="bg-transparent text-sm w-full outline-none px-6 text-cream placeholder-cream/40"
                        />
                        <button className="bg-gold text-forest font-bold text-xs uppercase tracking-widest px-6 py-3 rounded-full hover:bg-cream transition-colors">
                            Subscribe
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 border-t border-cream/10 pt-16">

                    {/* Branding */}
                    <div className="md:col-span-5 lg:col-span-4 pr-8">
                        <img src="/assets/logo-1.png" alt="Bite Craft Logo" className="h-16 w-auto mb-6 opacity-90" />
                        <p className="text-cream/60 font-sans text-sm font-light leading-relaxed mb-8 max-w-[280px]">
                            Premium gourmet food delivery and artisan tea & coffee, seamlessly unified under one luxury ecosystem.
                        </p>
                        <div className="flex space-x-3">
                            <a href="#" className="w-10 h-10 rounded-full border border-cream/20 flex items-center justify-center hover:bg-gold hover:border-gold hover:text-forest transition-all"><Instagram size={16} /></a>
                            <a href="#" className="w-10 h-10 rounded-full border border-cream/20 flex items-center justify-center hover:bg-gold hover:border-gold hover:text-forest transition-all"><Facebook size={16} /></a>
                            <a href="#" className="w-10 h-10 rounded-full border border-cream/20 flex items-center justify-center hover:bg-gold hover:border-gold hover:text-forest transition-all"><Twitter size={16} /></a>
                        </div>
                    </div>

                    {/* Links */}
                    <div className="md:col-span-4 lg:col-span-3 lg:col-start-6">
                        <h3 className="text-gold font-sans font-bold text-xs tracking-widest uppercase mb-6">Menu & Story</h3>
                        <ul className="space-y-4 font-light text-sm text-cream/70">
                            <li><a href="#about" className="hover:text-gold transition-colors inline-block relative group">Our Origins<span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gold transition-all group-hover:w-full"></span></a></li>
                            <li><a href="#bite-craft" className="hover:text-gold transition-colors inline-block relative group">Bite Craft Gourmet<span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gold transition-all group-hover:w-full"></span></a></li>
                            <li><a href="#daily-cup" className="hover:text-gold transition-colors inline-block relative group">Daily Cup Brews<span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gold transition-all group-hover:w-full"></span></a></li>
                            <li><a href="#experience" className="hover:text-gold transition-colors inline-block relative group">Digital Kitchen<span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gold transition-all group-hover:w-full"></span></a></li>
                        </ul>
                    </div>

                    {/* Contact & Order */}
                    <div className="md:col-span-3 lg:col-span-3">
                        <h3 className="text-gold font-sans font-bold text-xs tracking-widest uppercase mb-6">Contact</h3>
                        <p className="text-cream/70 font-light text-sm mb-6">
                            Ready to experience culinary excellence?
                        </p>
                        <a
                            href="https://wa.me/1234567890"
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center space-x-2 bg-gradient-to-r from-[#25D366] to-[#1DA851] text-white px-5 py-3 rounded-full font-bold text-sm hover:shadow-[0_0_20px_rgba(37,211,102,0.4)] transition-all"
                        >
                            <Phone size={16} />
                            <span>WhatsApp Order</span>
                        </a>
                    </div>

                </div>

                {/* Copyright */}
                <div className="mt-16 pt-8 border-t border-cream/5 flex flex-col md:flex-row justify-between items-center text-xs text-cream/40 font-light">
                    <p>&copy; {new Date().getFullYear()} Bite Craft & Daily Cup. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-cream transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-cream transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>

            {/* Subtle decorative elements */}
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[100px] pointer-events-none translate-x-1/2 translate-y-1/2"></div>
        </footer>
    );
}
