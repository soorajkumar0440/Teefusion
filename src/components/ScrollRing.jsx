import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ScrollRing.css';

gsap.registerPlugin(ScrollTrigger);

const ScrollRing = () => {
    const wrapperRef = useRef(null);
    const circleRef = useRef(null);

    useEffect(() => {
        const wrapper = wrapperRef.current;
        const circle = circleRef.current;
        if (!wrapper || !circle) return;

        const ctx = gsap.context(() => {
            // Get total length of the SVG circle path
            const length = circle.getTotalLength();
            gsap.set(circle, { strokeDasharray: length, strokeDashoffset: length });

            // Visibility toggle: firmly hide in hero, fade in after
            ScrollTrigger.create({
                trigger: document.body,
                start: "100vh top",
                end: "bottom bottom",
                onEnter: () => gsap.to(wrapper, { autoAlpha: 1, duration: 0.8 }),
                onLeaveBack: () => gsap.to(wrapper, { autoAlpha: 0, duration: 0.5 }),
            });

            // Draw the SVG ring over the course of the scroll
            gsap.to(circle, {
                scrollTrigger: {
                    trigger: document.body,
                    start: "100vh top", // Starts drawing right after the hero section
                    end: "bottom bottom",
                    scrub: 1 // Ties drawing speed to scroll speed
                },
                strokeDashoffset: 0,
                ease: "none"
            });
            
            // Gently rotate the whole ring while scrolling (parallax)
            gsap.to(wrapper, {
                scrollTrigger: {
                    trigger: document.body,
                    start: "top top",
                    end: "bottom bottom",
                    scrub: 1.5
                },
                rotationZ: 180,
                ease: "none"
            });

        }, wrapperRef);

        return () => ctx.revert();
    }, []);

    return (
        <div className="scroll-ring-wrapper" ref={wrapperRef}>
            {/* SVG Ring background */}
            <svg className="scroll-ring-svg" viewBox="0 0 100 100">
                {/* A faint background track for the ring */}
                <circle 
                    cx="50" cy="50" r="48" 
                    fill="none" 
                    className="scroll-ring-track"
                    vectorEffect="non-scaling-stroke" 
                />
                {/* The animated drawing ring */}
                <circle 
                    ref={circleRef}
                    cx="50" cy="50" r="48" 
                    fill="none" 
                    className="scroll-ring-path"
                    vectorEffect="non-scaling-stroke" 
                />
            </svg>
        </div>
    );
};

export default ScrollRing;
