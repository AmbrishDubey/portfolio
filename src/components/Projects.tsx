import { ExternalLink, Github, Users, Kanban } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: "DevConnect",
      subtitle: "Developer Social Network",
      description: "Built a full-stack social media platform using MERN Stack with features like user authentication, profile management, posts, likes, comments, and real-time messaging using Socket.io.",
      features: ["User Authentication & Authorization", "Profile Management", "Posts, Likes & Comments", "Real-time Messaging (Socket.io)"],
      tech: ["MongoDB", "Express.js", "React.js", "Node.js", "Socket.io"],
      icon: Users,
      color: "blue"
    },
    {
      title: "TaskFlow",
      subtitle: "Team Project Management Tool",
      description: "Developed a Trello-inspired task management web app with draggable task board, user authentication, and role-based access, enabling efficient team collaboration.",
      features: ["Draggable Task Board", "User Authentication", "Role-Based Access Control", "Team Collaboration Tools"],
      tech: ["MongoDB", "Express.js", "React.js", "Node.js"],
      icon: Kanban,
      color: "green"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-slate-900 mb-4 text-center">Featured Projects</h2>
        <p className="text-slate-600 text-center mb-12 max-w-2xl mx-auto">
          Explore my full-stack development projects showcasing real-world problem-solving and technical expertise
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <div key={index} className="bg-slate-50 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-4 mb-4">
                  <div className={`p-3 rounded-lg bg-${project.color}-100`}>
                    <Icon className={`text-${project.color}-600`} size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">{project.title}</h3>
                    <p className="text-sm text-slate-600">{project.subtitle}</p>
                  </div>
                </div>

                <p className="text-slate-700 mb-3">{project.description}</p>

                <div className="mb-3">
                  <h4 className="font-semibold text-slate-800">Features:</h4>
                  <ul className="list-disc list-inside text-slate-700 text-sm">
                    {project.features.map((feature, idx) => (
                      <li key={idx}>{feature}</li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 mt-2">
                  {project.tech.map((tech, idx) => (
                    <span key={idx} className="px-2 py-1 bg-slate-200 text-slate-700 rounded text-xs">{tech}</span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
