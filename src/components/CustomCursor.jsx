import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function CustomCursor() {
    const cursorRef = useRef(null);
    const followerRef = useRef(null);

    useEffect(() => {
        // Only initialize custom cursor on devices that support hover (not touch)
        if (window.matchMedia('(pointer: coarse)').matches) return;

        // Follow cursor
        const handleMouseMove = (e) => {
            gsap.to(cursorRef.current, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.1,
                ease: 'power2.out'
            });

            gsap.to(followerRef.current, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.5,
                ease: 'power2.out'
            });
        };

        // Magnetic and scale effect on links/buttons
        const handleMouseEnter = () => {
            gsap.to(followerRef.current, {
                scale: 1.5,
                backgroundColor: 'rgba(198, 167, 94, 0.2)', // gold transparent
                border: '1px solid #C6A75E',
                duration: 0.3
            });
            gsap.to(cursorRef.current, {
                opacity: 0,
                duration: 0.1
            });
        };

        const handleMouseLeave = () => {
            gsap.to(followerRef.current, {
                scale: 1,
                backgroundColor: 'transparent',
                border: '1px solid rgba(198, 167, 94, 0.5)',
                duration: 0.3
            });
            gsap.to(cursorRef.current, {
                opacity: 1,
                duration: 0.1
            });
        };

        window.addEventListener('mousemove', handleMouseMove);

        // Add listeners to interactive elements
        const interactiveElements = document.querySelectorAll('a, button, .magnetic');
        interactiveElements.forEach((el) => {
            el.addEventListener('mouseenter', handleMouseEnter);
            el.addEventListener('mouseleave', handleMouseLeave);
        });

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            interactiveElements.forEach((el) => {
                el.removeEventListener('mouseenter', handleMouseEnter);
                el.removeEventListener('mouseleave', handleMouseLeave);
            });
        };
    }, []);

    return (
        <>
            <div
                ref={cursorRef}
                className="fixed top-0 left-0 w-2 h-2 bg-gold rounded-full pointer-events-none z-[9999] mix-blend-difference hidden md:block"
                style={{ transform: 'translate(-50%, -50%)' }}
            ></div>
            <div
                ref={followerRef}
                className="fixed top-0 left-0 w-8 h-8 rounded-full pointer-events-none z-[9998] mix-blend-difference border hidden md:block transition-colors"
                style={{ transform: 'translate(-50%, -50%)', borderColor: 'rgba(198, 167, 94, 0.5)' }}
            ></div>
        </>
    );
}
