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
        // Lenis Smooth Scroll Setup for MAXIMUM smoothness
        const lenis = new Lenis({
            lerp: 0.05, // The lower the value, the smoother/floatier the scroll (default is ~0.1)
            smoothWheel: true,
            wheelMultiplier: 1,
            smoothTouch: true, // Enable on mobile touch devices
            touchMultiplier: 2,
        });

        // Add smooth scroll for anchor links
        const handleAnchorClick = (e) => {
            const target = e.currentTarget;
            const href = target.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                if (href === '#') {
                    lenis.scrollTo(0, { duration: 1.5 });
                } else {
                    lenis.scrollTo(href, { offset: -80, duration: 1.5 });
                }
            }
        };

        // Use event delegation on document body to catch all anchor links, even dynamically added ones (like mobile menu)
        document.body.addEventListener('click', function (e) {
            const anchor = e.target.closest('a');
            if (anchor) handleAnchorClick({ currentTarget: anchor, preventDefault: () => e.preventDefault() });
        });

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);

        return () => lenis.destroy();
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
