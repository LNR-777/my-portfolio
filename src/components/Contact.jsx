import React, { useState } from 'react';
import { portfolioData } from '../data/portfolio';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa';
import { WEB3FORMS_ACCESS_KEY } from '../config/automation';

const Contact = () => {
    const { personalInfo } = portfolioData;
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState('idle');

    const getIcon = (iconName) => {
        switch (iconName) {
            case 'FaGithub': return <FaGithub />;
            case 'FaLinkedin': return <FaLinkedin />;
            default: return null;
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');
        try {
            await fetch("https://api.web3forms.com/submit", {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    access_key: WEB3FORMS_ACCESS_KEY,
                    subject: "New Contact Form Submission from Portfolio",
                    from_name: formData.name,
                    email: formData.email,
                    message: formData.message,
                })
            });
            setStatus('success');
            setFormData({ name: '', email: '', message: '' });
            setTimeout(() => setStatus('idle'), 3000);
        } catch (error) {
            console.error(error);
            setStatus('error');
            setTimeout(() => setStatus('idle'), 3000);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <section id="contact" className="py-20 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 relative transition-colors duration-300">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold font-outfit text-slate-900 dark:text-white mb-4">Let's Connect</h2>
                    <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                        I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Left Column: Contact Info */}
                    <div className="flex flex-col justify-center space-y-8">
                        <a
                            href={`mailto:${personalInfo.email}`}
                            className="flex items-center p-6 bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-sm dark:shadow-none group"
                        >
                            <div className="w-12 h-12 bg-sky-100 dark:bg-sky-500/20 text-sky-600 dark:text-sky-400 rounded-full flex items-center justify-center text-xl mr-6 group-hover:scale-110 transition-transform">
                                <FaEnvelope />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">Email Me</h3>
                                <p className="text-slate-600 dark:text-slate-400">{personalInfo.email}</p>
                            </div>
                        </a>

                        <a
                            href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                            className="flex items-center p-6 bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-sm dark:shadow-none group"
                        >
                            <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 rounded-full flex items-center justify-center text-xl mr-6 group-hover:scale-110 transition-transform">
                                <FaPhone />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">Call Me</h3>
                                <p className="text-slate-700 dark:text-slate-300 font-mono text-base tracking-wide">
                                    {personalInfo.phone}
                                </p>
                            </div>
                        </a>
                    </div>

                    {/* Right Column: Contact Form */}
                    <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-800/40 p-8 rounded-3xl border border-slate-200 dark:border-slate-700/50 shadow-sm dark:shadow-none">
                        <div className="space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Your Name</label>
                                <input required type="text" id="name" name="name" value={formData.name} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900/50 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent outline-none transition-all text-slate-900 dark:text-white" placeholder="John Doe" />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Your Email</label>
                                <input required type="email" id="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900/50 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent outline-none transition-all text-slate-900 dark:text-white" placeholder="john@example.com" />
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Message</label>
                                <textarea required id="message" name="message" value={formData.message} onChange={handleChange} rows="4" className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900/50 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent outline-none transition-all resize-none text-slate-900 dark:text-white" placeholder="How can I help you?"></textarea>
                            </div>
                            <button
                                type="submit"
                                disabled={status === 'loading'}
                                className="w-full py-4 bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-sky-500/25 disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {status === 'loading' ? 'Sending...' : status === 'success' ? 'Message Sent!' : status === 'error' ? 'Failed to Send' : 'Send Message'}
                            </button>
                        </div>
                    </form>
                </div>

                <div className="border-t border-slate-200 dark:border-slate-800 pt-8 mt-20 transition-colors duration-300">
                    <div className="flex justify-center space-x-8 mb-8">
                        {personalInfo.social.map((social, index) => (
                            <a
                                key={index}
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-slate-500 dark:text-slate-400 hover:text-sky-500 dark:hover:text-white transition-colors text-2xl"
                            >
                                {getIcon(social.icon)}
                            </a>
                        ))}
                    </div>
                    <p className="text-center text-slate-500 dark:text-slate-600 text-sm">
                        © {new Date().getFullYear()} {personalInfo.name}. All Rights Reserved.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Contact;
