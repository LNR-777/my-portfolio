import React from 'react';
import { portfolioData } from '../data/portfolio';
import { motion } from 'framer-motion';
import { Terminal, Sparkles } from 'lucide-react';

const CATEGORY_LABELS = {
    technicalSupportAndSystems: 'Technical Support, OS & Networking',
    backendAndMicroservices: 'Backend & Microservices',
    databasesAndDevOps: 'Databases & DevOps',
    concepts: 'Engineering Concepts'
};

const Skills = () => {
    const { skills } = portfolioData;

    return (
        <section id="skills" className="py-20 bg-slate-100/70 dark:bg-slate-900/40 border-y border-slate-200/80 dark:border-slate-800/80 transition-colors duration-300">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-3">
                    <div>
                        <p className="text-xs font-mono uppercase tracking-widest text-sky-600 dark:text-sky-400 mb-1">
                            Capability Matrix
                        </p>
                        <h2 className="text-3xl font-bold font-outfit text-slate-900 dark:text-white flex items-center">
                            <span className="w-1.5 h-7 bg-sky-500 mr-3 rounded-sm"></span>
                            Technical Skills
                        </h2>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                        Core backend &amp; support stack, plus foundational Python &amp; AI/data skills.
                    </p>
                </div>

                {/* Highlighted Core Strip (featuring Linux prominently) */}
                {skills.highlightedCore && (
                    <div className="mb-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                        {skills.highlightedCore.map((item) => (
                            <motion.div
                                key={item.name}
                                whileHover={{ y: -2 }}
                                className={`p-3.5 rounded-xl border transition-colors ${item.name === 'Linux'
                                    ? 'bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-700/70'
                                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                                    }`}
                            >
                                <div className="flex items-center justify-between mb-1">
                                    <span className="text-sm font-bold text-slate-900 dark:text-white">{item.name}</span>
                                    {item.name === 'Linux' && <Terminal size={14} className="text-emerald-600 dark:text-emerald-400" />}
                                </div>
                                <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 leading-snug">
                                    {item.tag}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                )}

                {/* Primary Categories */}
                <div className="bg-white dark:bg-slate-900/80 p-6 md:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {Object.entries(skills.categories).map(([category, items]) => (
                            <div
                                key={category}
                                className="bg-slate-50/70 dark:bg-slate-950/50 p-5 rounded-xl border border-slate-200/80 dark:border-slate-800"
                            >
                                <h3 className="text-sm font-mono uppercase tracking-wider font-semibold text-slate-800 dark:text-slate-200 mb-4 flex items-center">
                                    <span className="w-1.5 h-3.5 bg-sky-500 mr-2.5 rounded-sm"></span>
                                    {CATEGORY_LABELS[category] || category}
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {items.map((skill) => (
                                        <span
                                            key={skill}
                                            className="px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700/80 hover:border-sky-500/60 transition-colors"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Secondary Skills: Python, Excel, Prompt Engineering, LLMs & Data */}
                    {skills.secondary && (
                        <div className="mt-8 pt-7 border-t border-slate-200 dark:border-slate-800">
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                                <div className="flex items-center space-x-2">
                                    <Sparkles size={15} className="text-amber-500" />
                                    <h3 className="text-sm font-mono uppercase tracking-wider font-semibold text-slate-800 dark:text-slate-200">
                                        Secondary Skills — Python, Data &amp; AI Basics
                                    </h3>
                                </div>
                                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20">
                                    Working Knowledge
                                </span>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                                {skills.secondary.map((item) => (
                                    <div
                                        key={item.name}
                                        className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800"
                                    >
                                        <div className="text-sm font-semibold text-slate-900 dark:text-white">
                                            {item.name}
                                        </div>
                                        <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                                            {item.note}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Professional / Support Soft Skills */}
                    <div className="mt-8 pt-7 border-t border-slate-200 dark:border-slate-800">
                        <h3 className="text-xs font-mono uppercase tracking-wider text-center text-slate-500 dark:text-slate-400 mb-4">
                            Operational &amp; Professional Strengths
                        </h3>
                        <div className="flex flex-wrap justify-center gap-2.5">
                            {skills.soft.map((skill) => (
                                <span
                                    key={skill}
                                    className="text-xs font-mono px-3 py-1.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                                >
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
