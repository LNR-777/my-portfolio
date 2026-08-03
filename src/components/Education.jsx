import React from 'react';
import { portfolioData } from '../data/portfolio';
import { FaGraduationCap } from 'react-icons/fa';

const Education = () => {
    const { education } = portfolioData;

    return (
        <section id="education" className="py-20 relative bg-slate-50 dark:bg-transparent transition-colors duration-300">
            {/* Background decoration */}
            <div className="absolute left-0 bottom-0 w-full h-1/2 bg-gradient-to-t from-slate-200 dark:from-slate-900 to-transparent -z-10"></div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold font-outfit text-slate-900 dark:text-white mb-16 text-center">
                    Education History
                </h2>

                <div className="space-y-8">
                    {education.map((edu, index) => (
                        <div key={index} className="glass-card p-6 md:p-8 rounded-xl flex flex-col md:flex-row gap-6 items-start md:items-center hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-colors duration-300 border border-slate-200 dark:border-slate-700/50">
                            <div className="flex-shrink-0 w-12 h-12 md:w-16 md:h-16 rounded-full bg-indigo-100 dark:bg-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                                <FaGraduationCap size={24} />
                            </div>

                             <div className="flex-grow w-full">
                                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-2">
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{edu.institution}</h3>
                                        <p className="text-indigo-600 dark:text-indigo-300 font-medium">{edu.degree}</p>
                                    </div>
                                    <div className="flex flex-col items-start sm:items-end gap-1.5">
                                        <span className="text-sm font-semibold text-slate-550 dark:text-slate-400 px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full border border-slate-200 dark:border-slate-700/50">
                                            {edu.period}
                                        </span>
                                        {edu.score && (
                                            <span className="text-xs font-bold text-indigo-650 dark:text-indigo-400 px-2.5 py-0.5 bg-indigo-50 dark:bg-indigo-900/30 rounded-full border border-indigo-100 dark:border-indigo-900/50">
                                                {edu.score}
                                            </span>
                                        )}
                                    </div>
                                </div>
                                {edu.details && edu.details.length > 0 && (
                                    <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700/50">
                                        <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 mb-2 uppercase tracking-wider">Relevant Coursework</p>
                                        <div className="flex flex-wrap gap-1.5">
                                            {edu.details.map((detail, idx) => (
                                                <span 
                                                    key={idx} 
                                                    className="text-xs font-medium px-2.5 py-1 bg-slate-50 dark:bg-slate-900/50 text-slate-600 dark:text-slate-400 rounded-md border border-slate-250 dark:border-slate-700/40"
                                                >
                                                    {detail}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Education;
