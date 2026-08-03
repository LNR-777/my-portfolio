import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Contact from './components/Contact';

function App() {
  return (
    <div className="bg-slate-50 dark:bg-[#0f172a] min-h-screen text-slate-800 dark:text-slate-200 selection:bg-sky-500/30 transition-colors duration-300 relative">
      {/* Background Ambient Glowing Blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[10%] left-[5%] w-[35rem] h-[35rem] rounded-full bg-sky-450/10 dark:bg-sky-500/8 blur-[120px] animate-drift-one"></div>
        <div className="absolute bottom-[20%] right-[5%] w-[40rem] h-[40rem] rounded-full bg-indigo-450/10 dark:bg-indigo-500/8 blur-[130px] animate-drift-two"></div>
        <div className="absolute top-[45%] right-[20%] w-[30rem] h-[30rem] rounded-full bg-purple-450/5 dark:bg-purple-500/6 blur-[100px] animate-float-slow"></div>
      </div>

      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Education />
      <Certifications />
      <Contact />
    </div>
  );
}

export default App;
