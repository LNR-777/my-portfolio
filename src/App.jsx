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
import CommandPalette from './components/CommandPalette';

function App() {
  return (
    <div className="bg-slate-50 dark:bg-[#090d16] bg-tech-grid min-h-screen text-slate-800 dark:text-slate-200 selection:bg-sky-500/30 transition-colors duration-300 relative">
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Education />
      <Certifications />
      <Contact />
      <CommandPalette />
    </div>
  );
}

export default App;
