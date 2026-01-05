// import React from 'react';
// import { motion } from 'framer-motion';
// import { 
//   Code2, Globe, Database, Flame, Box, Layout, 
//   Cpu, Terminal, Layers, Palette 
// } from 'lucide-react';

// const Skills = () => {
//   const categories = [
//     {
//       title: "Frontend Development",
//       icon: <Layout className="text-cyan-400" />,
//       skills: ["React.js", "Next.js", "Tailwind CSS", "Bootstrap", "HTML5", "CSS3"],
//       color: "border-cyan-500/20"
//     },
//     {
//       title: "Backend & Database",
//       icon: <Cpu className="text-blue-400" />,
//       skills: ["Node.js", "Express.js", "MongoDB", "Firebase"],
//       color: "border-blue-500/20"
//     },
//     {
//       title: "Tools & Others",
//       icon: <Terminal className="text-purple-400" />,
//       skills: ["Git & GitHub", "Vite", "NPM", "Postman", "Netlify/Vercel"],
//       color: "border-purple-500/20"
//     }
//   ];

//   return (
//     <section id="skills" className="py-24 px-6 bg-[#0b1120] relative overflow-hidden">
//       {/* Background Glows */}
//       <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none"></div>
//       <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none"></div>

//       <div className="max-w-7xl mx-auto">
//         <motion.div 
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="text-center mb-16"
//         >
//           <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
//             My <span className="text-cyan-400">Tech Stack</span>
//           </h2>
//           <p className="text-slate-500 text-lg">Ami nicher technology gulo niye kaj korte shokkhom.</p>
//         </motion.div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {categories.map((cat, idx) => (
//             <motion.div
//               key={idx}
//               initial={{ opacity: 0, scale: 0.9 }}
//               whileInView={{ opacity: 1, scale: 1 }}
//               viewport={{ once: true }}
//               transition={{ delay: idx * 0.2 }}
//               whileHover={{ y: -5 }}
//               className={`p-8 rounded-[2.5rem] bg-slate-900/40 border ${cat.color} backdrop-blur-xl flex flex-col items-center text-center`}
//             >
//               <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center mb-6 shadow-xl border border-white/5">
//                 {cat.icon}
//               </div>

//               <h3 className="text-2xl font-bold text-white mb-6 tracking-tight">{cat.title}</h3>

//               <div className="flex flex-wrap justify-center gap-3">
//                 {cat.skills.map((skill, sIdx) => (
//                   <motion.span
//                     key={sIdx}
//                     whileHover={{ scale: 1.1, backgroundColor: "rgba(34, 211, 238, 0.1)" }}
//                     className="px-4 py-2 bg-slate-800/50 border border-slate-700 text-slate-300 text-sm font-semibold rounded-xl transition-colors cursor-default"
//                   >
//                     {skill}
//                   </motion.span>
//                 ))}
//               </div>
//             </motion.div>
//           ))}
//         </div>

//         {/* Highlight Banner */}
//         <motion.div 
//            initial={{ opacity: 0, y: 30 }}
//            whileInView={{ opacity: 1, y: 0 }}
//            viewport={{ once: true }}
//            className="mt-12 p-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 rounded-[2rem]"
//         >
//           <div className="bg-[#0b1120] rounded-[1.9rem] p-8 flex flex-col md:flex-row justify-around items-center gap-8">
//             <div className="text-center">
//               <h4 className="text-cyan-400 font-black text-4xl mb-1">95%</h4>
//               <p className="text-slate-500 text-sm uppercase tracking-widest font-bold">Frontend Efficiency</p>
//             </div>
//             <div className="w-px h-12 bg-slate-800 hidden md:block"></div>
//             <div className="text-center">
//               <h4 className="text-blue-400 font-black text-4xl mb-1">85%</h4>
//               <p className="text-slate-500 text-sm uppercase tracking-widest font-bold">Backend Logic</p>
//             </div>
//             <div className="w-px h-12 bg-slate-800 hidden md:block"></div>
//             <div className="text-center">
//               <h4 className="text-purple-400 font-black text-4xl mb-1">100%</h4>
//               <p className="text-slate-500 text-sm uppercase tracking-widest font-bold">Commitment</p>
//             </div>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default Skills;


import React from 'react';
import { motion } from 'framer-motion';
import {
  Layout, Cpu, Terminal, Code2, Rocket,
  Database, Globe, Server, Laptop, ShieldCheck
} from 'lucide-react';

