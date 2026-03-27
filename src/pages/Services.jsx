import React, { useEffect, useRef } from 'react';
import { Palette, Shirt, Zap, Layout, Diamond, MousePointer2 } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import TypesShowcase from '../components/TypesShowcase';

// Local Assets
import imgLab from '../assets/images/11760301_21310607.webp';

gsap.registerPlugin(ScrollTrigger);

const Services = () => {
    const cardsRef = useRef(null);

    useEffect(() => {
        if (!cardsRef.current) return;

        gsap.fromTo(cardsRef.current.querySelectorAll('.service-card'),
            { y: 100, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1.2,
                stagger: 0.1,
                ease: 'power4.out',
                scrollTrigger: {
                    trigger: cardsRef.current,
                    start: 'top 80%',
                }
            }
        );
    }, []);

    const allServices = [
        {
            title: 'Embroidery Digitizing',
            icon: <Shirt size={32} />,
            desc: 'Precision stitch files forged for flawless manufacturing. We optimize for density, pathing, and underlay to ensure elite results on any machine.',
            features: ['3D Puff Specialist', 'Small Text Mastery', 'Technical Pathing']
        },
        {
            title: 'Vector Graphics',
            icon: <Palette size={32} />,
            desc: 'High-impact scalable weaponry from any source image. Clean, aggressive lines built for screen printing, vinyl, and high-fidelity branding.',
            features: ['Aggressive Styling', 'Print Ready', 'Complex Recreations']
        },
        {
            title: 'Custom Patches',
            icon: <Zap size={32} />,
            desc: 'Tactile identity forged in leather, PVC, woven, or embroidery. We craft patches that carry the weight and authority of your brand.',
            features: ['Tactical Leather', 'PVC Solutions', 'Limited Edition Runs']
        },
        {
            title: 'Brand Strategy',
            icon: <Layout size={32} />,
            desc: 'Deep architecture for brands that demand dominance. We forge the visual systems that make your identity unforgettable.',
            features: ['Visual Systems', 'Aesthetic Weapons', 'Launch Protocols']
        }
    ];

    return (
        <div className="services-page bg-[#020202]">
            <section className="py-12 md:py-24 relative overflow-hidden">
                <div className="container">
                    <div className="max-w-4xl mb-24 relative z-10">
                        <h2 className="text-sm font-bold text-accent-primary tracking-[1em] uppercase mb-6">Service Protocol</h2>
                        <h1 className="text-5xl md:text-[7vw] font-black uppercase mb-6 leading-[0.9] tracking-tighter">The<br /><span className="text-accent-primary">Arsenal</span></h1>
                        <p className="text-xl md:text-2xl text-text-secondary leading-tight max-w-2xl font-medium">
                            We don't just design; we forge visual weapons for those who demand a heavy, premium, and distinctive presence.
                        </p>
                    </div>

                    <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-32">
                        {allServices.map((service, idx) => (
                            <div key={idx} className="service-card p-8 bg-white/[0.02] border border-white/5 backdrop-blur-md hover:bg-white/[0.04] hover:border-accent-primary/50 transition-all duration-500 group relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-6 text-6xl font-black text-white/[0.02] group-hover:text-accent-primary/[0.08] transition-colors pointer-events-none">0{idx + 1}</div>

                                {/* Hover Glow Effect */}
                                <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                                <div className="w-12 h-12 bg-accent-primary text-black flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-[10deg] transition-transform duration-500 shadow-[0_0_15px_rgba(254,107,18,0.3)]">
                                    {React.cloneElement(service.icon, { size: 24 })}
                                </div>
                                <h2 className="text-2xl font-black uppercase mb-4 leading-none group-hover:text-accent-primary transition-colors tracking-tighter">{service.title}</h2>
                                <p className="text-text-secondary text-base mb-8 leading-relaxed font-medium max-w-sm">{service.desc}</p>
                                <div className="flex flex-wrap gap-2">
                                    {service.features.map((f, i) => (
                                        <span key={i} className="text-[9px] font-extrabold uppercase tracking-widest px-3 py-1.5 border border-white/10 bg-white/[0.02] group-hover:border-accent-primary/40 group-hover:text-white transition-all">
                                            {f}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Laboratory Section Integrated */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="relative order-2 lg:order-1">
                            <div className="aspect-video bg-white/5 border border-white/10 overflow-hidden relative group">
                                <img src={imgLab} className="w-full h-full object-cover opacity-40 group-hover:opacity-60 group-hover:scale-110 transition-all duration-1000" />
                                <div className="absolute inset-0 bg-gradient-to-tr from-[#020202] to-transparent pointer-events-none" />
                            </div>
                            <div className="absolute -inset-4 border border-accent-primary/20 -z-10 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform" />
                        </div>
                        <div className="order-1 lg:order-2">
                            <h2 className="text-sm font-bold text-accent-primary tracking-[0.8em] uppercase mb-6">Visual Lab</h2>
                            <h3 className="text-[10vw] sm:text-5xl md:text-7xl font-black uppercase leading-none mb-8 tracking-tighter break-words">Experimental<br />Forge</h3>
                            <p className="text-xl text-text-secondary mb-12 font-medium">
                                Exploring the boundaries of motion and 3D acoustics. We create the new standard of heavy design.
                            </p>
                            <button className="text-xs font-bold uppercase tracking-[0.5em] border-b-2 border-accent-primary pb-2 hover:text-accent-primary transition-colors">Case Studies</button>
                        </div>
                    </div>
                </div>
            </section>

            <TypesShowcase />
        </div>
    );
};

export default Services;
