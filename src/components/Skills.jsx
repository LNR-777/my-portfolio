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
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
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
                    className="bg-white dark:bg-slate-800/80 p-10 rounded-2xl border-t-4 border-t-sky-500 shadow-xl dark:shadow-none border border-slate-200 dark:border-slate-700/50 backdrop-blur-md transition-colors duration-300"
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {Object.entries(skills.categories).map(([category, items], catIndex) => (
                            <div key={catIndex} className="bg-slate-50/50 dark:bg-slate-900/40 p-6 rounded-xl border border-slate-200 dark:border-slate-700 transition-all duration-300">
                                <h4 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-4 capitalize flex items-center">
                                    <span className="w-1.5 h-4 bg-sky-500 mr-2 rounded-full"></span>
                                    {category.replace(/([A-Z])/g, ' $1').replace('devops And Tools', 'DevOps & Tools').replace('devopsAndTools', 'DevOps & Tools')}
                                </h4>
                                <div className="flex flex-wrap gap-2.5">
                                    {items.map((skill, index) => (
                                        <motion.div
                                            variants={itemVariants}
                                            whileHover={{ scale: 1.05, y: -2 }}
                                            whileTap={{ scale: 0.95 }}
                                            key={index}
                                            className="group relative"
                                        >
                                            <div className="absolute inset-0 bg-gradient-to-r from-sky-400 to-indigo-500 rounded-lg blur opacity-0 group-hover:opacity-30 transition duration-300"></div>
                                            <div className="relative bg-white dark:bg-slate-800 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 group-hover:border-sky-500/50 flex items-center justify-center transition-all duration-300 cursor-default">
                                                <span className="text-slate-700 dark:text-slate-300 text-sm font-medium tracking-wide group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                                                    {skill}
                                                </span>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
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
