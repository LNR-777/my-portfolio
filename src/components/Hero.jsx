import React, { useState } from 'react';
import { portfolioData } from '../data/portfolio';
import { FaGithub, FaLinkedin, FaGlobe, FaEnvelope } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { WEB3FORMS_ACCESS_KEY } from '../config/automation';
import { X } from 'lucide-react';

const TerminalWindow = () => {
    return (
        <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.4, type: "spring" }}
            className="w-full max-w-lg mx-auto bg-[#1e1e1e] rounded-xl overflow-hidden shadow-2xl shadow-sky-900/20 border border-slate-700/50 backdrop-blur-sm"
        >
            <div className="flex items-center px-4 py-3 bg-[#2d2d2d] border-b border-slate-700/50">
                <div className="flex space-x-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <div className="mx-auto flex-1 text-center text-xs text-slate-400 font-mono">
                    Developer.java
                </div>
            </div>
            <div className="p-6 font-mono text-sm sm:text-base leading-relaxed text-slate-300 text-left overflow-x-auto">
                <p><span className="text-pink-500">public class</span> <span className="text-yellow-300">Developer</span> {'{'}</p>
                <p className="ml-4 mt-2"><span className="text-pink-500">String</span> name = <span className="text-green-400">"Lakhan Reddy"</span>;</p>
                <p className="ml-4"><span className="text-pink-500">String</span> role = <span className="text-green-400">"Software Engineer"</span>;</p>
                <p className="ml-4 mt-2"><span className="text-sky-400">List</span>&lt;<span className="text-pink-500">String</span>&gt; tech = Arrays.asList(</p>
                <p className="ml-8 text-green-400">"Java", "Spring Boot", "Microservices", "Docker", "SQL"</p>
                <p className="ml-4">);</p>
                <br/>
                <p className="ml-4"><span className="text-pink-500">public void</span> <span className="text-yellow-300">buildAwesomeThings</span>() {'{'}</p>
                <p className="ml-8"><span className="text-sky-400">System</span>.out.println(<span className="text-green-400">"Let's write clean code!"</span>);</p>
                <p className="ml-4">{'}'}</p>
                <p>{'}'}</p>
            </div>
        </motion.div>
    );
};

