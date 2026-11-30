import React, { useState, useRef, useEffect } from 'react';
import { portfolioData } from '../data/portfolio';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { WEB3FORMS_ACCESS_KEY } from '../config/automation';
import { X, Terminal, ShieldCheck, Cpu, ArrowRight, Download } from 'lucide-react';

const COMMAND_OUTPUTS = {
    help: [
        { type: 'info', text: 'Available diagnostic commands:' },
        { type: 'cmd', text: '  status       - Check StratoShop 5-service Docker & Eureka health' },
        { type: 'cmd', text: '  debug 503    - Triage API Gateway 503 Service Unavailable' },
        { type: 'cmd', text: '  debug sql    - Inspect MySQL slow query fix (600ms -> 150ms)' },
        { type: 'cmd', text: '  linux logs   - Tail & grep service logs on Linux' },
        { type: 'cmd', text: '  netcheck     - Verify DNS, ports & TCP connectivity' },
        { type: 'cmd', text: '  clear        - Clear console output' }
    ],
    status: [
        { type: 'info', text: '$ docker compose ps --format "table {{.Service}}\\t{{.Status}}\\t{{.Ports}}"' },
        { type: 'ok', text: 'eureka-server     UP (healthy)   0.0.0.0:8761->8761/tcp' },
        { type: 'ok', text: 'api-gateway       UP (healthy)   0.0.0.0:8080->8080/tcp' },
        { type: 'ok', text: 'user-service      UP (healthy)   8081/tcp [registered]' },
        { type: 'ok', text: 'product-service   UP (healthy)   8082/tcp [registered]' },
        { type: 'ok', text: 'order-service     UP (healthy)   8083/tcp [registered]' },
        { type: 'info', text: '5/5 services registered in Eureka. All MySQL pools nominal.' }
    ],
    'debug 503': [
        { type: 'warn', text: '[ALERT] POST /api/orders returned 503 Service Unavailable' },
        { type: 'info', text: 'Step 1: Check Eureka registry -> curl -s localhost:8761/eureka/apps' },
        { type: 'info', text: 'Step 2: Inspect container -> docker compose logs --tail=50 order-service' },
        { type: 'ok', text: 'Root Cause: order-service missed Eureka heartbeat during MySQL startup.' },
        { type: 'ok', text: 'Fix: Added MySQL healthcheck + depends_on condition: service_healthy.' }
    ],
    'debug sql': [
        { type: 'warn', text: '[PERF] GET /api/products?q=laptop taking ~600ms (500+ rows)' },
        { type: 'info', text: 'mysql> EXPLAIN SELECT * FROM products WHERE name LIKE "lap%";' },
        { type: 'info', text: 'type: ALL | rows: 540 | Extra: Using where (Full Table Scan)' },
        { type: 'ok', text: 'Fix: Added index on products(name) -> type: range' },
        { type: 'ok', text: 'Result: Latency dropped 75% (~600ms -> ~150ms).' }
    ],
    'linux logs': [
        { type: 'info', text: '$ journalctl -u docker --since "10 min ago" | grep -iE "error|timeout"' },
        { type: 'info', text: '$ tail -n 20 /var/log/stratoshop/gateway.log | grep "401\\|503"' },
        { type: 'ok', text: '0 critical kernel/OOM events. 2 expired JWT 401s traced to client clock skew.' }
    ],
    netcheck: [
        { type: 'info', text: '$ ss -tulnp | grep -E "8080|8761|3306"' },
        { type: 'ok', text: 'tcp LISTEN 0.0.0.0:8080 (api-gateway)' },
        { type: 'ok', text: 'tcp LISTEN 0.0.0.0:8761 (eureka-server)' },
        { type: 'ok', text: 'tcp LISTEN 127.0.0.1:3306 (mysqld)' },
        { type: 'info', text: '$ nslookup order-service && curl -I http://localhost:8080/actuator/health' },
        { type: 'ok', text: 'HTTP/1.1 200 OK {"status":"UP"}' }
    ]
};

