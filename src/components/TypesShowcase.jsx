import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import './TypesShowcase.css';

import imgTiger from '../assets/images/ferocious-tiger-head-studio.webp';
import imgCat from '../assets/images/27617339_cute_cat_head_vector_logo.webp';
import imgEagle from '../assets/images/28731441_bald_eagle_holding_blank_banner_vector.webp';
import imgDragon from '../assets/images/13381528_1608.m00.i125.n006.P.c25.70254472 Chinese dragon vector illustration.webp';
import imgVec from '../assets/images/21.webp';
import imgPat from '../assets/images/11.webp';
import imgLion from '../assets/images/lion.webp';
import imgWork from '../assets/images/11760301_21310607.webp';
import imgMetallic from '../assets/images/27230689_4.webp';
import imgPvc from '../assets/images/15.webp';
import imgWoven from '../assets/images/26.webp';
import imgLeather from '../assets/images/13.webp';

const categories = [
    {
        id: 'vector',
        label: 'Vector Graphics',
        items: [
            { name: '3D Puff Design', type: 'Embossed', price: '$25', desc: 'Raised 3D embroidery for a premium tactile feel on caps and outerwear.', img: imgTiger },
            { name: 'Flat Stitching', type: 'Classic', price: '$15', desc: 'Precision flat embroidery perfect for polos, shirts, and traditional branding.', img: imgLion },
            { name: 'Applique Work', type: 'Layered', price: '$30', desc: 'Layered fabric and stitching combined for bold, large-scale designs.', img: imgPat },
            { name: 'Vintage Effect', type: 'Textured', price: '$20', desc: 'Distressed stitching techniques for a classic, worn-in apparel aesthetic.', img: imgWork }
        ]
    },
    {
        id: 'digitizing',
        label: 'Expert Digitizing',
        items: [
            { name: 'Character Vector', type: 'Vector art', price: '$35', desc: 'High-detail character illustration converted flawlessly into scalable vector.', img: imgCat },
            { name: 'Emblems & Logos', type: 'Precision', price: '$20', desc: 'Crisp, mathematically precise vectorization of complex brand insignia.', img: imgEagle },
            { name: 'Chinese Dragon', type: 'Creative', price: '$45', desc: 'Intricate, heavily detailed artwork digitized without losing fidelity.', img: imgDragon },
            { name: 'Technical Drawing', type: 'Clean', price: '$25', desc: 'Schematics and sharp technical vectors for blueprint-style aesthetics.', img: imgVec }
        ]
    },
    {
        id: 'patches',
        label: 'Custom Patches',
        items: [
            { name: 'Leather Patches', type: 'Premium', price: '$3.50', desc: 'Authentic engraved leather patches for a rugged, high-end finishing touch.', img: imgLeather },
            { name: 'PVC / Rubber', type: 'Durable', price: '$2.80', desc: 'Weatherproof, tactical rubber PVC patches with vibrant layering.', img: imgPvc },
            { name: 'Woven Details', type: 'High Density', price: '$1.50', desc: 'High-density woven patches capturing microscopic details effortlessly.', img: imgWoven },
            { name: 'Metallic Thread', type: 'Shiny', price: '$4.00', desc: 'Luxurious gold and silver metallic threading for standout emblems.', img: imgMetallic }
        ]
    }
];

const TypesShowcase = () => {
    const [activeTab, setActiveTab] = useState('vector');
    const gridRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(".type-card",
                { opacity: 0, y: 30, scale: 0.9 },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.8,
                    stagger: 0.1,
                    ease: "power4.out",
                    overwrite: "auto"
                }
            );
        }, gridRef);

        return () => ctx.revert();
    }, [activeTab]);

    const activeCategory = categories.find(c => c.id === activeTab);

    return (
        <section className="types-showcase">
            <div className="container">
                <div className="types-header mb-16">
                    <span className="types-pill text-blue-500 font-bold uppercase tracking-widest">Expertise</span>
                    <h2 className="types-title text-3xl md:text-5xl font-black mb-4">
                        {activeTab === 'vector' ? 'VECTOR' : activeTab === 'digitizing' ? 'DIGITIZING' : 'PATCHES'} TYPES WE <span className="text-accent-primary">OFFER</span>
                    </h2>
                    <p className="text-text-secondary text-lg max-w-2xl mx-auto">
                        Precision-engineered solutions across embroidery, vector, and patch design.
                    </p>
                </div>

                <nav className="types-nav">
                    {categories.map(cat => (
                        <button
                            key={cat.id}
                            className={`type-nav-btn ${activeTab === cat.id ? 'active' : ''}`}
                            onClick={() => setActiveTab(cat.id)}
                        >
                            {cat.label}
                        </button>
                    ))}
                </nav>

                <div className="types-grid" ref={gridRef}>
                    {activeCategory.items.map((item, idx) => (
                        <div key={`${activeTab}-${idx}`} className="type-card group">
                            <div className="type-img-wrapper overflow-hidden relative">
                                <img
                                    src={item.img}
                                    className="type-img w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-60" />
                                <div className="absolute inset-0 border border-white/5 group-hover:border-accent-primary/30 transition-colors duration-500" />
                            </div>
                            <div className="type-card-content mt-4">
                                <p className="type-label text-accent-primary text-[10px] font-bold uppercase tracking-[0.2em] mb-1">{item.type}</p>
                                <h4 className="type-name text-xl font-black uppercase text-white group-hover:text-accent-primary transition-colors">{item.name}</h4>
                                <div className="type-card-details">
                                    <p className="text-text-secondary text-sm mb-4 leading-relaxed mt-2">{item.desc}</p>
                                    <div className="flex items-center justify-between border-t border-white/10 pt-3">
                                        <span className="text-[10px] uppercase font-bold tracking-widest text-[#888]">Starting at</span>
                                        <span className="text-xl font-black text-white group-hover:text-accent-primary transition-colors">{item.price}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TypesShowcase;
