import React from 'react';
import { portfolioData } from '../data/portfolio';
import { motion } from 'framer-motion';

const Skills = () => {
    const { skills } = portfolioData;

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { type: "spring", stiffness: 100 }
        }
    };

    return (
        <section id="skills" className="py-20 bg-slate-100 dark:bg-slate-900/50 transition-colors duration-300">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.h2 
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-3xl font-bold font-outfit text-slate-900 dark:text-white mb-12 flex items-center justify-center"
                >
                    <span className="w-2 h-8 bg-sky-500 mr-4 rounded-full"></span>
                    Technical Skills
                </motion.h2>

                <motion.div 
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={containerVariants}
                    className="bg-white dark:bg-slate-800/80 p-8 md:p-10 rounded-2xl border-t-4 border-t-sky-500 shadow-xl dark:shadow-none border border-slate-200 dark:border-slate-700/50 backdrop-blur-md transition-colors duration-300"
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {skills.technical.map((cat, index) => (
                            <motion.div
                                variants={itemVariants}
                                whileHover={{ y: -5 }}
                                key={index}
                                className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded-xl border border-slate-200 dark:border-slate-700/80 hover:border-sky-500/30 transition-all duration-300 flex flex-col group"
                            >
                                <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center">
                                    <span className="w-1.5 h-5 bg-sky-500 mr-2 rounded-full"></span>
                                    {cat.category}
                                </h4>
                                <div className="flex flex-wrap gap-2 mt-auto">
                                    {cat.items.map((item, i) => (
                                        <span
                                            key={i}
                                            className="text-xs font-semibold px-3 py-1.5 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg border border-slate-200 dark:border-slate-700/60"
                                        >
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="mt-12 pt-10 border-t border-slate-200 dark:border-slate-700 transition-colors duration-300">
                        <motion.h3 
                            variants={itemVariants}
                            className="text-xl font-semibold text-center text-slate-800 dark:text-slate-300 mb-8"
                        >
                            Professional Skills
                        </motion.h3>
                        <motion.div 
                            variants={containerVariants}
                            className="flex flex-wrap justify-center gap-6"
                        >
                            {skills.soft.map((skill, index) => (
                                <motion.span 
                                    variants={itemVariants}
                                    key={index} 
                                    className="flex items-center text-sky-600 dark:text-sky-400 font-medium px-4 py-2 bg-sky-50 dark:bg-sky-900/20 rounded-full"
                                >
                                    <span className="w-2 h-2 bg-sky-500 rounded-full mr-3 animate-pulse"></span>
                                    {skill}
                                </motion.span>
                            ))}
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Skills;
