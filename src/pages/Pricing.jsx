import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Clock, Zap, FileCode, Layers } from 'lucide-react';
import './Pricing.css';

gsap.registerPlugin(ScrollTrigger);

const Pricing = () => {
    const sectionRef = useRef(null);
    const cardsRef = useRef([]);

    const pricingData = [
        {
            title: "Stitch Count",
            price: "2.5",
            subtitle: "Minimum Order",
            turnaround: "4 hours turnaround",
            rush: "2 hours if rush",
            features: [
                "EMB DST PDF BMP/JPG",
                "Other Formats (On request)",
                "Small edits free",
                "Revisions free",
                "Discount on bulk order"
            ]
        },
        {
            title: "Chest / Cap Size",
            price: "25",
            subtitle: "Standard Size",
            turnaround: "4 hours turnaround",
            rush: "2 hours if rush",
            features: [
                "EMB DST PDF BMP/JPG",
                "Other Formats (On request)",
                "Small edits free",
                "Revisions free",
                "Discount on bulk order"
            ]
        },
        {
            title: "Jacket / Full Back",
            price: "100",
            subtitle: "Large Format",
            turnaround: "24 hours turnaround",
            rush: "4-8 hours if rush",
            features: [
                "EMB DST PDF BMP/JPG",
                "Other Formats (On request)",
                "Small edits free",
                "Revisions free",
                "Discount on bulk order"
            ]
        },
        {
            title: "Vector Graphics",
            price: "120",
            subtitle: "Precision Vector",
            turnaround: "4 hours turnaround",
            rush: "2 hours if rush",
            features: [
                "AI EPS PDF CDR JPG",
                "Other Formats (On request)",
                "Small edits free",
                "Color Separation",
                "Discount on bulk order"
            ]
        }
    ];

    useEffect(() => {
        if (!sectionRef.current) return;

        const ctx = gsap.context(() => {
            // Header animation
            gsap.fromTo(".pricing-header > *",
                { y: 30, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    stagger: 0.2,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: ".pricing-header",
                        start: "top 90%",
                        toggleActions: "play none none reverse"
                    }
                }
            );

            // Cards animation
            gsap.fromTo(".pricing-card",
                { y: 60, opacity: 0, rotateX: -15 },
                {
                    y: 0,
                    opacity: 1,
                    rotateX: 0,
                    duration: 1.2,
                    stagger: 0.15,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: ".pricing-grid",
                        start: "top 85%",
                        toggleActions: "play none none reverse"
                    }
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="pricing" ref={sectionRef} className="pricing-section py-12 md:py-24 bg-[#000000] relative overflow-hidden">
            {/* Tech Background Grid */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(var(--accent-primary) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

            <div className="container relative z-10">
                <div className="pricing-header mb-24 max-w-4xl px-4 md:px-0">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="h-[1px] w-12 bg-accent-primary" />
                        <h2 className="text-sm font-bold text-accent-primary tracking-[0.6em] uppercase">Technical Tariff</h2>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black uppercase mb-8 leading-[0.9] tracking-tighter">
                        Elite <span className="text-stroke-white text-transparent">Execution</span><br />
                        <span className="text-accent-primary">Pricing</span> Structures
                    </h1>
                    <p className="text-text-secondary max-w-xl text-lg leading-relaxed border-l border-accent-primary/20 pl-6">
                        Optimized pricing models engineered for precision and rapid deployment. No hidden overheads, just industrial-grade value.
                    </p>
                </div>

                <div className="pricing-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {pricingData.map((tier, idx) => (
                        <div
                            key={idx}
                            ref={el => cardsRef.current[idx] = el}
                            className="pricing-card group relative p-10 bg-[#080808] transition-all duration-700 border border-white/5"
                        >
                            {/* Card Header */}
                            <div className="mb-10">
                                <div className="text-[10px] font-bold text-accent-primary uppercase tracking-[0.4em] mb-4">{tier.subtitle}</div>
                                <h3 className="text-3xl font-black uppercase text-white leading-none tracking-tight mb-2">{tier.title}</h3>
                            </div>

                            {/* Pricing Display */}
                            <div className="price-tag mb-10 pb-10 border-b border-white/5 flex items-baseline gap-1">
                                <span className="text-2xl font-black text-white">$</span>
                                <span className="text-5xl font-black text-white group-hover:text-accent-primary transition-colors duration-500">{tier.price}</span>
                                {tier.title === "Stitch Count" && <span className="text-xs text-text-secondary uppercase tracking-widest ml-2">/ Unit</span>}
                            </div>

                            {/* Speed Info */}
                            <div className="space-y-3 mb-12">
                                <div className="flex items-center gap-3 text-xs uppercase tracking-widest text-white/80">
                                    <Clock size={14} className="text-accent-primary" />
                                    <span>{tier.turnaround}</span>
                                </div>
                                <div className="flex items-center gap-3 text-xs uppercase tracking-widest text-accent-primary font-bold">
                                    <Zap size={14} />
                                    <span>{tier.rush}</span>
                                </div>
                            </div>

                            {/* Features List */}
                            <div className="features-list space-y-4 mb-16">
                                {tier.features.map((feature, i) => (
                                    <div key={i} className="flex items-start gap-3 text-text-secondary group-hover:text-white/90 transition-colors">
                                        <Layers size={12} className="mt-1 text-accent-primary/60" />
                                        <span className="text-[11px] uppercase tracking-widest font-medium">{feature}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Action Button */}
                            <button className="relative w-full py-5 px-6 bg-transparent border border-white/10 overflow-hidden group/btn transition-all duration-500 hover:border-accent-primary">
                                <div className="absolute inset-0 bg-accent-primary translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500" />
                                <span className="relative z-10 text-[10px] font-black uppercase tracking-[0.4em] text-white group-hover/btn:text-black transition-colors duration-500">
                                    Initiate Order
                                </span>
                            </button>

                            {/* Decoration Block */}
                            <div className="absolute top-0 right-0 w-16 h-16 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                                <div className="absolute top-4 right-4 w-4 h-[1px] bg-accent-primary" />
                                <div className="absolute top-4 right-4 w-[1px] h-4 bg-accent-primary" />
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-20 flex justify-center">
                    <div className="inline-flex items-center gap-4 py-3 px-6 border border-white/5 bg-white/[0.02] text-[10px] font-bold uppercase tracking-[0.3em] text-text-secondary">
                        <span className="w-2 h-2 rounded-full bg-accent-primary animate-pulse" />
                        All prices are optimized for maximum efficiency
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Pricing;
