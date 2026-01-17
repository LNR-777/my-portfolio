import React from 'react';
import { portfolioData } from '../data/portfolio';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa';

const Contact = () => {
    const { personalInfo } = portfolioData;

    const getIcon = (iconName) => {
        switch (iconName) {
            case 'FaGithub': return <FaGithub />;
            case 'FaLinkedin': return <FaLinkedin />;
            default: return null;
        }
    };

    return (
        <section id="contact" className="py-20 bg-slate-900 relative">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-4xl font-bold font-outfit text-white mb-8">Let's Connect</h2>
                <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto">
                    I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                </p>

                <div className="flex flex-col md:flex-row justify-center items-center gap-6 mb-16">
                    <a
                        href={`mailto:${personalInfo.email}`}
                        className="flex items-center px-8 py-4 bg-gradient-to-r from-sky-500 to-indigo-600 rounded-full text-white font-bold text-lg hover:shadow-lg hover:shadow-sky-500/25 transition-all transform hover:-translate-y-1"
                    >
                        <FaEnvelope className="mr-3" />
                        Say Hello
                    </a>

                    <div className="text-slate-500 text-sm">OR</div>

                    <a
                        href={`tel:${personalInfo.phone}`}
                        className="flex items-center px-8 py-4 glass-card rounded-full text-white font-bold text-lg hover:bg-slate-800 transition-all transform hover:-translate-y-1"
                    >
                        <FaPhone className="mr-3 text-sky-400" />
                        {personalInfo.phone}
                    </a>
                </div>

                <div className="border-t border-slate-800 pt-8 mt-8">
                    <div className="flex justify-center space-x-8 mb-8">
                        {personalInfo.social.map((social, index) => (
                            <a
                                key={index}
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-slate-400 hover:text-white transition-colors text-2xl"
                            >
                                {getIcon(social.icon)}
                            </a>
                        ))}
                    </div>
                    <p className="text-slate-600 text-sm">
                        © {new Date().getFullYear()} {personalInfo.name}. All Rights Reserved.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Contact;
