import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ScrollEffects.css';

gsap.registerPlugin(ScrollTrigger);

const ScrollEffects = () => {
    const ringRef = useRef(null);

    useEffect(() => {
        const wrapper = ringRef.current;
        if (!wrapper) return;

        const ctx = gsap.context(() => {
            // Visibility toggle: firmly hide in hero (top 100vh), show afterwards slowly
            ScrollTrigger.create({
                trigger: document.body,
                start: "100vh top",
                end: "bottom bottom",
                onEnter: () => gsap.to(wrapper, { autoAlpha: 1, duration: 2, ease: 'power2.out' }),
                onLeaveBack: () => gsap.to(wrapper, { autoAlpha: 0, duration: 0.5 }),
            });

            // Very gentle scroll translation so it's not distracting
            gsap.to(wrapper, {
                scrollTrigger: {
                    trigger: document.body,
                    start: "top top",
                    end: "bottom bottom",
                    scrub: 1.5
                },
                y: 250, // Gentle parallax movement downwards
                rotation: 90, // Very slow rotation
                ease: "none"
            });
        }, ringRef);

        return () => ctx.revert();
    }, []);

    return (
        <div className="scroll-ring-wrapper" ref={ringRef}>
            <div className="scroll-ring-system">
                <div className="ring-light ring-outer"></div>
                <div className="ring-light ring-inner"></div>
            </div>
        </div>
    );
};

export default ScrollEffects;
