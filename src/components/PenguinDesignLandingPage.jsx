export default function PenguinDesignLandingPage() {
  const projects = [
    {
      name: 'Wellness Konnect',
      icon: '🏥',
      description: 'A medical management platform connecting doctors and patients through online consultations, appointment booking, emergency support, and doctor discovery.'
    },
    {
      name: 'Rekod',
      icon: '📘',
      description: 'An all-inclusive attachment management system enabling students, supervisors, lecturers, and companies to manage industrial attachments in real time.'
    },
    {
      name: 'Shamba Yangu',
      icon: '🌱',
      description: 'A smart irrigation system powered by sensors that monitor soil moisture and nutrients, automating irrigation and giving farmers data-driven recommendations.'
    },
    {
      name: 'Rada',
      icon: '💙',
      description: 'An anonymous mental wellness platform where users receive support through communities and peer counsellors.'
    },
    {
      name: 'AccessLink',
      icon: '♿',
      description: 'A disability-centered learning platform providing employability courses and linking learners with inclusive work environments.'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <section className="relative overflow-hidden px-6 py-24 text-center">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-700/20 via-cyan-500/10 to-purple-600/20 blur-3xl"></div>

        <div className="relative max-w-6xl mx-auto">
          <div className="inline-block px-4 py-2 rounded-full bg-slate-800 border border-cyan-400 mb-6">
            Based in Nyeri, Kenya 🇰🇪
          </div>

          <h1 className="text-6xl md:text-7xl font-bold leading-tight mb-6">
            Penguin Design
          </h1>

          <p className="text-2xl text-cyan-300 mb-4">
            Solving Society Through Technology
          </p>

          <p className="max-w-3xl mx-auto text-slate-300 text-lg leading-relaxed">
            We build innovative mobile apps, websites, Internet of Things solutions,
            and digital systems that solve real challenges affecting communities.
            Technology should improve lives, create opportunities, and shape a better future.
          </p>

          <div className="flex justify-center gap-4 mt-10 flex-wrap">
            <button className="px-8 py-4 rounded-2xl bg-cyan-500 text-black font-semibold hover:scale-105 transition">
              Explore Projects
            </button>
            <button className="px-8 py-4 rounded-2xl border border-white hover:bg-white hover:text-black transition">
              Partner With Us
            </button>
          </div>
        </div>
      </section>

      <section className="py-16 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-6">
          {['Mobile Apps','Web Development','IoT Solutions','Custom Software'].map(item=>(
            <div key={item} className="bg-slate-900 p-6 rounded-3xl border border-slate-700 hover:border-cyan-400 transition">
              <h3 className="text-xl font-bold mb-3">{item}</h3>
              <p className="text-slate-400">Innovative, scalable and user-centered solutions.</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">Our Innovation Projects</h2>
          <p className="text-center text-slate-400 mb-12">
            Creating solutions that improve healthcare, education, agriculture, wellbeing and inclusion.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project)=>(
              <div key={project.name} className="bg-slate-950 p-7 rounded-3xl border border-slate-700 hover:-translate-y-2 hover:border-cyan-500 transition duration-300">
                <div className="text-5xl mb-5">{project.icon}</div>
                <h3 className="text-2xl font-bold mb-4">{project.name}</h3>
                <p className="text-slate-400">{project.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 text-center max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold mb-6">Our Mission</h2>
        <p className="text-slate-300 text-lg leading-relaxed">
          To identify societal challenges and solve them through innovative technology solutions that are practical, accessible, and impactful.
        </p>
      </section>

      <footer className="bg-black px-6 py-16 border-t border-slate-800">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Let's Build The Future Together</h2>
          <p className="text-slate-400 mb-8">
            Ready to partner with Penguin Design? Reach out and let's create technology that matters.
          </p>

          <div className="flex justify-center gap-8 flex-wrap text-lg">
            <div>📞 +254111358389</div>
            <div>✉ jamesgikwa68@gmail.com</div>
          </div>

          <div className="mt-10 text-slate-600">
            © 2026 Penguin Design · Nyeri, Kenya
          </div>
        </div>
      </footer>
    </div>
  )
}
