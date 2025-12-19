import { Award } from 'lucide-react';

interface Certification {
  title: string;
  provider: string;
  description?: string;
  tech: string[];
  duration?: string;
  role?: string;
}

export default function Certifications() {
  const certifications: Certification[] = [
    {
      title: "HTML, CSS & JavaScript Certification",
      provider: "Web Development",
      tech: ["HTML5", "CSS3", "JavaScript ES6+", "DOM Manipulation", "Responsive Design"]
    },
    {
      title: "MERN Stack Web Development",
      provider: "Apna College (Delta Batch)",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "REST API", "Git"]
    },
    {
      title: "Python Programming",
      provider: "Infosys Springboard",
      description: "Introduction to Python",
      tech: ["Data types", "Loops", "Functions", "Conditionals"]
    }
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-slate-900 mb-12 text-center">Certifications</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start gap-3 mb-4">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Award className="text-blue-600" size={20} />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-slate-900 leading-snug">{cert.title}</h3>
                  <p className="text-sm text-blue-600 font-semibold mt-1">{cert.provider}</p>
                </div>
              </div>

              {/* Optional fields safely rendered */}
              {cert.duration && (
                <p className="text-sm text-slate-600 mb-2">Duration: {cert.duration}</p>
              )}
              {cert.role && (
                <p className="text-sm text-slate-600 mb-2">Role: {cert.role}</p>
              )}
              {cert.description && (
                <p className="text-sm text-slate-600 mb-3">{cert.description}</p>
              )}

              <div className="flex flex-wrap gap-2 mt-3">
                {cert.tech.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 bg-slate-100 text-slate-700 rounded text-xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
