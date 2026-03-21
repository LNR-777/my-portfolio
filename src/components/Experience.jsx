import React from 'react';
import { portfolioData } from '../data/portfolio';

const Experience = () => {
    const { experience } = portfolioData;

    return (
        <section id="experience" className="py-20 bg-slate-100 dark:bg-slate-900/50 transition-colors duration-300">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold font-outfit text-slate-900 dark:text-white mb-16 flex items-center">
                    <span className="w-2 h-8 bg-indigo-500 mr-4 rounded-full"></span>
                    Experience
                </h2>

                <div className="space-y-12 relative border-l-2 border-slate-700 ml-4 md:ml-6 pl-8 md:pl-12">
                    {experience.map((exp, index) => (
                        <div key={index} className="relative group">
                            {/* Timeline Dot */}
                            <div className="absolute -left-[43px] md:-left-[59px] top-0 w-6 h-6 rounded-full bg-white dark:bg-slate-900 border-4 border-indigo-500 group-hover:bg-indigo-500 transition-colors duration-300"></div>

                            <div className="glass-card p-8 rounded-xl hover:border-indigo-500/30 transition-all duration-300 transform group-hover:-translate-y-1">
                                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1 group-hover:text-sky-500 dark:group-hover:text-sky-400 transition-colors">{exp.role}</h3>
                                        <h4 className="text-lg text-slate-600 dark:text-slate-300 font-medium">{exp.company}</h4>
                                    </div>
                                    <span className="inline-block px-4 py-1 mt-2 md:mt-0 bg-indigo-50 dark:bg-slate-800 text-indigo-600 dark:text-sky-400 text-sm font-semibold rounded-full border border-indigo-100 dark:border-slate-700 shadow-sm whitespace-nowrap">
                                        {exp.period}
                                    </span>
                                </div>

                                <ul className="space-y-3 mt-6">
                                    {exp.description.map((item, i) => (
                                        <li key={i} className="flex items-start text-slate-600 dark:text-slate-400 group/item">
                                            <span className="mr-3 mt-1.5 w-1.5 h-1.5 bg-indigo-500 rounded-full group-hover/item:bg-indigo-400 dark:group-hover/item:bg-sky-400 transition-colors"></span>
                                            <span className="leading-relaxed">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
