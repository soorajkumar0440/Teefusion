import React, { useEffect, useRef, useMemo } from 'react';
import gsap from 'gsap';
import './FreightTrain.css';

// Local Assets
import imgEmb from '../assets/images/33001964_11c.webp';
import imgVec from '../assets/images/27230689_4.webp';
import imgPat from '../assets/images/11760301_21310607.webp';
import imgStreet from '../assets/images/12.webp';
import imgDigital from '../assets/images/7.webp';
import imgLogo1 from '../assets/images/27846824_2.webp';
import imgLogo2 from '../assets/images/27846844_6.webp';
import imgLogo3 from '../assets/images/49682197_9267113.webp';

const FreightTrain = () => {
    const trackRef = useRef(null);

    const carItems = useMemo(() => [
        { img: imgEmb, name: 'Custom Embroidery', type: 'Classic', price: '$22', desc: 'Precision stitched logos perfect for corporate apparel.' },
        { img: imgVec, name: 'Vector Art', type: 'Precision', price: '$25', desc: 'Flawless line art ready for large scale screen printing.' },
        { img: imgPat, name: 'Layered Applique', type: 'Layered', price: '$30', desc: 'Fabric layering for a unique, heavy tactile experience.' },
        { img: imgStreet, name: 'Streetwear Graphic', type: 'Aggressive', price: '$45', desc: 'Bold, heavy designs optimized for modern streetwear.' },
        { img: imgDigital, name: 'Digitized Emblem', type: 'Premium', price: '$35', desc: 'High-density emblem digitizing for a distinguished look.' },
        { img: imgLogo1, name: 'Brand Mark', type: 'Identity', price: '$20', desc: 'Sharp brand marks perfectly translated to embroidery.' },
        { img: imgLogo2, name: 'Vintage Patch', type: 'Distressed', price: '$15', desc: 'Weathered and distressed logo recreation.' },
        { img: imgLogo3, name: '3D Puff Logo', type: 'Embossed', price: '$35', desc: 'Deep, raised 3D puff designed to stand out on caps.' }
    ], []);

    useEffect(() => {
        const setupMarquee = (track) => {
            if (!track) return;

            const setWidth = track.scrollWidth / 3;

            gsap.set(track, { x: 0 });
            gsap.to(track, {
                x: -setWidth,
                duration: 50,
                ease: "none",
                repeat: -1
            });
        };

        const timeout = setTimeout(() => {
            setupMarquee(trackRef.current);
        }, 100);

        return () => {
            clearTimeout(timeout);
            if (trackRef.current) gsap.killTweensOf(trackRef.current);
        };
    }, []);

    const renderTrackSet = (items) => {
        return items.map((item, i) => (
            <div key={i} className="car-block group">
                <div className="car-inner">
                    <img src={item.img} alt="Freight Car" className="car-img" />
                    <div className="car-overlay" />

                    {/* Technical HUD */}
                    <div className="car-hud">
                        <span className="hud-code">TF-Asset-{100 + i}</span>
                    </div>

                    {/* Dynamic Hover Content */}
                    <div className="car-hover-content">
                        <p className="car-label text-accent-primary text-[8px] font-bold uppercase tracking-[0.2em] mb-1">{item.type}</p>
                        <h4 className="car-name text-base font-black uppercase text-white group-hover:text-accent-primary transition-colors leading-none">{item.name}</h4>
                        <div className="car-details">
                            <p className="text-text-secondary text-[10px] sm:text-xs mb-2 leading-relaxed mt-1">{item.desc}</p>
                            <div className="flex items-center justify-between border-t border-white/10 pt-2">
                                <span className="text-[8px] uppercase font-bold tracking-widest text-[#888]">Starting at</span>
                                <span className="text-base font-black text-white group-hover:text-accent-primary transition-colors">{item.price}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        ));
    };

    return (
        <section className="freight-train-section overflow-hidden relative bg-black py-8">
            <div className="industrial-bg" />

            <div className="container mx-auto px-6 mb-6 relative z-10">
                <div className="flex flex-col items-center text-center">
                    <h2 className="text-xs font-bold text-[#fe6b12] tracking-[1em] uppercase mb-4 opacity-60">Moving Assets</h2>
                    <h3 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none text-white max-w-4xl">
                        The Freight <span className="text-[#fe6b12] text-glow">Train</span>
                    </h3>
                </div>
            </div>

            <div className="train-tracks relative z-10">
                <div className="track-container">
                    <div ref={trackRef} className="track-line gap-4">
                        {renderTrackSet(carItems)}
                        {renderTrackSet(carItems)}
                        {renderTrackSet(carItems)}
                    </div>
                </div>
            </div>

            {/* Premium Cinematic Overlays */}
            <div className="absolute top-0 left-0 w-1/4 h-full bg-gradient-to-r from-black via-black/40 to-transparent z-20 pointer-events-none" />
            <div className="absolute top-0 right-0 w-1/4 h-full bg-gradient-to-l from-black via-black/40 to-transparent z-20 pointer-events-none" />
        </section>
    );
};

export default FreightTrain;
