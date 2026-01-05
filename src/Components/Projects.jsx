import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, ArrowUpRight, Sparkles } from 'lucide-react';

const projects = [
  {
    title: "Book Haven",
    desc: "A modern platform to discover, track, and organize your favorite books with ease",
    tech: ["React", "Node", "MongoDB", "Tailwind", "Firebase"],
    image: "https://i.ibb.co.com/ychg9BLx/Gemini-Generated-Image-34f1je34f1je34f1.png",
    live: "https://assignment-10-3a48e.web.app",
    // githubClient: "https://github.com/pijush512/Book-Haven-client-site",
    // githubServer: "https://github.com/pijush512/Book-Haven-server-site",
    color: "cyan"
  },
  {
    title: "ContestHub",
    desc: "An all-in-one platform for managing and participating in competitive challenges. Featuring real-time leaderboards, secure registration, and a dynamic dashboard to monitor your competitive progress.",
    tech: ["React","Node", "Tailwind", "Firebase", "MongoDB", "Stripe"],
    image: "https://i.ibb.co.com/LzhY3y2C/Gemini-Generated-Image-2v7cjm2v7cjm2v7c.png",
    live: "https://contesthub-d76ca.web.app/",
    github: "#",
    color: "blue"
  },
  {
    title: "GameHub",
    desc: "Ultimate indie game discovery portal with Firebase authentication.",
    tech: ["React", "Node", "Tailwind"],
    image: "https://i.ibb.co.com/dwtc7JW0/d0b355229596203-Y3-Jvc-Cwx-Mjk2-LDEw-MTMs-MCwz-NTY.jpg",
    live: "https://assignment-9-9cb6f.web.app/",
    github: "#",
    color: "purple"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-32 px-6 bg-[#0b1120] relative overflow-hidden">
      {/* Abstract Background Glows */}
      <div className="absolute top-1/2 -left-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 -right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="text-cyan-400" size={20} />
            <span className="text-cyan-400 font-bold tracking-[0.3em] uppercase text-xs">My Work</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tighter">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Projects</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
            I build modern, scalable, and user-centric web applications using the latest industry standards.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -12 }}
              className="group relative bg-slate-900/40 rounded-[2.5rem] overflow-hidden border border-slate-800 transition-all duration-500 hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.7)] hover:border-white/10"
            >
              {/* Image Section */}
              <div className="relative h-72 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition duration-700 group-hover:scale-110 group-hover:rotate-1"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b1120] via-transparent to-transparent opacity-60"></div>

                {/* Hover Quick Links */}
                <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center gap-6">
                  <motion.a
                    whileHover={{ y: -5 }}
                    href={project.github}
                    className="flex flex-col items-center gap-2 text-white hover:text-cyan-400 transition-colors"
                  >
                    {/* <div className="p-4 bg-white/10 rounded-full border border-white/20 backdrop-blur-md">
                      <Github size={24} />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest">Code</span> */}
                  </motion.a>
                  <motion.a
                    whileHover={{ y: -5 }}
                    href={project.live}
                    className="flex flex-col items-center gap-2 text-white hover:text-cyan-400 transition-colors"
                  >
                    <div className="p-4 bg-cyan-500 text-slate-900 rounded-full border border-cyan-400 shadow-lg shadow-cyan-500/30">
                      <ExternalLink size={24} />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest">Live Demo</span>
                  </motion.a>
                </div>
              </div>

              {/* Content Section */}
              <div className="p-8 relative">
                {/* Decorative background number */}
                <span className="absolute -bottom-4 right-4 text-8xl font-black text-white/[0.03] pointer-events-none select-none">
                  0{index + 1}
                </span>

                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-2xl font-black text-white tracking-tight group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  <div className="p-2 bg-slate-800 rounded-lg group-hover:bg-cyan-500 group-hover:text-slate-900 transition-all duration-500">
                    <ArrowUpRight size={18} />
                  </div>
                </div>

                <p className="text-slate-400 text-sm leading-relaxed mb-8 h-12 line-clamp-2 group-hover:text-slate-300 transition-colors">
                  {project.desc}
                </p>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-2 relative z-10">
                  {project.tech.map((t, i) => (
                    <span
                      key={i}
                      className="text-[10px] font-black uppercase tracking-[0.1em] px-3 py-1.5 bg-slate-800/50 border border-slate-700/50 text-slate-300 rounded-lg group-hover:border-cyan-500/20 group-hover:bg-cyan-500/5 transition-all"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dynamic CTA Button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-24 text-center"
        >
          <a
            href="https://github.com/your-username"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-3 px-12 py-5 bg-transparent text-white rounded-2xl font-bold transition-all overflow-hidden"
          >
            <div className="absolute inset-0 bg-slate-800 border border-slate-700 group-hover:bg-cyan-500 group-hover:border-cyan-400 transition-all duration-500"></div>
            <span className="relative z-10 group-hover:text-slate-900 transition-colors">View All Projects</span>
            <Github size={20} className="relative z-10 group-hover:text-slate-900 group-hover:rotate-12 transition-all" />
          </a>
        </motion.div>

      </div>
    </section>
  );
};

export default Projects;