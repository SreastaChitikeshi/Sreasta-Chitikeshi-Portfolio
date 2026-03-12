import React, { Suspense } from 'react';
import Navbar from './components/Navbar';
import Background3D from './components/canvas/Background3D';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Education from './sections/Education';
import Achievements from './sections/Achievements';
import Contact from './sections/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="relative z-0 bg-darkBg">
      <div className="fixed inset-0 z-[-1]">
        <Suspense fallback={<div className="w-full h-full bg-darkBg" />}>
          <Background3D />
        </Suspense>
      </div>

      <Navbar />
      
      <main className="flex flex-col gap-20">
        <Hero />
        <About />
        <Skills />
        <Projects />
        {/* <Experience /> */}
        <Education />
        <Achievements />
        <Contact />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
