import { Mail, Phone, Github, Linkedin } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-slate-900 mb-4 text-center">Get In Touch</h2>
        <p className="text-slate-600 text-center mb-12 max-w-2xl mx-auto">
          I'm currently looking for new opportunities. Whether you have a question or just want to say hi, feel free to reach out!
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <a href="mailto:ambrishdubey1234@gmail.com" className="flex items-center gap-4 p-6 bg-slate-50 rounded-xl hover:shadow-md transition-all hover:scale-105">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Mail className="text-blue-600" size={24} />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-semibold">Email</p>
              <p className="text-slate-900">ambrishdubey1234@gmail.com</p>
            </div>
          </a>

          <a href="tel:+916392389185" className="flex items-center gap-4 p-6 bg-slate-50 rounded-xl hover:shadow-md transition-all hover:scale-105">
            <div className="p-3 bg-green-100 rounded-lg">
              <Phone className="text-green-600" size={24} />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-semibold">Phone</p>
              <p className="text-slate-900">+91 6392389185</p>
            </div>
          </a>

          <a href="https://linkedin.com/in/ambrish-dubey" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-6 bg-slate-50 rounded-xl hover:shadow-md transition-all hover:scale-105">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Linkedin className="text-blue-600" size={24} />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-semibold">LinkedIn</p>
              <p className="text-slate-900">Connect with me</p>
            </div>
          </a>

          <a href="https://github.com/ambrishdubey" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-6 bg-slate-50 rounded-xl hover:shadow-md transition-all hover:scale-105">
            <div className="p-3 bg-slate-800 rounded-lg">
              <Github className="text-white" size={24} />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-semibold">GitHub</p>
              <p className="text-slate-900">View my repositories</p>
            </div>
          </a>
        </div>

        {/* Footer / Extra Contact Info */}
        <div className="mt-12 p-6 bg-gradient-to-r from-blue-50 to-slate-50 rounded-xl text-center">
          <p className="text-slate-700">Feel free to reach out via email or connect with me on LinkedIn or GitHub.</p>
        </div>
      </div>
    </section>
  );
}
