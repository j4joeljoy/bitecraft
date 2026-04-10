import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';

// Components
import Loader from './components/Loader';
import CustomCursor from './components/CustomCursor';
import GrainOverlay from './components/GrainOverlay';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Sections
import Hero from './sections/Hero';
import About from './sections/About';
import BiteCraft from './sections/BiteCraft';
import DailyCup from './sections/DailyCup';
import Experience from './sections/Experience';
import Gallery from './sections/Gallery';

function App() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Detect if it's a touch device
        const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

        // Lenis Smooth Scroll Setup for MAXIMUM smoothness
        const lenis = new Lenis({
            lerp: 0.07, // Smooth but not too floaty on mobile
            smoothWheel: true,
            wheelMultiplier: 1,
            smoothTouch: false, // Disable on mobile – native scroll is smoother on iOS/Android
            touchMultiplier: 2,
            infinite: false,
        });

        // Add smooth scroll for anchor links
        const handleBodyClick = (e) => {
            const anchor = e.target.closest('a');
            if (!anchor) return;
            const href = anchor.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                if (href === '#') {
                    lenis.scrollTo(0, { duration: 1.5 });
                } else {
                    lenis.scrollTo(href, { offset: -80, duration: 1.5 });
                }
            }
        };

        document.body.addEventListener('click', handleBodyClick);

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }
        const rafId = requestAnimationFrame(raf);

        return () => {
            document.body.removeEventListener('click', handleBodyClick);
            cancelAnimationFrame(rafId);
            lenis.destroy();
        };
    }, []);

    return (
        <>
            <GrainOverlay />
            <CustomCursor />

            {loading && <Loader onComplete={() => setLoading(false)} />}

            <div className={`transition-opacity duration-1000 ${loading ? 'opacity-0' : 'opacity-100'}`}>
                <Navbar />
                <main>
                    <Hero />
                    <About />
                    <BiteCraft />
                    <DailyCup />
                    <Experience />
                    <Gallery />
                </main>
                <Footer />
            </div>
        </>
    );
}

export default App;
