import React from 'react';
import { portfolioData } from '../data/portfolio';
import { FaCertificate } from 'react-icons/fa';

const Certifications = () => {
    const { certifications } = portfolioData;

    return (
        <section id="certifications" className="py-20 bg-slate-100/50 dark:bg-slate-900/30 transition-colors duration-300">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold font-outfit text-slate-900 dark:text-white mb-12 flex items-center justify-end">
                    Certifications
                    <span className="w-2 h-8 bg-pink-500 ml-4 rounded-full"></span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {certifications.map((cert, index) => (
                        <div key={index} className="glass-card bg-white dark:bg-slate-800/40 p-8 rounded-2xl relative overflow-hidden group border border-slate-200 dark:border-slate-700/50">
                            <div className="absolute top-0 right-0 w-24 h-24 bg-pink-500/10 rounded-bl-full -mr-4 -mt-4 transition-all duration-300 group-hover:scale-110"></div>

                            <div className="flex justify-between items-start mb-6 gap-2">
                                <div className="flex items-start">
                                    <FaCertificate className="text-pink-600 dark:text-pink-500 text-2xl mr-3 mt-1 flex-shrink-0" />
                                    <div>
                                        <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-tight">{cert.title}</h3>
                                        {cert.issuer && (
                                            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">{cert.issuer}</p>
                                        )}
                                    </div>
                                </div>
                                {cert.year && (
                                    <span className="text-xs font-bold text-pink-600 dark:text-pink-400 bg-pink-50 dark:bg-pink-900/20 px-2.5 py-1 rounded-full border border-pink-100 dark:border-pink-900/40 whitespace-nowrap">
                                        {cert.year}
                                    </span>
                                )}
                            </div>

                            <ul className="space-y-2">
                                {cert.description.map((item, i) => (
                                    <li key={i} className="flex items-start text-slate-600 dark:text-slate-400 text-sm">
                                        <span className="mr-2 mt-1.5 w-1 h-1 bg-pink-500/50 rounded-full"></span>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Certifications;
