import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Sparkles } from 'lucide-react';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

// Use URL imports for lazy loading instead of bundling
import imgTiger from '../assets/images/ferocious-tiger-head-studio.webp';
import imgVec from '../assets/images/21.webp';
import imgPat from '../assets/images/11.webp';

const Hero = () => {
    const containerRef = useRef(null);
    const tl = useRef(null);
    const [imagesReady, setImagesReady] = useState(false);

    // Preload hero images
    useEffect(() => {
        const sources = [imgTiger, imgVec, imgPat];
        let loaded = 0;
        sources.forEach(src => {
            const img = new Image();
            img.src = src;
            img.onload = img.onerror = () => {
                loaded++;
                if (loaded >= sources.length) setImagesReady(true);
            };
        });
        // Fallback: show images after 1.5s even if not loaded
        const fallback = setTimeout(() => setImagesReady(true), 1500);
        return () => clearTimeout(fallback);
    }, []);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Wait for PageLoader to exit before starting hero animations
            tl.current = gsap.timeline({
                defaults: { ease: 'power4.out', duration: 1 },
                delay: 2 // Start after PageLoader exits (~1.8s + buffer)
            });

            // Initial state — everything hidden
            gsap.set(['.hero-mega-title', '.hero-outline-title', '.hero-subtext', '.hero-cta-wrapper', '.hero-badge', '.hero-stats-bar'], {
                y: 80,
                opacity: 0,
                rotateX: 15
            });

            gsap.set('.hero-float-img', { opacity: 0, y: 50, scale: 0.85 });

            // Smooth entrance animation sequence
            tl.current
                .to('.hero-badge', {
                    y: 0, opacity: 1, rotateX: 0, duration: 0.6
                })
                .to('.hero-title-line', {
                    y: 0,
                    opacity: 1,
                    rotateX: 0,
                    stagger: 0.12,
                    duration: 0.9
                }, "-=0.4")
                .to('.hero-subtext', {
                    y: 0, opacity: 1, rotateX: 0, duration: 0.7
                }, "-=0.6")
                .to('.hero-cta-wrapper', {
                    y: 0, opacity: 1, rotateX: 0, duration: 0.6
                }, "-=0.5")
                .to('.hero-stats-bar', {
                    y: 0, opacity: 1, rotateX: 0, duration: 0.6
                }, "-=0.4")
                .to('.hero-float-img', {
                    opacity: 1, y: 0, scale: 1, stagger: 0.15, duration: 0.8, ease: 'power3.out'
                }, "-=0.6");

            // Subtle continuous float for images (lightweight)
            gsap.utils.toArray('.hero-float-img').forEach((img, i) => {
                gsap.to(img, {
                    y: `${i % 2 === 0 ? '-' : ''}12`,
                    duration: 3.5 + i * 0.5,
                    ease: 'sine.inOut',
                    yoyo: true,
                    repeat: -1,
                    delay: 3 + i * 0.3 // Start after entrance animation
                });
            });

            // Scroll animation for images
            gsap.to('.hero-images-stack', {
                scrollTrigger: {
                    trigger: '.hero-images-side',
                    start: 'top 30%',
                    end: 'bottom top',
                    scrub: 1,
                },
                scale: 0.65,
                opacity: 0,
                y: 50,
                ease: 'none'
            });

        }, containerRef);

        return () => ctx.revert();
    }, []);


    return (
        <section ref={containerRef} className="hero-section min-h-screen flex items-center pt-20">
            {/* Background Effects — simplified */}
            <div className="hero-grid-bg" />
            <div className="hero-glow-orb orb-1" />
            <div className="hero-glow-orb orb-2" />
            <div className="hero-vertical-line" />

            <div className="container mx-auto px-6 md:px-12 relative z-10 w-full max-w-7xl">
                <div className="hero-layout">
                    {/* Left: Text Content */}
                    <div className="hero-text-side">
                        {/* Badge Pill */}
                        <div className="hero-badge" style={{ perspective: '800px' }}>
                            <Sparkles size={14} />
                            <span>Premium Embroidery Forge</span>
                            <div className="hero-badge-dot" />
                        </div>

                        <div className="hero-title-wrapper" style={{ perspective: '800px' }}>
                            <div className="overflow-hidden">
                                <h1 className="hero-outline-title hero-title-line">
                                    INDUSTRIAL
                                </h1>
                            </div>
                            <div className="overflow-hidden">
                                <h1 className="hero-mega-title hero-title-line">
                                    <span className="hero-orange-text">ELITE</span> DESIGN
                                </h1>
                            </div>
                            <div className="overflow-hidden">
                                <h1 className="hero-outline-title hero-title-line text-white/5">
                                    FORGED SOLID.
                                </h1>
                            </div>
                        </div>

                        <div className="flex flex-col gap-8" style={{ perspective: '800px' }}>
                            <div className="hero-subtext border-l-2 border-accent-primary/50 pl-6">
                                We don't just create visuals; we engineer highly optimized brand structures and production-ready assets. Zero clutter, max performance.
                            </div>

                            <div className="hero-cta-wrapper">
                                <button className="hero-cta-btn">
                                    Deploy Project
                                    <ArrowRight className="hero-cta-icon" size={20} />
                                </button>
                            </div>
                        </div>

                        {/* Stats Bar */}
                        <div className="hero-stats-bar" style={{ perspective: '800px' }}>
                            <div className="hero-stat">
                                <span className="hero-stat-num">23+</span>
                                <span className="hero-stat-label">Years Exp</span>
                            </div>
                            <div className="hero-stat-divider" />
                            <div className="hero-stat">
                                <span className="hero-stat-num">500+</span>
                                <span className="hero-stat-label">Projects</span>
                            </div>
                            <div className="hero-stat-divider" />
                            <div className="hero-stat">
                                <span className="hero-stat-num">99%</span>
                                <span className="hero-stat-label">Satisfaction</span>
                            </div>
                        </div>
                    </div>

                    {/* Right: Floating Images */}
                    <div className="hero-images-side">
                        <div className="hero-images-stack">
                            <div className="hero-float-img hero-img-back">
                                <img src={imgPat} alt="Custom Patches" loading="lazy" decoding="async" />
                                <div className="hero-img-tag">Patches</div>
                            </div>
                            <div className="hero-float-img hero-img-mid">
                                <img src={imgVec} alt="Vector Art" loading="lazy" decoding="async" />
                                <div className="hero-img-tag">Vector</div>
                            </div>
                            <div className="hero-float-img hero-img-front">
                                <img src={imgTiger} alt="Digitizing" loading="eager" decoding="async" fetchPriority="high" />
                                <div className="hero-img-tag">Digitizing</div>
                            </div>
                            <div className="hero-img-glow-circle" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Tech Detail */}
            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent-primary/30 to-transparent" />
        </section>
    );
};

export default Hero;
