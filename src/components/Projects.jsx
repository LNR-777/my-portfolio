import React, { useState, useEffect } from 'react';
import { portfolioData } from '../data/portfolio';
import { FaGithub, FaCode, FaBook } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, GitBranch, Clock, Layers, Wrench, Image as ImageIcon, ArrowUpRight } from 'lucide-react';

const Projects = () => {
    const { projects, dailyWork } = portfolioData;
    const [selectedProject, setSelectedProject] = useState(null);
    const [activeTab, setActiveTab] = useState('build'); // 'build' | 'support'

    useEffect(() => {
        if (selectedProject) {
            document.body.style.overflow = 'hidden';
            setActiveTab('build');
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [selectedProject]);

    return (
        <section id="projects" className="py-20 bg-white dark:bg-[#090d16] relative transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-3">
                    <div>
                        <p className="text-xs font-mono uppercase tracking-widest text-sky-600 dark:text-sky-400 mb-1">
                            Systems &amp; Case Studies
                        </p>
                        <h2 className="text-3xl font-bold font-outfit text-slate-900 dark:text-white flex items-center">
                            <span className="w-1.5 h-7 bg-sky-500 mr-3 rounded-sm"></span>
                            Featured Projects
                        </h2>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                        Click any project to inspect both its <span className="font-semibold text-slate-800 dark:text-slate-200">Architecture</span> and <span className="font-semibold text-emerald-600 dark:text-emerald-400">Troubleshooting / RCA</span> notes.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-40px" }}
                            transition={{ duration: 0.35, delay: index * 0.05 }}
                            whileHover={{ y: -4 }}
                            onClick={() => setSelectedProject(project)}
                            className="bg-slate-50/70 dark:bg-slate-900/70 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-sky-500/60 dark:hover:border-sky-500/50 transition-all duration-200 group flex flex-col h-full cursor-pointer p-6 sm:p-7"
                        >
                            <div className="flex items-center justify-between gap-2 mb-3">
                                <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded bg-sky-500/10 text-sky-700 dark:text-sky-400 border border-sky-500/20">
                                    {project.roleBadge || 'Engineering'}
                                </span>
                                <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                                    {project.period}
                                </span>
                            </div>

                            <div className="flex items-start justify-between gap-3 mb-2">
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                                    {project.title}
                                </h3>
                                <ArrowUpRight size={18} className="text-slate-400 group-hover:text-sky-500 shrink-0 mt-1 transition-colors" />
                            </div>

                            <p className="text-slate-600 dark:text-slate-400 text-sm mb-5 leading-relaxed flex-grow">
                                {project.description}
                            </p>

                            <div className="flex flex-wrap gap-1.5 mt-auto pt-4 border-t border-slate-200 dark:border-slate-800">
                                {project.techStack.map((tech, i) => (
                                    <span
                                        key={i}
                                        className="text-xs font-mono px-2.5 py-1 bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-300 rounded-md border border-slate-200 dark:border-slate-800"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Daily Work & Learning Section */}
                <div className="mt-20">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                        <div className="flex items-center">
                            <span className="w-1.5 h-6 bg-emerald-500 mr-3 rounded-sm"></span>
                            <h3 className="text-xl font-bold font-outfit text-slate-900 dark:text-white">Daily Work &amp; Learning</h3>
                        </div>
                        <span className="text-xs font-mono text-slate-500 dark:text-slate-400">Active GitHub repositories</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {dailyWork.map((repo, index) => (
                            <a
                                key={index}
                                href={repo.gitUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex flex-col bg-slate-50/70 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl p-6 hover:border-emerald-500/60 transition-all duration-200 cursor-pointer"
                            >
                                <div className="flex items-start justify-between mb-4">
                                    <div className="flex items-center space-x-3">
                                        <div className="p-2 bg-emerald-500/10 border border-emerald-500/20 rounded-lg">
                                            {repo.type === 'Interview Prep' ? (
                                                <FaCode className="text-emerald-600 dark:text-emerald-400 text-base" />
                                            ) : (
                                                <FaBook className="text-emerald-600 dark:text-emerald-400 text-base" />
                                            )}
                                        </div>
                                        <span className="text-xs font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400">{repo.type}</span>
                                    </div>
                                    <div className="flex items-center space-x-1.5 text-slate-400 dark:text-slate-500 text-xs font-mono">
                                        <Clock size={12} />
                                        <span>{repo.updatedAt}</span>
                                    </div>
                                </div>

                                <div className="flex items-center space-x-2 mb-2">
                                    <GitBranch size={14} className="text-slate-400 dark:text-slate-500" />
                                    <h4 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                                        {repo.title}
                                    </h4>
                                </div>

                                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4 flex-grow">
                                    {repo.description}
                                </p>

                                <div className="flex flex-wrap gap-1.5 mb-4">
                                    {repo.techStack.map((tech, i) => (
                                        <span
                                            key={i}
                                            className="text-xs font-mono px-2.5 py-0.5 bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-300 rounded border border-slate-200 dark:border-slate-800"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-800">
                                    <div className="flex items-center space-x-2 text-slate-500 dark:text-slate-400 text-xs font-mono">
                                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                                        <span>{repo.language}</span>
                                    </div>
                                    <div className="flex items-center space-x-1.5 text-slate-600 dark:text-slate-300 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors text-xs font-mono font-semibold">
                                        <FaGithub size={14} />
                                        <span>View Repo</span>
                                        <ExternalLink size={12} />
                                    </div>
                                </div>
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            {/* Case Study Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
                        onClick={() => setSelectedProject(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.96, opacity: 0, y: 12 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.96, opacity: 0, y: 12 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-white dark:bg-slate-900 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 relative"
                        >
                            <button
                                onClick={() => setSelectedProject(null)}
                                aria-label="Close modal"
                                className="absolute top-5 right-5 p-2 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white rounded-lg transition-colors"
                            >
                                <X size={20} />
                            </button>

                            <div className="p-6 sm:p-10">
                                <div className="flex flex-wrap items-center gap-2 mb-2">
                                    <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20">
                                        {selectedProject.roleBadge || 'Case Study'}
                                    </span>
                                    <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                                        {selectedProject.period}
                                    </span>
                                </div>

                                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-3 pr-10">
                                    {selectedProject.title}
                                </h2>

                                <p className="text-base text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                                    {selectedProject.description}
                                </p>

                                {/* Tabs: Architecture vs Troubleshooting */}
                                <div className="flex space-x-2 border-b border-slate-200 dark:border-slate-800 mb-6">
                                    <button
                                        type="button"
                                        onClick={() => setActiveTab('build')}
                                        className={`flex items-center space-x-2 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${activeTab === 'build'
                                            ? 'border-sky-500 text-sky-600 dark:text-sky-400'
                                            : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                                            }`}
                                    >
                                        <Layers size={15} />
                                        <span>Architecture &amp; Build</span>
                                    </button>
                                    {selectedProject.supportHighlights && selectedProject.supportHighlights.length > 0 && (
                                        <button
                                            type="button"
                                            onClick={() => setActiveTab('support')}
                                            className={`flex items-center space-x-2 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${activeTab === 'support'
                                                ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400'
                                                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                                                }`}
                                        >
                                            <Wrench size={15} />
                                            <span>Troubleshooting &amp; Reliability</span>
                                        </button>
                                    )}
                                </div>

                                {/* Tab Content */}
                                <div className="mb-8">
                                    {activeTab === 'build' ? (
                                        <ul className="space-y-3">
                                            {selectedProject.details.map((detail, i) => (
                                                <li key={i} className="flex items-start text-sm sm:text-base text-slate-700 dark:text-slate-300">
                                                    <span className="text-sky-500 font-mono mr-3 mt-0.5">0{i + 1}.</span>
                                                    <span className="leading-relaxed">{detail}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    ) : (
                                        <ul className="space-y-3">
                                            {selectedProject.supportHighlights.map((item, i) => (
                                                <li key={i} className="flex items-start text-sm sm:text-base text-slate-700 dark:text-slate-300 bg-emerald-50/50 dark:bg-emerald-950/20 p-3.5 rounded-lg border border-emerald-200/70 dark:border-emerald-900/50">
                                                    <span className="text-emerald-600 dark:text-emerald-400 font-mono mr-3 mt-0.5">[RCA]</span>
                                                    <span className="leading-relaxed">{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>

                                {/* Media Gallery / Slot */}
                                <div className="mb-8">
                                    <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3 flex items-center space-x-2">
                                        <ImageIcon size={14} />
                                        <span>Screenshots &amp; Demo Walkthrough</span>
                                    </h4>
                                    {selectedProject.media && selectedProject.media.length > 0 ? (
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            {selectedProject.media.map((item, idx) => (
                                                <div key={idx} className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
                                                    {item.type === 'video' ? (
                                                        <video src={item.src} controls className="w-full h-48 object-cover" />
                                                    ) : (
                                                        <img src={item.src} alt={item.caption || selectedProject.title} className="w-full h-48 object-cover" />
                                                    )}
                                                    {item.caption && (
                                                        <p className="p-2.5 text-xs font-mono text-slate-600 dark:text-slate-400">{item.caption}</p>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="p-4 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-950/40 text-xs font-mono text-slate-500 dark:text-slate-400">
                                            Visual walkthrough slot ready — add screenshots or demo clips to <code className="text-sky-600 dark:text-sky-400">public/media/</code> and link them in <code className="text-sky-600 dark:text-sky-400">portfolio.js</code>.
                                        </div>
                                    )}
                                </div>

                                {/* Tech Stack */}
                                <div className="mb-8">
                                    <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">Tech Stack</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {selectedProject.techStack.map((tech, i) => (
                                            <span
                                                key={i}
                                                className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-md text-xs font-mono border border-slate-200 dark:border-slate-700"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {selectedProject.gitUrl && (
                                    <div className="pt-5 border-t border-slate-200 dark:border-slate-800">
                                        <a
                                            href={selectedProject.gitUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center space-x-2 px-5 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold text-sm rounded-lg hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors"
                                        >
                                            <FaGithub size={18} />
                                            <span>View Repository on GitHub</span>
                                            <ExternalLink size={14} />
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
