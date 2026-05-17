export default function Home() {
  return (
    <main className="min-h-screen">
      
      {/* HERO SECTION */}
      <section className="flex flex-col items-center justify-center min-h-screen text-center px-4">
        <div className="mb-4 text-6xl">👨‍💻</div>
        <h1 className="text-5xl font-bold mb-4">
          Hi, I'm <span className="text-purple-400">Aritra Halder</span>
        </h1>
        <p className="text-xl text-gray-300 mb-2">B.Tech Student</p>
        <p className="text-lg text-purple-300 mb-8">@ SVIST University</p>
        <p className="text-gray-400 max-w-lg mb-8">
          Passionate about Linux, Networking and Python Development.
          Building skills one project at a time! 🚀
        </p>
        <div className="flex gap-4">
          <a href="#skills" 
             className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-full font-medium transition">
            View My Skills
          </a>
          <a href="#contact"
             className="border border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-white px-6 py-3 rounded-full font-medium transition">
            Contact Me
          </a>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="py-20 px-4 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">
          My <span className="text-purple-400">Skills</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="bg-white/10 rounded-2xl p-6 text-center hover:bg-white/20 transition">
            <div className="text-4xl mb-4">🐧</div>
            <h3 className="text-xl font-bold mb-2">RHCSA</h3>
            <p className="text-gray-400">Red Hat Linux System Administration</p>
          </div>

          <div className="bg-white/10 rounded-2xl p-6 text-center hover:bg-white/20 transition">
            <div className="text-4xl mb-4">🐍</div>
            <h3 className="text-xl font-bold mb-2">Python</h3>
            <p className="text-gray-400">Programming & Scripting</p>
          </div>

          <div className="bg-white/10 rounded-2xl p-6 text-center hover:bg-white/20 transition">
            <div className="text-4xl mb-4">🌐</div>
            <h3 className="text-xl font-bold mb-2">Router Config</h3>
            <p className="text-gray-400">Network & Router Configuration</p>
          </div>

        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="py-20 px-4 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">
          My <span className="text-purple-400">Projects</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <div className="bg-white/10 rounded-2xl p-6 hover:bg-white/20 transition">
            <div className="text-3xl mb-3">🐧</div>
            <h3 className="text-xl font-bold mb-2">Linux Server Setup</h3>
            <p className="text-gray-400 mb-4">
              Configured and managed a Linux server using RHCSA skills. 
              Set up users, permissions and services.
            </p>
            <span className="bg-purple-600 text-white text-sm px-3 py-1 rounded-full">
              Linux
            </span>
          </div>

          <div className="bg-white/10 rounded-2xl p-6 hover:bg-white/20 transition">
            <div className="text-3xl mb-3">🐍</div>
            <h3 className="text-xl font-bold mb-2">Python Automation Script</h3>
            <p className="text-gray-400 mb-4">
              Built automation scripts using Python to simplify 
              repetitive tasks and improve efficiency.
            </p>
            <span className="bg-purple-600 text-white text-sm px-3 py-1 rounded-full">
              Python
            </span>
          </div>

          <div className="bg-white/10 rounded-2xl p-6 hover:bg-white/20 transition">
            <div className="text-3xl mb-3">🌐</div>
            <h3 className="text-xl font-bold mb-2">Network Configuration</h3>
            <p className="text-gray-400 mb-4">
              Configured routers and switches for a small network.
              Set up routing protocols and network security.
            </p>
            <span className="bg-purple-600 text-white text-sm px-3 py-1 rounded-full">
              Networking
            </span>
          </div>

          <div className="bg-white/10 rounded-2xl p-6 hover:bg-white/20 transition">
            <div className="text-3xl mb-3">🔒</div>
            <h3 className="text-xl font-bold mb-2">Linux Security Hardening</h3>
            <p className="text-gray-400 mb-4">
              Applied security best practices on Linux systems.
              Configured firewall rules and user access controls.
            </p>
            <span className="bg-purple-600 text-white text-sm px-3 py-1 rounded-full">
              Security
            </span>
          </div>

        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-20 px-4 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Get In <span className="text-purple-400">Touch</span>
        </h2>
        <p className="text-gray-400 mb-8">
          I'm open to opportunities and collaborations!
        </p>
        <a href="mailto:aritra@email.com"
           className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-full text-lg font-medium transition">
          📧 Contact Me
        </a>
        <p className="mt-8 text-gray-500">
          © 2025 Aritra Halder | B.Tech Student @ SVIST University
        </p>
      </section>

    </main>
  );
}
