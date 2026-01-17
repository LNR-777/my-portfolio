import React from 'react';
import { portfolioData } from '../data/portfolio';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const Projects = () => {
    const { projects } = portfolioData;

    return (
        <section id="projects" className="py-20 relative">
            {/* Background decoration */}
            <div className="absolute right-0 top-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] -z-10"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold font-outfit text-white mb-16 flex items-center">
                    <span className="w-2 h-8 bg-purple-500 mr-4 rounded-full"></span>
                    Featured Projects
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <div key={index} className="glass-card rounded-xl overflow-hidden hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-300 group flex flex-col h-full">
                            <div className="p-8 flex flex-col flex-grow">
                                <div className="flex justify-between items-start mb-4">
                                    {/* Links could go here if available in data, simplified for resume match */}
                                </div>

                                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors">
                                    {project.title}
                                </h3>

                                <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                                    {project.description}
                                </p>

                                <div className="mb-6 flex-grow">
                                    <h4 className="text-sm font-semibold text-slate-300 mb-2 uppercase tracking-wide opacity-70">Key Features</h4>
                                    <ul className="text-sm text-slate-500 space-y-2">
                                        {project.details.slice(0, 2).map((detail, i) => (
                                            <li key={i} className="line-clamp-2">• {detail}</li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="flex flex-wrap gap-2 mt-auto pt-6 border-t border-slate-700/50">
                                    {project.techStack.map((tech, i) => (
                                        <span
                                            key={i}
                                            className="text-xs font-medium px-2.5 py-1 bg-slate-800/50 text-slate-300 rounded border border-slate-700 hover:border-purple-500/50 hover:text-white transition-colors"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
