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

                            <div className="flex items-center mb-6">
                                <FaCertificate className="text-pink-600 dark:text-pink-500 text-3xl mr-4 flex-shrink-0" />
                                <div>
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-tight">{cert.title}</h3>
                                    {(cert.issuer || cert.year) && (
                                        <p className="text-pink-600 dark:text-pink-400 text-sm font-medium mt-1">
                                            {cert.issuer} {cert.year && `• ${cert.year}`}
                                        </p>
                                    )}
                                </div>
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
