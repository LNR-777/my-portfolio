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
        <section id="contact" className="py-20 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 relative transition-colors duration-300">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-4xl font-bold font-outfit text-slate-900 dark:text-white mb-8">Let's Connect</h2>
                <p className="text-xl text-slate-600 dark:text-slate-400 mb-12 max-w-2xl mx-auto">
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

                    <div className="text-slate-400 dark:text-slate-500 text-sm font-semibold">OR</div>

                    <a
                        href={`tel:${personalInfo.phone}`}
                        className="flex items-center px-8 py-4 bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50 backdrop-blur-md rounded-full text-slate-800 dark:text-white font-bold text-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-all transform hover:-translate-y-1 shadow-sm dark:shadow-none"
                    >
                        <FaPhone className="mr-3 text-sky-500 dark:text-sky-400" />
                        {personalInfo.phone}
                    </a>
                </div>

                <div className="border-t border-slate-200 dark:border-slate-800 pt-8 mt-8 transition-colors duration-300">
                    <div className="flex justify-center space-x-8 mb-8">
                        {personalInfo.social.map((social, index) => (
                            <a
                                key={index}
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-slate-500 dark:text-slate-400 hover:text-sky-500 dark:hover:text-white transition-colors text-2xl"
                            >
                                {getIcon(social.icon)}
                            </a>
                        ))}
                    </div>
                    <p className="text-slate-500 dark:text-slate-600 text-sm">
                        © {new Date().getFullYear()} {personalInfo.name}. All Rights Reserved.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Contact;