const DiagnosticConsole = () => {
    const [history, setHistory] = useState([
        { type: 'info', text: 'StratoShop Systems & Support Console (interactive)' },
        { type: 'info', text: 'Click a diagnostic preset below or type "help" + Enter.' },
        ...COMMAND_OUTPUTS.status
    ]);
    const [input, setInput] = useState('');
    const scrollRef = useRef(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [history]);

    const runCommand = (rawCmd) => {
        const cmd = rawCmd.trim().toLowerCase();
        if (!cmd) return;

        if (cmd === 'clear') {
            setHistory([{ type: 'info', text: 'Console cleared. Type "help" or click a preset.' }]);
            return;
        }

        const matched = COMMAND_OUTPUTS[cmd];
        const nextEntries = matched
            ? [{ type: 'prompt', text: `lakhan@stratoshop:~$ ${cmd}` }, ...matched]
            : [
                { type: 'prompt', text: `lakhan@stratoshop:~$ ${cmd}` },
                { type: 'warn', text: `Command not found: "${cmd}". Type "help" for available commands.` }
            ];

        setHistory((prev) => [...prev, ...nextEntries]);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        runCommand(input);
        setInput('');
    };

    const presets = ['status', 'debug 503', 'debug sql', 'linux logs', 'netcheck'];

    return (
        <div className="w-full rounded-xl overflow-hidden border border-slate-300 dark:border-slate-700/80 bg-[#0d1117] text-slate-200 shadow-xl">
            {/* Title bar */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-[#161b22] border-b border-slate-800">
                <div className="flex items-center space-x-2">
                    <Terminal size={14} className="text-emerald-400" />
                    <span className="text-xs font-mono text-slate-300">lakhan@stratoshop-prod:~</span>
                </div>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    LIVE LAB
                </span>
            </div>

            {/* Quick-run presets */}
            <div className="flex flex-wrap gap-1.5 px-3 py-2 bg-[#11161d] border-b border-slate-800/80">
                {presets.map((preset) => (
                    <button
                        key={preset}
                        type="button"
                        onClick={() => runCommand(preset)}
                        className="text-[11px] font-mono px-2.5 py-1 rounded bg-slate-800/90 hover:bg-sky-500/20 text-slate-300 hover:text-sky-300 border border-slate-700 hover:border-sky-500/40 transition-colors"
                    >
                        {preset}
                    </button>
                ))}
            </div>

            {/* Output */}
            <div
                ref={scrollRef}
                className="p-4 font-mono text-xs sm:text-[13px] leading-relaxed h-72 overflow-y-auto space-y-1 text-left"
            >
                {history.map((line, idx) => {
                    let colorClass = 'text-slate-300';
                    if (line.type === 'prompt') colorClass = 'text-sky-400 font-semibold mt-2';
                    if (line.type === 'ok') colorClass = 'text-emerald-400';
                    if (line.type === 'warn') colorClass = 'text-amber-400';
                    if (line.type === 'info') colorClass = 'text-slate-400';
                    if (line.type === 'cmd') colorClass = 'text-slate-200';

                    return (
                        <div key={idx} className={`${colorClass} whitespace-pre-wrap break-words`}>
                            {line.text}
                        </div>
                    );
                })}
            </div>

            {/* Input */}
            <form onSubmit={handleSubmit} className="flex items-center px-4 py-2.5 bg-[#161b22] border-t border-slate-800">
                <span className="text-emerald-400 font-mono text-xs mr-2">$</span>
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder='Type "help", "status", "debug 503"...'
                    aria-label="Diagnostic console command input"
                    className="w-full bg-transparent text-xs font-mono text-slate-100 placeholder-slate-500 focus:outline-none"
                />
            </form>
        </div>
    );
};

const Hero = () => {
    const { personalInfo } = portfolioData;
    const [roleLens, setRoleLens] = useState('sde'); // 'sde' | 'support'
    const [showResumeModal, setShowResumeModal] = useState(false);
    const [resumeData, setResumeData] = useState({ name: '', email: '' });
    const [status, setStatus] = useState('idle');

    const getIcon = (iconName) => {
        switch (iconName) {
            case 'FaGithub': return <FaGithub />;
            case 'FaLinkedin': return <FaLinkedin />;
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
            setStatus('success');
            triggerDownload();

            setTimeout(() => {
                setShowResumeModal(false);
                setStatus('idle');
                setResumeData({ name: '', email: '' });
            }, 1500);
        }
    };

    const lensContent = {
        sde: {
            headline: "Software Engineer",
            pitch: "2024 Computer Engineering graduate with 8 months of internship experience building and testing REST APIs for a live learning platform. From designing relational schemas and cutting slow SQL queries by 75% to containerizing a 5-service e-commerce system (StratoShop), I focus on building clean, reliable software.",
            highlights: ["Java & Spring Boot", "REST APIs", "Linux", "MySQL", "Docker"]
        },
        support: {
            headline: "Technical & Application Support Engineer",
            pitch: "I bring a developer's understanding of how applications, databases, and networks behave in production. From validating live APIs with Postman and fixing slow MySQL queries to troubleshooting Linux logs, Dockerized services, Windows OS, and TCP/IP networking, I focus on clear root cause analysis and fast resolution.",
            highlights: ["Linux & Log Triage", "Networking (TCP/IP, DNS)", "Windows OS Diagnostics", "SQL & API Debugging", "Docker"]
        }
    };

    const activeLens = lensContent[roleLens];

    return (
        <section id="hero" className="min-h-screen flex items-center justify-center relative pt-24 pb-16">
            {/* Resume Download Modal */}
            <AnimatePresence>
                {showResumeModal && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 dark:bg-black/70 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 12 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 12 }}
                            className="bg-white dark:bg-slate-900 w-full max-w-md p-8 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 relative"
                        >
                            <button
                                onClick={() => setShowResumeModal(false)}
                                className="absolute top-5 right-5 p-2 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white rounded-lg transition-colors"
                            >
                                <X size={18} />
                            </button>
                            <h3 className="text-2xl font-bold font-outfit text-slate-900 dark:text-white mb-2">Download Resume</h3>
                            <p className="text-slate-600 dark:text-slate-400 mb-6 text-sm">Enter your details to view and download my resume PDF.</p>

                            <form onSubmit={handleResumeSubmit} className="space-y-4 text-left">
                                <div>
                                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">Full Name</label>
                                    <input required type="text" value={resumeData.name} onChange={(e) => setResumeData({ ...resumeData, name: e.target.value })} className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent outline-none text-slate-900 dark:text-white text-sm" placeholder="Recruiter / Hiring Manager" />
                                </div>
                                <div>
                                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">Email Address</label>
                                    <input required type="email" value={resumeData.email} onChange={(e) => setResumeData({ ...resumeData, email: e.target.value })} className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent outline-none text-slate-900 dark:text-white text-sm" placeholder="name@company.com" />
                                </div>
                                <button
                                    type="submit"
                                    disabled={status === 'loading' || status === 'success'}
                                    className="w-full py-3 mt-2 bg-sky-600 hover:bg-sky-500 text-white font-semibold rounded-lg transition-colors disabled:opacity-70 disabled:cursor-not-allowed text-sm"
                                >
                                    {status === 'loading' ? 'Processing...' : status === 'success' ? 'Downloading...' : 'Download PDF'}
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                    {/* Left Column */}
                    <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
                        {/* Role Lens Switcher */}
                        <div className="inline-flex items-center p-1 rounded-lg bg-slate-200/80 dark:bg-slate-800/90 border border-slate-300 dark:border-slate-700">
                            <button
                                type="button"
                                onClick={() => setRoleLens('sde')}
                                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-mono font-medium transition-all ${roleLens === 'sde'
                                    ? 'bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 shadow-sm'
                                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                                    }`}
                            >
                                <Cpu size={13} />
                                <span>Software Engineer</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => setRoleLens('support')}
                                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-mono font-medium transition-all ${roleLens === 'support'
                                    ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-sm'
                                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                                    }`}
                            >
                                <ShieldCheck size={13} />
                                <span>Technical Support</span>
                            </button>
                        </div>

                        <div>
                            <p className="text-xs font-mono uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-2">
                                Pune, India · Open to SDE &amp; Technical Support Roles
                            </p>
                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-outfit text-slate-900 dark:text-white tracking-tight">
                                {personalInfo.name}
                            </h1>
                            <h2 className="mt-2 text-xl sm:text-2xl font-semibold text-sky-600 dark:text-sky-400">
                                {activeLens.headline}
                            </h2>
                        </div>

                        <p className="max-w-xl mx-auto lg:mx-0 text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed">
                            {activeLens.pitch}
                        </p>

                        {/* Highlighted Skills Strip */}
                        <div className="flex flex-wrap justify-center lg:justify-start gap-2">
                            {activeLens.highlights.map((item) => (
                                <span
                                    key={item}
                                    className="px-2.5 py-1 text-xs font-mono rounded-md bg-slate-100 dark:bg-slate-800/90 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700"
                                >
                                    {item}
                                </span>
                            ))}
                        </div>

                        {/* Actions & Social */}
                        <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                            <a
                                href="#projects"
                                className="inline-flex items-center space-x-2 px-5 py-2.5 bg-slate-900 dark:bg-sky-600 hover:bg-slate-800 dark:hover:bg-sky-500 rounded-lg text-white font-medium text-sm transition-colors"
                            >
                                <span>Inspect Projects</span>
                                <ArrowRight size={15} />
                            </a>
                            <button
                                onClick={() => setShowResumeModal(true)}
                                className="inline-flex items-center space-x-2 px-5 py-2.5 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-800 dark:text-slate-100 font-medium text-sm hover:bg-slate-50 dark:hover:bg-slate-700/80 transition-colors"
                            >
                                <Download size={15} />
                                <span>Resume</span>
                            </button>

                            <div className="flex items-center space-x-3 pl-2">
                                {personalInfo.social.map((social, index) => (
                                    <a
                                        key={index}
                                        href={social.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={social.name}
                                        className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 hover:border-slate-300 dark:hover:border-slate-700 transition-colors text-lg"
                                    >
                                        {getIcon(social.icon)}
                                    </a>
                                ))}
                                <a
                                    href={`mailto:${personalInfo.email}`}
                                    aria-label="Email"
                                    className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 hover:border-slate-300 dark:hover:border-slate-700 transition-colors text-lg"
                                >
                                    <FaEnvelope />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Interactive Diagnostic Console */}
                    <div className="lg:col-span-6">
                        <DiagnosticConsole />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
