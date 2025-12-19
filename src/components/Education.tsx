import { GraduationCap } from 'lucide-react';

export default function Education() {
  const education = [
    {
      degree: "Master of Computer Application",
      institution: "Noida Institute of Engineering and Technology",
      location: "Greater Noida, Uttar Pradesh",
      years: "2023-2025"
    },
    {
      degree: "B.Sc. (Science)",
      institution: "J.S University",
      location: "Shikohabad, Uttar Pradesh",
      years: "2019-2021"
    }
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-slate-900 mb-12 text-center">Education</h2>

        <div className="space-y-6">
          {education.map((edu, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <GraduationCap className="text-blue-600" size={24} />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start flex-wrap gap-2">
                    <h3 className="text-xl font-bold text-slate-900">{edu.degree}</h3>
                    <span className="text-sm font-semibold text-blue-600">{edu.years}</span>
                  </div>
                  <p className="text-slate-700 mt-1">{edu.institution}</p>
                  <p className="text-slate-500 text-sm mt-1">{edu.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
