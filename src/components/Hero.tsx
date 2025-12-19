import { Github, Linkedin, Mail, Phone, ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 pt-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fade-in">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 mb-4">
            Ambrish Dubey
          </h1>
          <p className="text-xl sm:text-2xl text-slate-600 mb-8">
            Full Stack Developer | MERN Stack Specialist
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <a
              href="tel:+916392389185"
              className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-sm hover:shadow-md transition"
            >
              <Phone size={18} />
              <span className="text-slate-700">+91 6392389185</span>
            </a>
            <a
              href="mailto:ambrishdubey1234@gmail.com"
              className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-sm hover:shadow-md transition"
            >
              <Mail size={18} />
              <span className="text-slate-700">ambrishdubey1234@gmail.com</span>
            </a>
          </div>

          <div className="flex justify-center gap-4 mb-12">
            <a
              href="https://linkedin.com/in/ambrish-dubey"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-all hover:scale-110"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="https://github.com/ambrishdubey"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-slate-800 text-white rounded-full hover:bg-slate-900 transition-all hover:scale-110"
            >
              <Github size={24} />
            </a>
          </div>

          <a
            href="#about"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all hover:scale-105"
          >
            View My Work
            <ArrowDown size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
