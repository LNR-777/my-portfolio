import React, { useState, useEffect } from 'react';
import { portfolioData } from '../data/portfolio';
import { FaGithub, FaFolder } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink } from 'lucide-react';

const Projects = () => {
    const { projects } = portfolioData;
    const [selectedProject, setSelectedProject] = useState(null);

    // Lock body scroll when modal is open
    useEffect(() => {
        if (selectedProject) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [selectedProject]);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 }
        }
    };

    const cardVariants = {
        hidden: { y: 30, opacity: 0 },
        visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100 } }
    };

    return (
        <section id="projects" className="py-20 bg-white dark:bg-[#0f172a] relative transition-colors duration-300">
            {/* Background decoration */}
            <div className="absolute right-0 top-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] -z-10"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.h2 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl font-bold font-outfit text-slate-900 dark:text-white mb-16 flex items-center"
                >
                    <span className="w-2 h-8 bg-purple-500 mr-4 rounded-full"></span>
                    Featured Projects
                </motion.h2>

                <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {projects.map((project, index) => (
                        <motion.div 
                            variants={cardVariants}
                            whileHover={{ y: -10 }}
                            key={index} 
                            onClick={() => setSelectedProject(project)}
                            className="bg-slate-50 dark:bg-slate-800/80 rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-purple-500/20 dark:hover:shadow-purple-500/10 border border-slate-200 dark:border-slate-700 transition-all duration-300 group flex flex-col h-full cursor-pointer backdrop-blur-sm"
                        >
                            <div className="p-8 flex flex-col flex-grow relative">
                                <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                                    <FaFolder className="text-6xl text-purple-500" />
                                </div>
                                <div className="flex justify-between items-start mb-4 z-10">
                                    <p className="text-purple-600 dark:text-purple-400 text-sm font-semibold tracking-wide uppercase">{project.period}</p>
                                </div>

                                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors z-10">
                                    {project.title}
                                </h3>

                                <p className="text-slate-600 dark:text-slate-400 text-sm mb-6 leading-relaxed z-10 flex-grow">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mt-auto pt-6 border-t border-slate-200 dark:border-slate-700/50 z-10">
                                    {project.techStack.map((tech, i) => (
                                        <span
                                            key={i}
                                            className="text-xs font-semibold px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full border border-purple-200 dark:border-purple-800/50"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>

            {/* Detailed Project Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 dark:bg-black/60 backdrop-blur-sm"
                        onClick={() => setSelectedProject(null)}
                    >
                        <motion.div 
                            initial={{ scale: 0.95, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.95, opacity: 0, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-white dark:bg-slate-800 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-700 relative"
                        >
                            <button 
                                onClick={() => setSelectedProject(null)}
                                className="absolute top-6 right-6 p-2 bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white rounded-full transition-colors"
                            >
                                <X size={24} />
                            </button>
                            
                            <div className="p-8 md:p-12">
                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-2 pr-12">{selectedProject.title}</h2>
                                <p className="text-purple-600 dark:text-purple-400 font-medium mb-6">{selectedProject.period}</p>
                                
                                <p className="text-lg text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">
                                    {selectedProject.description}
                                </p>

                                <div className="mb-10">
                                    <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2">Key Architecture & Details</h4>
                                    <ul className="space-y-4">
                                        {selectedProject.details.map((detail, i) => (
                                            <li key={i} className="flex items-start text-slate-700 dark:text-slate-300">
                                                <span className="text-purple-500 mr-3 mt-1 text-lg">•</span>
                                                <span className="leading-relaxed">{detail}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="mb-10">
                                    <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2">Technologies Used</h4>
                                    <div className="flex flex-wrap gap-3">
                                        {selectedProject.techStack.map((tech, i) => (
                                            <span
                                                key={i}
                                                className="px-4 py-2 bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 rounded-lg text-sm font-semibold border border-slate-200 dark:border-slate-700"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {selectedProject.gitUrl && (
                                    <div className="flex space-x-4 pt-6 border-t border-slate-200 dark:border-slate-700">
                                        <a 
                                            href={selectedProject.gitUrl} 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            className="flex items-center space-x-2 px-6 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-xl hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors"
                                        >
                                            <FaGithub size={20} />
                                            <span>View Repository</span>
                                            <ExternalLink size={16} className="ml-1 opacity-70" />
                                        </a>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Projects;
