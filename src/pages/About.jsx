import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import imgHistory from '../assets/images/33001964_11c.webp';

const About = () => {
    const historyRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".history-content > *", {
                x: -50,
                opacity: 0,
                duration: 1,
                stagger: 0.2,
                ease: "power4.out",
                scrollTrigger: {
                    trigger: ".history-section",
                    start: "top 70%",
                }
            });

            gsap.from(".history-image-wrapper", {
                scale: 0.9,
                opacity: 0,
                duration: 1.5,
                ease: "expo.out",
                scrollTrigger: {
                    trigger: ".history-section",
                    start: "top 70%",
                }
            });
        }, historyRef);

        return () => ctx.revert();
    }, []);

    return (
        <section className="py-12 md:py-24 bg-[#050505] relative overflow-hidden border-t border-white/5" ref={historyRef}>
            <div className="container">
                {/* Intro Section Moved from Home */}
                <div className="text-center mb-24 max-w-4xl mx-auto ct-fade">
                    <span className="text-accent-primary font-bold tracking-[0.5em] text-sm uppercase mb-6 block">About Us</span>
                    <h2 className="text-4xl md:text-6xl font-black mb-6 leading-none tracking-tighter">23+ YEARS OF CREATIVE <br /><span className="text-accent-primary">EXCELLENCE</span></h2>
                    <p className="text-text-secondary text-xl leading-relaxed font-medium">
                        With over two decades of experience, we have mastered the art of digital precision.
                        Our team of experts delivers high-quality embroidery digitizing, vector art, and custom patches
                        tailored to help your brand stand out in a competitive landscape.
                    </p>
                </div>

                <div className="history-section grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="history-content">
                        <h2 className="text-sm font-bold text-accent-primary tracking-[1em] uppercase mb-8">Forge Protocol</h2>
                        <h1 className="text-5xl md:text-[7vw] font-black uppercase mb-8 leading-[0.9] tracking-tighter">The<br /><span className="text-accent-primary">History</span></h1>
                        <p className="text-3xl text-text-secondary leading-tight mb-12 font-medium">
                            Born from industrial brutality and high-impact aesthetics, TeeFusion is a boutique design forge specializing in the intersection of digital branding and apparel architecture.
                        </p>
                        <p className="text-xl text-text-muted leading-relaxed mb-16 max-w-xl font-medium">
                            We believe that a logo is a visual weapon. We forge identities that are heavy, memorable, and built to survive in the fast-paced world of modern design.
                        </p>
                        <div className="flex gap-20">
                            <div className="group">
                                <div className="text-5xl font-black text-white mb-2 tracking-tighter group-hover:text-accent-primary transition-colors">150+</div>
                                <div className="text-xs font-bold uppercase tracking-[0.2em] text-accent-primary">Logos Forged</div>
                            </div>
                            <div className="group">
                                <div className="text-5xl font-black text-white mb-2 tracking-tighter group-hover:text-accent-primary transition-colors">85+</div>
                                <div className="text-xs font-bold uppercase tracking-[0.2em] text-accent-primary">Brands Elevated</div>
                            </div>
                        </div>
                    </div>
                    <div className="history-image-wrapper relative group">
                        <div className="aspect-[4/5] lg:aspect-square bg-[#020202] border border-white/10 overflow-hidden relative shadow-2xl">
                            <img
                                src={imgHistory}
                                className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-1000 grayscale group-hover:grayscale-0"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent pointer-events-none" />

                            {/* Accent Frame */}
                            <div className="absolute inset-6 border border-accent-primary/20 group-hover:border-accent-primary/60 transition-all duration-700">
                                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-accent-primary" />
                                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-accent-primary" />
                                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-accent-primary" />
                                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-accent-primary" />
                            </div>

                            {/* Scanning Line */}
                            <div className="absolute inset-0 bg-accent-primary/[0.1] h-[1px] -translate-y-full animate-[scan_4s_linear_infinite]" />
                        </div>
                        <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-accent-primary/10 blur-[120px] rounded-full pointer-events-none group-hover:bg-accent-primary/20 transition-all duration-1000" />
                    </div>
                </div>

                <div className="py-12 md:py-24 border-y border-white/5">
                    <h2 className="text-sm font-bold text-accent-primary tracking-[0.8em] uppercase mb-16 text-center">Core Directives</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-20">
                        {[
                            { title: 'Brave Design', desc: 'We take risks that others fear to create unique visual languages.' },
                            { title: 'Technical Mastery', desc: 'Every line, curve, and pixel is crafted with technical precision.' },
                            { title: 'Client Fusion', desc: 'We don\'t work for clients; we work with them to fuse visions.' }
                        ].map((v, i) => (
                            <div key={i} className="text-center group">
                                <div className="text-7xl font-black text-white/[0.02] mb-[-30px] group-hover:text-accent-primary/[0.1] transition-colors">{i + 1}</div>
                                <h3 className="text-2xl font-black uppercase mb-4 text-white relative z-10 group-hover:text-accent-primary transition-colors">{v.title}</h3>
                                <p className="text-text-secondary text-base leading-relaxed max-w-xs mx-auto font-medium">{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

        </section>
    );
};

export default About;
