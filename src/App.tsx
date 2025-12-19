import Hero from './components/Hero.tsx';
import About from './components/About.tsx';
import Education from './components/Education.tsx';
import Skills from './components/Skills.tsx';
import Projects from './components/Projects.tsx';
import Certifications from './components/Certifications.tsx';
import Contact from './components/Contact.tsx';



function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md shadow-sm z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <span className="text-xl font-bold text-slate-800">Ambrish Dubey</span>
            <div className="hidden md:flex space-x-8">
              <a href="#about" className="text-slate-600 hover:text-slate-900 transition">About</a>
              <a href="#skills" className="text-slate-600 hover:text-slate-900 transition">Skills</a>
              <a href="#projects" className="text-slate-600 hover:text-slate-900 transition">Projects</a>
              <a href="#contact" className="text-slate-600 hover:text-slate-900 transition">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      <Hero />
      <About />
      <Education />
      <Skills />
      <Projects />
      <Certifications />
      <Contact />

      <footer className="bg-slate-900 text-white py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-slate-500 text-sm mt-2">
            2025 Ambrish Dubey. All rights reserved.
          </p>
        </div>
      </footer>
    </div> // ← इस line के बाद **extra newline या semicolon नहीं होना चाहिए**
  );
}

export default App;
