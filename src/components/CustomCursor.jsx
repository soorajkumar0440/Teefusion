import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import './CustomCursor.css';

const CustomCursor = () => {
    const mainRef = useRef(null);
    const followerRef = useRef(null);
    const [isTouchDevice, setIsTouchDevice] = useState(false);

    useEffect(() => {
        // Detect touch devices and skip cursor on mobile
        const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0 || window.matchMedia('(pointer: coarse)').matches;
        setIsTouchDevice(isTouch);
        if (isTouch) return;

        const xMainSetter = gsap.quickSetter(mainRef.current, "x", "px");
        const yMainSetter = gsap.quickSetter(mainRef.current, "y", "px");
        const xFollowerSetter = gsap.quickSetter(followerRef.current, "x", "px");
        const yFollowerSetter = gsap.quickSetter(followerRef.current, "y", "px");

        const moveCursor = (e) => {
            xMainSetter(e.clientX);
            yMainSetter(e.clientY);
            
            gsap.to({}, {
                duration: 0.4,
                onUpdate: () => {
                    xFollowerSetter(e.clientX);
                    yFollowerSetter(e.clientY);
                }
            });
        };

        const handleHover = () => {
            gsap.to(followerRef.current, {
                scale: 1.5,
                backgroundColor: 'rgba(254, 107, 18, 0.1)',
                borderColor: 'rgba(254, 107, 18, 0.5)',
                duration: 0.3
            });
            gsap.to(mainRef.current, {
                scale: 2,
                duration: 0.3
            });
        };

        const handleUnhover = () => {
            gsap.to(followerRef.current, {
                scale: 1,
                backgroundColor: 'transparent',
                borderColor: 'rgba(254, 107, 18, 0.3)',
                duration: 0.3
            });
            gsap.to(mainRef.current, {
                scale: 1,
                duration: 0.3
            });
        };

        window.addEventListener('mousemove', moveCursor);

        // Add hover effects to all buttons and links
        const interactiveElements = document.querySelectorAll('button, a, .interactive');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', handleHover);
            el.addEventListener('mouseleave', handleUnhover);
        });

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            interactiveElements.forEach(el => {
                el.removeEventListener('mouseenter', handleHover);
                el.removeEventListener('mouseleave', handleUnhover);
            });
        };
    }, []);

    // Don't render anything on touch/mobile devices
    if (isTouchDevice) return null;

    return (
        <>
            <div ref={mainRef} className="custom-cursor-main" />
            <div ref={followerRef} className="custom-cursor-follower" />
        </>
    );
};

export default CustomCursor;
