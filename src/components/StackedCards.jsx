import React, { useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import './StackedCards.css';

gsap.registerPlugin(Flip);

import imgEmb from '../assets/images/28731441_bald_eagle_holding_blank_banner_vector.webp';
import imgVec from '../assets/images/27617339_cute_cat_head_vector_logo.webp';
import imgDigital from '../assets/images/ferocious-tiger-head-studio.webp';
import imgPat from '../assets/images/lion.webp';
import imgLion from '../assets/images/13381528_1608.m00.i125.n006.P.c25.70254472 Chinese dragon vector illustration.webp';

const initialImages = [imgEmb, imgPat, imgVec, imgLion, imgDigital,];

const StackedCards = () => {
    const sliderRef = useRef(null);
    const isAnimating = useRef(false);

    const moveCard = useCallback(() => {
        const slider = sliderRef.current;
        if (!slider || isAnimating.current) return;

        isAnimating.current = true;

        // Capture current state of all items
        const state = Flip.getState('.stack-item');

        // Get the last child and move it to front
        const lastItem = slider.querySelector('.stack-item:last-child');
        if (!lastItem) return;

        // Hide last item, create clone at beginning, remove original
        lastItem.style.display = 'none';
        const newItem = document.createElement('img');
        newItem.className = lastItem.className;
        newItem.src = lastItem.src;
        newItem.alt = lastItem.alt;
        slider.insertBefore(newItem, slider.firstChild);

        // Animate with Flip
        Flip.from(state, {
            targets: '.stack-item',
            ease: 'sine.inOut',
            duration: 0.6,
            absolute: true,
            onEnter: (elements) => {
                return gsap.from(elements, {
                    duration: 0.3,
                    yPercent: 20,
                    opacity: 0,
                    ease: 'expo.out',
                });
            },
            onLeave: (elements) => {
                return gsap.to(elements, {
                    duration: 0.3,
                    yPercent: 5,
                    xPercent: -5,
                    transformOrigin: 'bottom left',
                    opacity: 0,
                    ease: 'expo.out',
                    onComplete() {
                        elements.forEach((el) => {
                            if (el.parentNode === slider) {
                                slider.removeChild(el);
                            }
                        });
                    },
                });
            },
            onComplete: () => {
                isAnimating.current = false;
            },
        });
    }, []);

    // Click handler on the section
    const handleClick = useCallback(() => {
        moveCard();
    }, [moveCard]);

    return (
        <section className="stacked-cards-section" onClick={handleClick}>
            {/* Background heading */}
            <div className="sc-bg-heading">SHOWCASE</div>

            {/* Background glow */}
            <div className="sc-bg-glow" />
            <div className="sc-grid-bg" />

            <div className="sc-content-wrapper">
                {/* Header */}
                <div className="sc-header">
                    <span className="sc-label">
                        <span className="sc-label-dot glow-orange" />
                        Visual Gallery
                    </span>
                    <h2 className="sc-title">
                        INTERACTIVE <span className="sc-accent text-gradient-orange">SHOWCASE</span>
                    </h2>
                    <p className="sc-desc">Click anywhere to shuffle the deck</p>
                </div>

                {/* Stacked Cards Slider */}
                <div className="slider" ref={sliderRef}>
                    {initialImages.map((src, index) => (
                        <img
                            key={index}
                            className={`item stack-item`}
                            src={src}
                            data-flip-id={`card-${index}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default StackedCards;
