import React from 'react';
import Hero from './pages/section1';
import About from './pages/section2';
import Skills from './pages/section3';
import Education from './pages/section4';
import Projects from './pages/section5';
import Certifications from './pages/section6';
// import Hero from './pages/section6';
import Contact from './pages/section7';

function App() {
  return (
    <div className="bg-[#030b1d] min-h-screen text-white">

      <main className="flex flex-col">

        <section id="home" className="min-h-screen">
          <Hero />
        </section>

        <section id="about" className="min-h-screen">
          <About />
        </section>

        <section id="skills" className="min-h-screen">
          <Skills />
        </section>

        <section id="education" className="min-h-screen">
          <Education />
        </section>

        <section id="projects" className="min-h-screen">
          <Projects />
        </section>

        <section id="certifications" className="min-h-screen">
          <Certifications />
        </section>

        <section id="contact" className="min-h-screen">
          <Contact />
        </section>

      </main>
    </div>
  );
}

export default App;