const Skills = () => {
  const categories = [
    {
      title: "Frontend Development",
      icon: <Layout size={32} />,
      skills: ["React.js", "Next.js", "Tailwind CSS", "Bootstrap", "HTML5", "CSS3"],
      color: "from-cyan-500 to-blue-500",
      shadow: "shadow-cyan-500/20",
      bgGlow: "bg-cyan-500/10"
    },
    {
      title: "Backend & Database",
      icon: <Server size={32} />,
      skills: ["Node.js", "Express.js", "MongoDB", "Firebase"],
      color: "from-blue-500 to-indigo-600",
      shadow: "shadow-blue-500/20",
      bgGlow: "bg-blue-500/10"
    },
    {
      title: "Tools & Others",
      icon: <Terminal size={32} />,
      skills: ["Git & GitHub", "Vite", "NPM", "Postman", "Vercel"],
      color: "from-purple-500 to-pink-500",
      shadow: "shadow-purple-500/20",
      bgGlow: "bg-purple-500/10"
    }
  ];

  return (
    <section id="skills" className="py-24 px-6 bg-[#0b1120] relative overflow-hidden">
      {/* Dynamic Background Glows */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[120px] pointer-events-none animate-pulse" style={{ animationDelay: '2s' }}></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-cyan-400 font-bold tracking-[0.3em] uppercase text-sm mb-4 block"
          >
            Capabilities
          </motion.span>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Tech Stack</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            I leverage the latest technologies to build high-performance, scalable, and visually stunning web applications.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((cat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -10 }}
              className={`group relative p-8 rounded-[2.5rem] bg-slate-900/50 border border-slate-800 backdrop-blur-2xl transition-all duration-500 hover:border-white/20 hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)] ${cat.shadow}`}
            >
              {/* Inner Glow on Hover */}
              <div className={`absolute inset-0 rounded-[2.5rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${cat.bgGlow}`}></div>

              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 relative z-10 bg-gradient-to-br ${cat.color} text-white shadow-lg transform group-hover:rotate-6 transition-transform duration-300`}>
                {cat.icon}
              </div>

              <h3 className="text-2xl font-bold text-white mb-6 tracking-tight relative z-10 group-hover:text-cyan-400 transition-colors">
                {cat.title}
              </h3>

              <div className="flex flex-wrap justify-start gap-2 relative z-10">
                {cat.skills.map((skill, sIdx) => (
                  <motion.span
                    key={sIdx}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="px-4 py-2 bg-slate-800/80 border border-slate-700/50 text-slate-300 text-xs font-bold rounded-xl hover:text-white hover:border-cyan-500/50 transition-all cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Improved Highlight Banner */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 relative group"
        >
          {/* Outer Glow Effect */}
          <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 rounded-[2.6rem] blur-xl opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>

          <div className="relative p-[1px] rounded-[2.5rem] overflow-hidden">
            {/* Animated Gradient Border */}
            <div className="absolute inset-0 bg-[conic-gradient(from_0deg,transparent_0,transparent_25%,#22d3ee_50%,transparent_75%,transparent_100%)] animate-[spin_4s_linear_infinity] opacity-100 group-hover:animate-[spin_2s_linear_infinity]"></div>

            <div className="relative bg-[#0b1120]/90 backdrop-blur-3xl rounded-[2.45rem] p-10 md:p-14 overflow-hidden border border-white/5">

              {/* Dynamic Background Pattern */}
              <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]"></div>

              {/* Decorative Rocket with Floating Animation */}
              <motion.div
                animate={{ y: [0, -15, 0], x: [0, 5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-10 -right-10 opacity-10 pointer-events-none text-white"
              >
                <Rocket size={250} className="-rotate-45" />
              </motion.div>

              <div className="flex flex-col md:flex-row justify-around items-center gap-12 relative z-10">
                {[
                  {
                    val: "95%",
                    label: "Frontend Speed",
                    icon: <Layout className="text-cyan-400" size={24} />,
                    bg: "bg-cyan-500/10"
                  },
                  {
                    val: "85%",
                    label: "Backend Logic",
                    icon: <Server className="text-blue-400" size={24} />,
                    bg: "bg-blue-500/10"
                  },
                  {
                    val: "100%",
                    label: "Pure Commitment",
                    icon: <ShieldCheck className="text-purple-400" size={24} />,
                    bg: "bg-purple-500/10"
                  }
                ].map((stat, i) => (
                  <React.Fragment key={i}>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="flex flex-col items-center group/stat cursor-default"
                    >
                      <div className={`p-4 ${stat.bg} rounded-2xl mb-4 border border-white/5 group-hover/stat:border-cyan-500/30 transition-colors`}>
                        {stat.icon}
                      </div>
                      <div className="relative text-center">
                        <h4 className="text-white font-black text-5xl md:text-6xl mb-2 flex items-baseline justify-center">
                          <span className="bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-500">
                            {stat.val}
                          </span>
                        </h4>
                        <div className="h-1 w-0 group-hover/stat:w-full bg-gradient-to-r from-transparent via-cyan-500 to-transparent transition-all duration-500"></div>
                      </div>
                      <p className="text-slate-500 text-[11px] uppercase tracking-[0.3em] font-bold mt-3">
                        {stat.label}
                      </p>
                    </motion.div>

                    {/* Elegant Vertical Divider */}
                    {i < 2 && (
                      <div className="hidden md:block h-20 w-[1px] bg-gradient-to-b from-transparent via-slate-700 to-transparent"></div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Skills;