const Hero = () => {
    const { personalInfo } = portfolioData;
    const [showResumeModal, setShowResumeModal] = useState(false);
    const [resumeData, setResumeData] = useState({ name: '', email: '' });
    const [status, setStatus] = useState('idle');

    const getIcon = (iconName) => {
        switch (iconName) {
            case 'FaGithub': return <FaGithub />;
            case 'FaLinkedin': return <FaLinkedin />;
            case 'FaGlobe': return <FaGlobe />;
            default: return null;
        }
    };

    const handleResumeSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');
        
        const triggerDownload = () => {
            const link = document.createElement('a');
            link.href = `${import.meta.env.BASE_URL}lakhan-resume.pdf`;
            link.download = "Lakhan-Reddy-Resume.pdf";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        };

        try {
            // Attempt to send data to Web3Forms
            await fetch("https://api.web3forms.com/submit", {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    access_key: WEB3FORMS_ACCESS_KEY,
                    subject: "Someone Downloaded Your Resume!",
                    from_name: resumeData.name,
                    email: resumeData.email,
                    message: `${resumeData.name} (${resumeData.email}) just downloaded your resume from the portfolio website!`,
                })
            }).catch(() => console.warn("Webhook unavailable, bypassing..."));
            
            setStatus('success');
            triggerDownload();

            setTimeout(() => {
                setShowResumeModal(false);
                setStatus('idle');
                setResumeData({ name: '', email: '' });
            }, 1500);
        } catch (error) {
            console.error("Resume download tracking failed:", error);
            setStatus('success'); // Still show success so user isn't punished
            triggerDownload();    // Give them the resume anyway!
            
            setTimeout(() => {
                setShowResumeModal(false);
                setStatus('idle');
                setResumeData({ name: '', email: '' });
            }, 1500);
        }
    };

    return (
        <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20 pb-10">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
                <div className="absolute top-20 left-10 w-72 h-72 bg-sky-500/10 dark:bg-sky-500/20 rounded-full blur-[100px] animate-pulse"></div>
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-500/10 dark:bg-indigo-500/20 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '2s' }}></div>
            </div>

            {/* Resume Download Modal */}
            <AnimatePresence>
                {showResumeModal && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 dark:bg-black/60 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="bg-white dark:bg-slate-800 w-full max-w-md p-8 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-700 relative"
                        >
                            <button
                                onClick={() => setShowResumeModal(false)}
                                className="absolute top-6 right-6 p-2 bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white rounded-full transition-colors"
                            >
                                <X size={20} />
                            </button>
                            <h3 className="text-2xl font-bold font-outfit text-slate-900 dark:text-white mb-2">Download Resume</h3>
                            <p className="text-slate-600 dark:text-slate-400 mb-6 font-medium">Please enter your details to view and download my complete resume.</p>
                            
                            <form onSubmit={handleResumeSubmit} className="space-y-4 text-left">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Full Name</label>
                                    <input required type="text" value={resumeData.name} onChange={(e) => setResumeData({...resumeData, name: e.target.value})} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900/50 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all outline-none text-slate-900 dark:text-white" placeholder="John Doe" />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Email Address</label>
                                    <input required type="email" value={resumeData.email} onChange={(e) => setResumeData({...resumeData, email: e.target.value})} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900/50 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all outline-none text-slate-900 dark:text-white" placeholder="john@company.com" />
                                </div>
                                <button
                                    type="submit"
                                    disabled={status === 'loading' || status === 'success'}
                                    className="w-full py-4 mt-4 bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-sky-500/25 disabled:opacity-70 disabled:cursor-not-allowed text-lg"
                                >
                                    {status === 'loading' ? 'Processing...' : status === 'success' ? 'Downloading...' : 'Download PDF'}
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    
                    {/* Text Column */}
                    <div className="space-y-6 text-center lg:text-left">
                        <motion.h2 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="text-sky-500 dark:text-sky-400 font-semibold tracking-wider uppercase"
                        >
                            Hello, I'm
                        </motion.h2>
                        
                        <motion.h1 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="text-5xl md:text-7xl font-bold font-outfit text-slate-900 dark:text-white tracking-tight"
                        >
                            {personalInfo.name}
                        </motion.h1>
                        
                        <motion.h3 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="text-2xl md:text-3xl text-slate-600 dark:text-slate-400 font-medium"
                        >
                            {personalInfo.title}
                        </motion.h3>

                        <motion.p 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="max-w-2xl mx-auto lg:mx-0 text-slate-600 dark:text-slate-400 text-lg leading-relaxed"
                        >
                            Driven by curiosity and code. I build scalable applications and solve complex problems with Java and Modern Web Technologies.
                        </motion.p>

                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                            className="flex justify-center lg:justify-start space-x-6 pt-6"
                        >
                            {personalInfo.social.map((social, index) => (
                                <a
                                    key={index}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-slate-600 dark:text-slate-400 hover:text-sky-500 dark:hover:text-sky-400 transition-all duration-300 transform hover:scale-110 text-2xl"
                                >
                                    {getIcon(social.icon)}
                                </a>
                            ))}
                            <a
                                href={`mailto:${personalInfo.email}`}
                                className="text-slate-600 dark:text-slate-400 hover:text-sky-500 dark:hover:text-sky-400 transition-all duration-300 transform hover:scale-110 text-2xl"
                            >
                                <FaEnvelope />
                            </a>
                        </motion.div>

                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.5 }}
                            className="pt-8 flex flex-wrap justify-center lg:justify-start gap-4"
                        >
                            <a
                                href="#contact"
                                className="px-8 py-3 bg-gradient-to-r from-sky-500 to-indigo-600 rounded-full text-white font-semibold hover:shadow-lg hover:shadow-sky-500/30 transition-all duration-300 transform hover:-translate-y-1 inline-block"
                            >
                                Get In Touch
                            </a>
                            <button
                                onClick={() => setShowResumeModal(true)}
                                className="px-8 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full text-slate-800 dark:text-white font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 inline-block"
                            >
                                Download Resume
                            </button>
                        </motion.div>
                    </div>

                    {/* Terminal Column */}
                    <div className="hidden md:block">
                        <TerminalWindow />
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Hero;
