import { Code, Server, Database, GitBranch, Wrench } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    { icon: Code, title: "Front-End", skills: ["HTML", "CSS", "JavaScript (ES6+)", "React.js"], color: "blue" },
    { icon: Server, title: "Back-End", skills: ["Node.js", "Express.js", "REST API"], color: "green" },
    { icon: Database, title: "Database", skills: ["MongoDB", "MySQL (Basics)"], color: "orange" },
    { icon: GitBranch, title: "Version Control", skills: ["Git", "GitHub"], color: "slate" },
    { icon: Wrench, title: "Tools & Concepts", skills: ["VS Code", "Postman", "DOM Manipulation", "Responsive Design"], color: "red" }
  ];

  const colorMap: Record<string, string> = {
    blue: "bg-blue-100 text-blue-600",
    green: "bg-green-100 text-green-600",
    orange: "bg-orange-100 text-orange-600",
    slate: "bg-slate-100 text-slate-600",
    red: "bg-red-100 text-red-600"
  };

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-slate-900 mb-12 text-center">Technical Skills</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div key={index} className="bg-slate-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className={`inline-flex p-3 rounded-lg mb-4 ${colorMap[category.color]}`}>
                <category.icon size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, idx) => (
                  <span key={idx} className="px-3 py-1 bg-white text-slate-700 rounded-full text-sm border border-slate-200">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-slate-50 rounded-xl p-6">
          <h3 className="text-xl font-bold text-slate-900 mb-4 text-center">Soft Skills</h3>
          <div className="flex flex-wrap justify-center gap-3">
            <span className="px-4 py-2 bg-white text-slate-700 rounded-full border border-slate-200">Quick Learner and Adaptable</span>
            <span className="px-4 py-2 bg-white text-slate-700 rounded-full border border-slate-200">Hardworking and Self-Motivated</span>
            <span className="px-4 py-2 bg-white text-slate-700 rounded-full border border-slate-200">Team Collaboration</span>
            <span className="px-4 py-2 bg-white text-slate-700 rounded-full border border-slate-200">Problem Solving</span>
          </div>
        </div>
      </div>
    </section>
  );
}
