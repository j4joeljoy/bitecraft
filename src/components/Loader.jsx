import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function Loader({ onComplete }) {
    const containerRef = useRef(null);
    const logoContainerRef = useRef(null);
    const logoRef = useRef(null);
    const bgRef = useRef(null);
    const progressRef = useRef(null);
    const text1Ref = useRef(null);
    const text2Ref = useRef(null);
    const whiteScreenRef = useRef(null);

    useEffect(() => {
        // Prepare initial state for the white screen
        gsap.set(whiteScreenRef.current, { yPercent: 100 });

        const tl = gsap.timeline({
            onComplete: () => {
                if (onComplete) onComplete();
            }
        });

        // Intro animation
        tl.fromTo(logoRef.current,
            { scale: 0.8, opacity: 0, rotation: -5 },
            { scale: 1, opacity: 1, rotation: 0, duration: 1.5, ease: 'elastic.out(1, 0.7)' }
        )
            // Simulate loading progress
            .fromTo(progressRef.current,
                { scaleX: 0 },
                { scaleX: 1, duration: 1.5, ease: 'power2.inOut' },
                '-=1'
            )
            // Outro logo & progress
            .to(logoContainerRef.current, {
                opacity: 0,
                y: -50,
                duration: 0.8,
                ease: 'power2.in'
            }, '+=0.2')

            // Bring in the white/cream screen over the forest background
            .to(whiteScreenRef.current, {
                yPercent: 0,
                duration: 0.8,
                ease: 'power4.inOut'
            }, '-=0.4')

            // Animate Text 1 (Snappy)
            .fromTo(text1Ref.current,
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
            )
            .to(text1Ref.current, {
                opacity: 0, y: -20, duration: 0.4, ease: 'power2.in'
            }, '+=0.4') // Fast hold

            // Animate Text 2 (Snappy)
            .fromTo(text2Ref.current,
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
            )
            .to(text2Ref.current, {
                opacity: 0, y: -20, duration: 0.4, ease: 'power2.in'
            }, '+=0.2') // Almost no hold on the last text

            // Final curtain raise to reveal actual homepage
            .to(whiteScreenRef.current, {
                yPercent: -80,
                duration: 0.4,
                ease: 'power4.inOut'
            }, '-=0.2') // Match the fade out of the last text
            // Hide the background as well
            .to(bgRef.current, {
                yPercent: -100,
                duration: 0.2,
                ease: 'power4.inOut'
            }, '<');

    }, [onComplete]);

    return (
        <div ref={containerRef} className="fixed inset-0 z-[100] flex flex-col items-center justify-center pointer-events-none overflow-hidden">
            {/* Dark Forest Background */}
            <div ref={bgRef} className="absolute inset-0 bg-forest w-full h-full"></div>

            {/* White/Cream Premium Screen that slides in */}
            <div ref={whiteScreenRef} className="absolute inset-0 bg-cream w-full h-full flex items-center justify-center z-20">
                {/* Premium Text Container */}
                <div className="relative text-center px-6 w-full flex items-center justify-center">
                    <h2 ref={text1Ref} className="absolute font-serif text-3xl md:text-5xl text-forest font-light tracking-wide opacity-0">
                        Curating The <span className="italic text-gold">Extraordinary</span>
                    </h2>
                    <h2 ref={text2Ref} className="absolute font-sans font-black uppercase text-xl md:text-3xl tracking-[0.3em] text-forest opacity-0 w-full text-center">
                        Bite Craft <span className="text-gold font-serif italic mx-2 normal-case font-normal">&</span> Daily Cup
                    </h2>
                </div>
            </div>

            {/* Logo Container */}
            <div ref={logoContainerRef} className="relative z-10 flex flex-col items-center">
                <img
                    ref={logoRef}
                    src="./assets/logo-1.png"
                    alt="Bite Craft Loading"
                    className="h-32 md:h-48 w-auto object-contain mb-8 drop-shadow-2xl"
                />

                {/* Minimalist Progress Bar */}
                <div className="w-48 h-[2px] bg-cream/20 rounded-full overflow-hidden">
                    <div
                        ref={progressRef}
                        className="h-full bg-gold origin-left"
                    ></div>
                </div>
            </div>
        </div>
    );
}
