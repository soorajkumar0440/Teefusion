import React from 'react';
import { Instagram, Twitter, Linkedin, Facebook, Rocket } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-[#020202] pt-32 pb-16 border-t border-white/5 relative overflow-hidden">
            {/* Background Branding */}
            <div className="absolute bottom-0 left-0 text-[20vw] font-black text-white/[0.01] leading-none select-none pointer-events-none translate-y-1/4">
                FUSION
            </div>

            <div className="container relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-20 mb-32">
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center gap-3 mb-10 group cursor-pointer">
                            <div className="w-12 h-12 bg-accent-primary flex items-center justify-center rounded-sm">
                                <Rocket size={24} color="#000" />
                            </div>
                            <span className="text-3xl font-black tracking-tighter uppercase">
                                Tee<span className="text-accent-primary font-black">Fusion</span>
                            </span>
                        </div>
                        <p className="text-text-secondary text-lg max-w-sm mb-12 font-medium">
                            The industrial forge for elite brand identities and aggressive visual systems. Forging the next generation of creative standards.
                        </p>
                        <div className="flex gap-6">
                            {[
                                { Icon: Instagram, label: 'Instagram' },
                                { Icon: Twitter, label: 'Twitter' },
                                { Icon: Linkedin, label: 'LinkedIn' },
                                { Icon: Facebook, label: 'Facebook' }
                            ].map(({ Icon, label }, idx) => (
                                <a key={idx} href="#" aria-label={`Follow TeeFusion on ${label}`} className="w-12 h-12 border border-white/10 flex items-center justify-center hover:bg-accent-primary hover:text-black hover:border-accent-primary transition-all duration-500">
                                    <Icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-[10px] font-bold uppercase tracking-[0.5em] text-accent-primary mb-10">Protocols</h4>
                        <ul className="space-y-6">
                            {['Home', 'Services', 'Portfolio', 'About'].map((item) => (
                                <li key={item}>
                                    <a href={`#${item.toLowerCase()}`} className="text-lg font-black uppercase tracking-tight text-white hover:text-accent-primary transition-colors">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-[10px] font-bold uppercase tracking-[0.5em] text-accent-primary mb-10">The Forge</h4>
                        <ul className="space-y-4 text-text-secondary font-medium">
                            <li className="hover:text-white transition-colors cursor-pointer">signals@teefusion.design</li>
                            <li className="hover:text-white transition-colors cursor-pointer">+1 (555) 000-FORGE</li>
                            <li className="leading-relaxed">
                                Sector 7, Industrial Zone<br />
                                Cyber City, Mars 001
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
                    <p className="text-[10px] font-bold uppercase tracking-[0.8em] text-white/20">
                        © {new Date().getFullYear()} TeeFusion Forge. All Rights Reserved.
                    </p>
                    <div className="flex gap-12">
                        <a href="#" className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/20 hover:text-accent-primary transition-colors">Privacy</a>
                        <a href="#" className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/20 hover:text-accent-primary transition-colors">Terms</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
