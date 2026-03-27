import React, { useState, useEffect } from 'react';
import { Rocket } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('home');

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Intersection Observer to track active section
    useEffect(() => {
        let observer;
        const sectionIds = ['home', 'services', 'pricing', 'about', 'contact'];

        const observeSections = () => {
            if (observer) observer.disconnect();

            observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            }, {
                // Trigger when section reaches top 30% of viewport
                rootMargin: '-30% 0px -60% 0px'
            });

            sectionIds.forEach(id => {
                const section = document.getElementById(id);
                if (section) observer.observe(section);
            });
        };

        observeSections();

        // Watch for delayed sections injected by React Suspense
        const mutationObserver = new MutationObserver(() => {
            observeSections();
        });

        const mainElement = document.querySelector('main');
        if (mainElement) {
            mutationObserver.observe(mainElement, { childList: true, subtree: true });
        }

        // Failsafe timeouts in case mutations are missed
        const t1 = setTimeout(observeSections, 1000);
        const t2 = setTimeout(observeSections, 3000);

        return () => {
            if (observer) observer.disconnect();
            mutationObserver.disconnect();
            clearTimeout(t1);
            clearTimeout(t2);
        };
    }, []);

    // Lock body scroll when mobile menu is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    const navLinks = [
        { name: 'Home', id: 'home', path: '#home' },
        { name: 'Services', id: 'services', path: '#services' },
        { name: 'Pricing', id: 'pricing', path: '#pricing' },
        { name: 'About', id: 'about', path: '#about' },
        { name: 'Contact', id: 'contact', path: '#contact' },
    ];

    const handleNavClick = (e, path) => {
        setIsOpen(false);
    };

    return (
        <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 pointer-events-auto ${scrolled ? 'py-3' : 'py-4 md:py-6'}`}>
            {/* Background Layer (extracted to avoid backdrop-blur creating a containing block for the fixed mobile overlay) */}
            <div className={`absolute inset-0 transition-all duration-300 pointer-events-none -z-10 ${scrolled ? 'bg-bg-primary/80 backdrop-blur-md' : 'opacity-0'}`} />

            {/* Mobile & Tablet Header (Below Desktop) */}
            <div className="flex lg:hidden justify-between items-center w-full px-4 sm:px-6">
                <a href="#home" className="flex items-center gap-2 group z-[60] relative">
                    <div className="w-10 h-10 bg-accent-primary flex items-center justify-center rounded-lg group-hover:rotate-12 transition-transform duration-300">
                        <Rocket size={24} color="#050505" />
                    </div>
                    <span className="text-xl font-black tracking-tighter uppercase font-heading">
                        Tee<span className="text-accent-primary">Fusion</span>
                    </span>
                </a>

                {/* Mobile Toggle Button */}
                <button 
                    className="text-text-primary z-[60] relative p-2 focus:outline-none flex items-center justify-center w-12 h-12 rounded-full bg-white/5 border border-white/10 backdrop-blur-md" 
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle Menu"
                >
                    <div className="w-5 h-4 relative flex flex-col justify-between items-center">
                        <span className={`block w-full h-[2px] bg-white transition-all duration-300 ease-in-out ${isOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
                        <span className={`block w-full h-[2px] bg-white transition-all duration-300 ease-in-out ${isOpen ? 'opacity-0 translate-x-2' : ''}`} />
                        <span className={`block w-full h-[2px] bg-white transition-all duration-300 ease-in-out ${isOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
                    </div>
                </button>
            </div>

            {/* Desktop Header */}
            <div className="hidden lg:flex justify-between items-center w-full max-w-[1400px] mx-auto px-10">
                <a href="#home" className="flex items-center gap-2 group z-[60] relative shrink-0">
                    <div className="w-10 h-10 bg-accent-primary flex items-center justify-center rounded-lg group-hover:rotate-12 transition-transform duration-300">
                        <Rocket size={24} color="#050505" />
                    </div>
                    <span className="text-2xl font-black tracking-tighter uppercase font-heading drop-shadow-md">
                        Tee<span className="text-accent-primary">Fusion</span>
                    </span>
                </a>

                {/* Desktop Center Links */}
                <div className="flex-1 flex justify-center px-8">
                    <div className="flex items-center gap-10 bg-black/40 border border-white/5 px-10 py-3.5 rounded-2xl backdrop-blur-xl">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.path}
                                onClick={(e) => handleNavClick(e, link.path)}
                                className={`text-[13px] font-bold uppercase tracking-[0.2em] transition-all duration-300 ease-out relative group whitespace-nowrap
                                    ${activeSection === link.id
                                        ? 'text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]'
                                        : 'text-text-secondary hover:text-white'
                                    }
                                `}
                            >
                                {link.name}

                                {/* Active Indicator Line */}
                                {activeSection === link.id && (
                                    <span className="absolute -bottom-3.5 left-0 w-full h-[2px] bg-accent-primary shadow-[0_0_15px_#fe6b12] transition-all"></span>
                                )}
                                
                                {/* Hover Indicator Line */}
                                <span className={`absolute -bottom-3.5 left-0 w-full h-[2px] bg-white/50 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left ${activeSection === link.id ? 'hidden' : ''}`}></span>
                            </a>
                        ))}
                    </div>
                </div>

                {/* Desktop Right Button */}
                <a href="#contact" className="btn-primary whitespace-nowrap text-xs uppercase tracking-widest px-8 py-3.5 shadow-[0_4px_20px_rgba(254,107,18,0.3)] hover:shadow-[0_8px_30px_rgba(254,107,18,0.6)] shrink-0">
                    Start Project
                </a>
            </div>

            {/* Mobile Nav Overlay */}
            <div 
                className={`fixed inset-0 z-[50] transition-all duration-700 ease-[0.22,1,0.36,1] lg:hidden 
                ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}
            >
                {/* Background layers */}
                <div className={`absolute inset-0 bg-bg-primary backdrop-blur-2xl transition-transform duration-700 ease-[0.22,1,0.36,1] origin-top right-0 left-0 ${isOpen ? 'scale-y-100' : 'scale-y-0'}`}></div>
                <div className="absolute inset-0 bg-black/40 mix-blend-multiply"></div>
                
                {/* Glowing Orbs */}
                <div className={`absolute -top-[20%] -left-[10%] w-[70vw] h-[70vw] bg-accent-primary/20 rounded-full blur-[100px] transition-all duration-1000 ease-out ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-20'}`}></div>
                <div className={`absolute -bottom-[10%] -right-[10%] w-[60vw] h-[60vw] bg-accent-secondary/10 rounded-full blur-[100px] transition-all duration-1000 delay-200 ease-out ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}></div>

                {/* Menu Content Container */}
                <div className="relative z-10 w-full h-full flex flex-col justify-center px-8 sm:px-12 pt-20 pb-10">
                    <ul className="flex flex-col gap-6 w-full">
                        {navLinks.map((link, i) => {
                            const delay = isOpen ? 100 + (i * 100) : 0;
                            return (
                                <li key={link.name} className="overflow-hidden w-full">
                                    <a
                                        href={link.path}
                                        onClick={(e) => handleNavClick(e, link.path)}
                                        className="group block relative"
                                    >
                                        <span 
                                            className="block text-4xl sm:text-5xl font-heading font-black uppercase tracking-wider transition-all duration-700 ease-[0.22,1,0.36,1]"
                                            style={{
                                                transform: isOpen ? 'translateY(0)' : 'translateY(110%)',
                                                opacity: isOpen ? 1 : 0,
                                                transitionDelay: `${delay}ms`
                                            }}
                                        >
                                            <span className={`block transition-colors duration-300
                                                ${activeSection === link.id ? 'text-accent-primary drop-shadow-[0_0_15px_rgba(254,107,18,0.5)]' : 'text-transparent [-webkit-text-stroke:2px_rgba(255,255,255,0.4)] group-hover:text-white group-hover:[-webkit-text-stroke:2px_transparent] drop-shadow-sm'}
                                            `}>
                                                {link.name}
                                            </span>
                                        </span>
                                    </a>
                                </li>
                            );
                        })}
                    </ul>

                    {/* Bottom Action Area */}
                    <div 
                        className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8 transition-all duration-700 ease-out"
                        style={{
                            opacity: isOpen ? 1 : 0,
                            transform: isOpen ? 'translateY(0)' : 'translateY(30px)',
                            transitionDelay: isOpen ? `${100 + navLinks.length * 100}ms` : '0ms'
                        }}
                    >
                        <div className="flex gap-4">
                            {['FB', 'IG', 'IN', 'X'].map((social, idx) => (
                                <a key={idx} href="#" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-sm font-bold text-text-secondary hover:text-bg-primary hover:bg-accent-primary hover:border-accent-primary transition-all duration-300">
                                    {social}
                                </a>
                            ))}
                        </div>
                        
                        <a 
                            href="#contact" 
                            onClick={(e) => handleNavClick(e, '#contact')} 
                            className="btn-primary w-full sm:w-auto text-center py-4 px-8 text-sm tracking-widest shadow-[0_4px_25px_rgba(254,107,18,0.3)]"
                        >
                            Start Project
                        </a>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
