import React, { useState, useEffect } from 'react';
import { portfolioData } from '../data/portfolio';
import { Command, Search, Copy, Check, ExternalLink, ArrowRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CommandPalette = () => {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState('');
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        const onKeyDown = (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                setOpen((prev) => !prev);
            } else if (e.key === 'Escape') {
                setOpen(false);
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, []);

    const actions = [
        { id: 'about', label: 'Jump to About', group: 'Navigate', type: 'scroll', target: '#about' },
        { id: 'experience', label: 'Jump to Experience', group: 'Navigate', type: 'scroll', target: '#experience' },
        { id: 'projects', label: 'Jump to Projects & Case Studies', group: 'Navigate', type: 'scroll', target: '#projects' },
        { id: 'skills', label: 'Jump to Skills Matrix (Linux, Support, Java)', group: 'Navigate', type: 'scroll', target: '#skills' },
        { id: 'contact', label: 'Jump to Contact', group: 'Navigate', type: 'scroll', target: '#contact' },
        { id: 'email', label: `Copy Email (${portfolioData.personalInfo.email})`, group: 'Quick Actions', type: 'copy', value: portfolioData.personalInfo.email },
        { id: 'stratoshop', label: 'Open StratoShop on GitHub', group: 'Links', type: 'link', url: 'https://github.com/LNR-777/StratoShop' },
        { id: 'github', label: 'Open GitHub Profile', group: 'Links', type: 'link', url: 'https://github.com/LNR-777' },
        { id: 'linkedin', label: 'Open LinkedIn Profile', group: 'Links', type: 'link', url: 'https://www.linkedin.com/in/lakhan-reddy-41104024b/' }
    ];

    const filtered = actions.filter((a) =>
        a.label.toLowerCase().includes(query.toLowerCase()) ||
        a.group.toLowerCase().includes(query.toLowerCase())
    );

    const handleAction = (action) => {
        if (action.type === 'scroll') {
            const el = document.querySelector(action.target);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
            setOpen(false);
        } else if (action.type === 'copy') {
            navigator.clipboard?.writeText(action.value);
            setCopied(true);
            setTimeout(() => {
                setCopied(false);
                setOpen(false);
            }, 900);
        } else if (action.type === 'link') {
            window.open(action.url, '_blank', 'noopener,noreferrer');
            setOpen(false);
        }
    };

    return (
        <>
            {/* Subtle Floating Trigger */}
            <button
                type="button"
                onClick={() => setOpen(true)}
                aria-label="Open quick command palette"
                className="fixed bottom-5 right-5 z-40 flex items-center space-x-2 px-3 py-2 rounded-lg bg-white/95 dark:bg-slate-900/95 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 shadow-lg hover:border-sky-500 transition-colors text-xs font-mono"
            >
                <Command size={13} className="text-sky-500" />
                <span>Quick Nav</span>
                <kbd className="px-1.5 py-0.5 text-[10px] rounded bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700">
                    Ctrl K
                </kbd>
            </button>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setOpen(false)}
                        className="fixed inset-0 z-[110] flex items-start justify-center pt-24 px-4 bg-slate-950/60 backdrop-blur-sm"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.97, y: -8 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.97, y: -8 }}
                            onClick={(e) => e.stopPropagation()}
                            className="w-full max-w-lg rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden"
                        >
                            <div className="flex items-center px-4 py-3 border-b border-slate-200 dark:border-slate-800">
                                <Search size={16} className="text-slate-400 mr-3" />
                                <input
                                    autoFocus
                                    type="text"
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    placeholder="Jump to section, copy email, open StratoShop..."
                                    className="w-full bg-transparent text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
                                />
                                <button
                                    type="button"
                                    onClick={() => setOpen(false)}
                                    className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                                >
                                    <X size={16} />
                                </button>
                            </div>

                            <div className="max-h-72 overflow-y-auto p-2 space-y-1">
                                {filtered.length === 0 ? (
                                    <div className="py-6 text-center text-xs font-mono text-slate-500">
                                        No matching commands.
                                    </div>
                                ) : (
                                    filtered.map((action) => (
                                        <button
                                            key={action.id}
                                            type="button"
                                            onClick={() => handleAction(action)}
                                            className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                                        >
                                            <div className="flex items-center space-x-3">
                                                <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-slate-200/70 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                                                    {action.group}
                                                </span>
                                                <span>{action.label}</span>
                                            </div>
                                            {action.type === 'copy' ? (
                                                copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} className="text-slate-400" />
                                            ) : action.type === 'link' ? (
                                                <ExternalLink size={14} className="text-slate-400" />
                                            ) : (
                                                <ArrowRight size={14} className="text-slate-400" />
                                            )}
                                        </button>
                                    ))
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default CommandPalette;
