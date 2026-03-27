import React, { useEffect, useRef } from 'react';
import './HomeSections.css';
import Hero from '../components/Hero';
import FreightTrain from '../components/FreightTrain';
import StackedCards from '../components/StackedCards';
import LayeredPinning from '../components/LayeredPinning';
import { MessageSquare, ShieldCheck, Target, Award } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Local Assets
import imgDigital from '../assets/images/ferocious-tiger-head-studio.webp';
import imgVec from '../assets/images/21.webp';
import imgPat from '../assets/images/11.webp';
import imgParallax from '../assets/images/20.webp';

gsap.registerPlugin(ScrollTrigger);


const Home = () => {
    const servicesRef = useRef(null);
    useEffect(() => {
        const ctx = gsap.context(() => {
            if (servicesRef.current) {
                gsap.fromTo(servicesRef.current.querySelectorAll('.glass-card'),
                    { y: 50, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 1,
                        stagger: 0.2,
                        scrollTrigger: {
                            trigger: servicesRef.current,
                            start: 'top 80%',
                        }
                    }
                );
            }
        }, servicesRef);
        return () => ctx.revert();
    }, []);

    return (
        <div className="home-page bg-[#050505]">
            <Hero />
            <FreightTrain />



            {/* Advantages Section */}
            <section className="py-12 bg-bg-secondary">
                <div className="container">
                    <div className="text-center mb-10">
                        <span className="text-accent-primary font-bold tracking-[0.3em] uppercase mb-4 block">Our Strengths</span>
                        <h2 className="text-4xl md:text-5xl font-black">THE <span className="text-accent-primary">TEEFUSION</span> ADVANTAGES</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        {[
                            { title: "COMMUNICATE", icon: <MessageSquare size={32} />, desc: "Seamless communication for your project needs.", color: "from-blue-500/20" },
                            { title: "RELIABILITY", icon: <ShieldCheck size={32} />, desc: "A partner you can trust for every single stitch.", color: "from-teal-500/20" },
                            { title: "PRECISION", icon: <Target size={32} />, desc: "Extreme accuracy in every detail we create.", color: "from-purple-500/20" },
                            { title: "QUALITY ASSURANCE", icon: <Award size={32} />, desc: "Rigorous checks before any final delivery.", color: "from-orange-500/20" }
                        ].map((item, i) => (
                            <div key={i} className="glass-card group p-8 border-t-2 border-accent-primary/30 relative overflow-hidden transition-all hover:-translate-y-2">
                                <div className={`absolute inset-0 bg-gradient-to-br ${item.color} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                                <div className="text-accent-primary mb-6 relative z-10">{item.icon}</div>
                                <h4 className="text-lg font-bold mb-2 relative z-10">{item.title}</h4>
                                <p className="text-sm text-text-secondary relative z-10">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <LayeredPinning />

            {/* Testimonials / Trust Section */}
            <section className="py-16 bg-bg-secondary overflow-hidden">
                <div className="container">
                    <div className="text-center mb-12">
                        <h2 className="text-sm font-bold text-accent-primary tracking-[0.3em] uppercase mb-4">The Feedback</h2>
                        <h3 className="text-4xl md:text-6xl font-extrabold uppercase leading-tight">Voices of<br />Satisfied Brands</h3>
                    </div>

                    <div className="grid grid-cols-1 md:md:grid-cols-2 gap-6">
                        {[
                            { name: "Atlas Streetwear", text: "TeeFusion completely redefined our brand identity. The heavy logo design was exactly what we needed for our new collection." },
                            { name: "Neo Digital", text: "Incredible attention to detail and a true understanding of modern aesthetics. The monogram they forged is iconic." }
                        ].map((t, i) => (
                            <div key={i} className="glass-card p-12 bg-white/5 border-white/5 shadow-2xl relative">
                                <div className="text-6xl font-black text-accent-primary opacity-10 absolute top-4 right-8">"</div>
                                <p className="text-xl text-text-secondary italic mb-8 relative z-10 leading-relaxed">
                                    {t.text}
                                </p>
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-accent-primary" />
                                    <span className="text-sm font-bold uppercase tracking-widest">{t.name}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Deep Detail Parallax */}
            <section className="parallax-reveal">
                <div
                    className="parallax-bg"
                    style={{
                        backgroundImage: `url(${imgParallax})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                    }}
                />
                <div className="parallax-content">
                    <div className="parallax-line" />
                    <h2 className="parallax-title">UNRIVALED<br /><span className="text-accent-primary">QUALITY</span></h2>
                    <p className="text-xl text-white/60 font-medium uppercase tracking-[0.3em] mb-12">Detail in every stitch</p>
                    <button className="px-12 py-4 border border-accent-primary text-accent-primary font-bold uppercase tracking-widest hover:bg-accent-primary hover:text-black transition-all">Explore Detail</button>
                </div>
            </section>



            <StackedCards />

            {/* Final CTA Section */}
            <section className="py-14 relative overflow-hidden bg-bg-primary">
                <div className="absolute inset-0 bg-accent-primary/5 -skew-y-3" />
                <div className="container relative z-10 text-center">
                    <h2 className="text-4xl md:text-7xl font-extrabold uppercase mb-6 leading-tight tracking-tighter">Ready to<br /><span className="text-accent-primary">Forge Your Vision?</span></h2>
                    <p className="text-lg md:text-xl text-text-secondary mb-6 max-w-2xl mx-auto uppercase tracking-wider font-medium">
                        Don't settle for average. Let's create something legendary together.
                    </p>
                    <button className="btn-primary px-12 py-5 text-lg uppercase tracking-tighter font-black rounded-none skew-x-[-10deg] hover:skew-x-0 transition-transform">
                        Launch Your Project
                    </button>
                </div>
            </section>


        </div>
    );
};

export default Home;
