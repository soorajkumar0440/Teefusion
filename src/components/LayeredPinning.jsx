import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../pages/HomeSections.css';

import imgDigital from '../assets/images/ferocious-tiger-head-studio.webp';
import imgVec from '../assets/images/21.webp';
import imgPat from '../assets/images/11.webp';

gsap.registerPlugin(ScrollTrigger);

const panelsData = [
    {
        title: 'Digitizing',
        accent: 'Services',
        desc: 'Our expert digitizers convert your artwork into high-quality stitch data. We optimize for pathing, density, and underlay to ensure smooth running on any machine.',
        img: imgDigital,
        align: 'left',
        num: '1',
    },
    {
        title: 'Vectorizing',
        accent: 'Services',
        desc: 'Clean, scalable vector files from any source image. Perfect for printing, signage, and high-impact branding across all platforms.',
        img: imgVec,
        align: 'right',
        num: '2',
    },
    {
        title: 'Custom',
        accent: 'Patches',
        desc: 'From woven to leather, PVC to embroidered, we craft patches that represent your brand with unmatched durability and aesthetic appeal.',
        img: imgPat,
        align: 'left',
        num: '3',
    },
];

const LayeredPinning = () => {
    const wrapperRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Service panels stack on top of each other (pinSpacing:false for all but the last)
            let servicePanels = gsap.utils.toArray(".layered-panel-service");

            // Stack service panels on top of each other
            servicePanels.forEach((panel, i) => {
                ScrollTrigger.create({
                    trigger: panel,
                    start: "top top",
                    pin: true,
                    pinSpacing: i === servicePanels.length - 1
                });
            });

        }, wrapperRef);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={wrapperRef} className="layered-pinning-wrapper relative bg-[#020202] w-full">
            <section className="layered-panel-header work-panel work-panel-header" style={{ minHeight: '200px', zIndex: 1 }}>
                <div className="panel-grid-bg" />
                <div className="panel-inner">
                    <div className="panel-content text-center flex flex-col items-center">
                        <span className="panel-label">
                            <span className="panel-label-dot" />
                            Our Work
                        </span>
                        <h2 className="panel-heading">
                            ELITE <span className="text-accent-primary">SHOWCASE</span>
                        </h2>
                        <p className="panel-subtext">Scroll down to explore our services</p>
                        <div className="panel-scroll-hint">
                            <div className="panel-scroll-line" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Service Panels */}
            {panelsData.map((service, i) => (
                <section
                    key={i}
                    className={`layered-panel-service work-panel work-panel-service ${service.align === 'right' ? 'work-panel-reverse' : ''}`}
                    style={{ height: '100vh', zIndex: i + 2, backgroundColor: i % 2 === 0 ? '#030303' : '#050505' }}
                >
                    <div className="panel-grid-bg" />
                    <div className="panel-glow" />

                    <div className="panel-inner panel-split">
                        {/* Text side */}
                        <div className="panel-content">
                            <span className="panel-num">0{service.num}</span>
                            <h3 className="panel-title">
                                {service.title} <span className="text-accent-primary">{service.accent}</span>
                            </h3>
                            <p className="panel-desc">{service.desc}</p>
                            <button className="panel-btn">View More</button>
                        </div>

                        {/* Image side */}
                        <div className="panel-img-wrapper">
                            <div className="panel-img-glow" />
                            <img
                                src={service.img}
                                className="panel-img"
                            />
                        </div>
                    </div>
                </section>
            ))}
        </div>
    );
};

export default LayeredPinning;
