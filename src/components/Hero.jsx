import React from 'react';
import { portfolioData } from '../data/portfolio';
import { FaGithub, FaLinkedin, FaGlobe, FaEnvelope } from 'react-icons/fa';

const Hero = () => {
    const { personalInfo } = portfolioData;

    const getIcon = (iconName) => {
        switch (iconName) {
            case 'FaGithub': return <FaGithub />;
            case 'FaLinkedin': return <FaLinkedin />;
            case 'FaGlobe': return <FaGlobe />;
            default: return null;
        }
    };

    return (
        <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
                <div className="absolute top-20 left-10 w-72 h-72 bg-sky-500/20 rounded-full blur-[100px] animate-pulse"></div>
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-500/20 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '2s' }}></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
                <div className="space-y-6">
                    <h2 className="text-sky-400 font-semibold tracking-wider uppercase animate-fade-in-up">
                        Hello, I'm
                    </h2>
                    <h1 className="text-5xl md:text-7xl font-bold font-outfit text-white tracking-tight animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                        {personalInfo.name}
                    </h1>
                    <h3 className="text-2xl md:text-3xl text-slate-400 font-medium animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                        {personalInfo.title}
                    </h3>

                    <p className="max-w-2xl mx-auto text-slate-400 text-lg leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                        Driven by curiosity and code. I build scalable applications and solving complex problems with Java and Modern Web Technologies.
                    </p>

                    <div className="flex justify-center space-x-6 pt-8 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                        {personalInfo.social.map((social, index) => (
                            <a
                                key={index}
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-slate-400 hover:text-sky-400 transition-all duration-300 transform hover:scale-110 text-2xl"
                            >
                                {getIcon(social.icon)}
                            </a>
                        ))}
                        <a
                            href={`mailto:${personalInfo.email}`}
                            className="text-slate-400 hover:text-sky-400 transition-all duration-300 transform hover:scale-110 text-2xl"
                        >
                            <FaEnvelope />
                        </a>
                    </div>

                    <div className="pt-10 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
                        <a
                            href="#contact"
                            className="px-8 py-3 bg-gradient-to-r from-sky-500 to-indigo-600 rounded-full text-white font-semibold hover:shadow-lg hover:shadow-sky-500/30 transition-all duration-300 transform hover:-translate-y-1"
                        >
                            Get In Touch
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
