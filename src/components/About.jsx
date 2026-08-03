import React from 'react';
import { portfolioData } from '../data/portfolio';

const About = () => {
    const { personalInfo } = portfolioData;

    return (
        <section id="about" className="py-20 relative">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="glass-card p-8 md:p-12 rounded-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/10 rounded-full blur-[50px]"></div>

                    <h2 className="text-3xl font-bold font-outfit text-slate-900 dark:text-white mb-8 relative z-10 flex items-center">
                        <span className="w-2 h-8 bg-sky-500 mr-4 rounded-full"></span>
                        About Me
                    </h2>

                    <div className="prose prose-lg dark:prose-invert text-slate-700 dark:text-slate-300 relative z-10">
                        <p className="leading-loose text-lg">
                            {personalInfo.summary}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
