import React, { useState } from 'react';
import { Send, Mail, MapPin, Phone } from 'lucide-react';

const Contact = () => {
    const [status, setStatus] = useState('IDLE');

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('TRANSMITTING');
        setTimeout(() => setStatus('DEPLOYED'), 2000);
    };

    return (
        <section id="contact" className="py-32 bg-[#020202] relative border-t border-white/5 overflow-hidden">
            {/* Background Grain/Noise Effect placeholder */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")` }} />

            <div className="container relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
                    <div className="ct-fade">
                        <h2 className="text-sm font-bold text-accent-primary tracking-[1em] uppercase mb-8">Contact Protocol</h2>
                        <h1 className="text-5xl md:text-[6vw] font-black uppercase mb-6 leading-[0.9] tracking-tighter">Forge<br /><span className="text-accent-primary">Signals</span></h1>
                        <p className="text-xl md:text-2xl text-text-secondary leading-tight mb-12 font-medium max-w-xl">
                            Ready to build your visual legacy? Send a transmission and let's forge something legendary.
                        </p>

                        <div className="space-y-12">
                            <div className="flex gap-8 group">
                                <div className="w-1 h-16 bg-white/5 group-hover:bg-accent-primary transition-all duration-500" />
                                <div>
                                    <div className="text-[10px] font-bold text-accent-primary uppercase tracking-[0.4em] mb-2">Electronic Mail</div>
                                    <div className="text-2xl font-black uppercase text-white tracking-tight group-hover:text-accent-primary transition-colors cursor-pointer">forge@teefusion.com</div>
                                </div>
                            </div>
                            <div className="flex gap-8 group">
                                <div className="w-1 h-16 bg-white/5 group-hover:bg-accent-primary transition-all duration-500" />
                                <div>
                                    <div className="text-[10px] font-bold text-accent-primary uppercase tracking-[0.4em] mb-2">Direct Line</div>
                                    <div className="text-2xl font-black uppercase text-white tracking-tight group-hover:text-accent-primary transition-colors cursor-pointer">+1 (555) FORGE-01</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-[#050505] p-12 lg:p-16 border border-white/5 relative group">
                        <div className="absolute top-0 right-0 p-8 text-[10px] font-black text-white/5 group-hover:text-accent-primary/20 transition-colors uppercase tracking-[0.3em]">Deployment Form v4.0</div>

                        {status === 'DEPLOYED' ? (
                            <div className="py-20 text-center">
                                <div className="w-20 h-20 bg-accent-primary/10 border border-accent-primary text-accent-primary flex items-center justify-center mx-auto mb-8 rounded-full animate-pulse">
                                    <Send size={32} />
                                </div>
                                <h3 className="text-2xl font-black uppercase mb-4 tracking-tighter">Signal Deployed</h3>
                                <p className="text-text-secondary font-medium uppercase text-xs md:text-sm tracking-widest">We will respond within 2 orbital cycles.</p>
                                <button
                                    onClick={() => setStatus('IDLE')}
                                    className="mt-10 text-xs font-bold uppercase tracking-[0.5em] text-accent-primary border-b border-accent-primary pb-1"
                                >
                                    New Transmission
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-12 relative z-10">
                                <div className="space-y-2 group/field">
                                    <label className="block text-[10px] font-bold text-accent-primary uppercase tracking-[0.4em] transition-all group-focus-within/field:translate-x-2">Identification</label>
                                    <input
                                        type="text"
                                        placeholder="YOUR FULL NAME"
                                        required
                                        className="w-full bg-transparent border-b border-white/10 py-4 text-xl font-bold uppercase focus:border-accent-primary transition-all outline-none placeholder:text-white/10 text-white"
                                    />
                                </div>
                                <div className="space-y-2 group/field">
                                    <label className="block text-[10px] font-bold text-accent-primary uppercase tracking-[0.4em] transition-all group-focus-within/field:translate-x-2">Encryption Key (Email)</label>
                                    <input
                                        type="email"
                                        placeholder="YOUR_EMAIL@DOMAIN.COM"
                                        required
                                        className="w-full bg-transparent border-b border-white/10 py-4 text-xl font-bold uppercase focus:border-accent-primary transition-all outline-none placeholder:text-white/10 text-white"
                                    />
                                </div>
                                <div className="space-y-2 group/field">
                                    <label className="block text-[10px] font-bold text-accent-primary uppercase tracking-[0.4em] transition-all group-focus-within/field:translate-x-2">Transmission Brief</label>
                                    <textarea
                                        rows="4"
                                        placeholder="PROJECT TYPE, SCOPE, AND VISION..."
                                        required
                                        className="w-full bg-transparent border-b border-white/10 py-4 text-xl font-bold uppercase focus:border-accent-primary transition-all outline-none resize-none placeholder:text-white/10 text-white"
                                    ></textarea>
                                </div>

                                <button
                                    disabled={status === 'TRANSMITTING'}
                                    className="w-full bg-accent-primary text-black font-black uppercase py-6 text-xl tracking-tighter hover:scale-[0.98] active:scale-95 transition-all shadow-[0_0_30px_rgba(0,255,163,0.1)] hover:shadow-[0_0_50px_rgba(0,255,163,0.3)] disabled:opacity-50 flex items-center justify-center gap-4"
                                >
                                    {status === 'TRANSMITTING' ? 'FORGING...' : 'FIRE SIGNALS'}
                                    <Send size={20} className={status === 'TRANSMITTING' ? 'animate-bounce' : ''} />
                                </button>
                            </form>
                        )}
                    </div>
                </div>

                <div className="mt-40 pt-20 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 opacity-40">
                    <div className="text-[10px] font-bold uppercase tracking-[1em]">© 2024 TeeFusion Forge</div>
                    <div className="flex gap-12">
                        {['Instagram', 'Twitter', 'Behance'].map(social => (
                            <a key={social} href="#" className="text-[10px] font-bold uppercase tracking-[0.4em] hover:text-accent-primary transition-colors">{social}</a>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
