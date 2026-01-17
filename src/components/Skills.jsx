import React from 'react';
import { portfolioData } from '../data/portfolio';

const Skills = () => {
    const { skills } = portfolioData;

    return (
        <section id="skills" className="py-20 bg-slate-900/50">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold font-outfit text-white mb-12 flex items-center justify-center">
                    <span className="w-2 h-8 bg-emerald-500 mr-4 rounded-full"></span>
                    Technical Skills
                </h2>

                <div className="glass-card p-10 rounded-2xl border-t-4 border-t-emerald-500">
                    <div className="flex flex-wrap justify-center gap-4">
                        {skills.technical.map((skill, index) => (
                            <div
                                key={index}
                                className="group relative"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-200"></div>
                                <div className="relative bg-slate-800 px-6 py-3 rounded-lg border border-slate-700 hover:border-emerald-500/50 flex items-center justify-center transition-all duration-200 cursor-default">
                                    <span className="text-slate-300 font-medium tracking-wide group-hover:text-white">{skill}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-12 pt-10 border-t border-slate-700">
                        <h3 className="text-xl font-semibold text-center text-slate-300 mb-8">Professional Skills</h3>
                        <div className="flex flex-wrap justify-center gap-6">
                            {skills.soft.map((skill, index) => (
                                <span key={index} className="flex items-center text-emerald-400 font-medium">
                                    <span className="w-2 h-2 bg-emerald-500 rounded-full mr-3 animate-pulse"></span>
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
