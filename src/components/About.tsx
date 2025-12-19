export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-slate-900 mb-8 text-center">
          About Me
        </h2>

        <div className="bg-slate-50 rounded-xl p-8 shadow-sm">
          <p className="text-lg text-slate-700 leading-relaxed">
            MCA graduate with a strong academic background and practical experience in full-stack web
            development using the MERN Stack (MongoDB, Express.js, React.js, Node.js). Skilled in
            designing and building responsive, user-friendly interfaces and scalable backend services.
            Proven ability to learn quickly, adapt to new technologies, and contribute effectively to
            team projects. Passionate about solving real-world problems through clean and efficient code,
            with a strong understanding of version control, RESTful APIs, and deployment tools.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            <div className="text-center p-4 bg-white rounded-lg">
              <p className="text-3xl font-bold text-blue-600">2+</p>
              <p className="text-sm text-slate-600">Projects</p>
            </div>

            { <div className="text-center p-4 bg-white rounded-lg">
              <p className="text-3xl font-bold text-blue-600">6</p>
              <p className="text-sm text-slate-600">Months Experience</p>
            </div> }

            <div className="text-center p-4 bg-white rounded-lg">
              <p className="text-3xl font-bold text-blue-600">1+</p>
              <p className="text-sm text-slate-600">Clients</p>
            </div>

            <div className="text-center p-4 bg-white rounded-lg">
              <p className="text-3xl font-bold text-blue-600">3+</p>
              <p className="text-sm text-slate-600">Certifications</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
