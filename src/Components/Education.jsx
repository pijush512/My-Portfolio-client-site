import React from 'react';
import { GraduationCap, Calendar, MapPin, Award, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';

const Education = () => {
  const educationData = [
    {
      degree: "B.Sc in Computer Science & Engineering",
      institution: "Global Institute of Information Technology",
      duration: "2021 - 2026",
      location: "Tangail, Bangladesh",
      result: "CGPA: Pending / 4.00",
      description: "Specializing in Software Engineering and Full-Stack Development. Actively participating in research focused on modern web architectures and AI integration.",
      color: "from-cyan-500 to-blue-500"
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Mirzapur Govt College",
      duration: "2018 - 2020",
      location: "Tangail, Bangladesh",
      result: "GPA: 3.92 / 5.00",
      description: "Completed higher secondary education with a Science background, focusing on Advanced Mathematics and Physics.",
      color: "from-blue-500 to-indigo-600"
    }
  ];

  return (
    <section id="education" className="py-24 px-6 bg-[#0b1120] relative overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-600/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center text-center mb-24"
        >
          <span className="text-cyan-400 font-bold tracking-[0.3em] uppercase text-xs mb-3">Learning Path</span>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight">
            Educational <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Journey</span>
          </h2>
          <div className="h-1.5 w-24 bg-gradient-to-r from-cyan-400 to-blue-600 rounded-full shadow-[0_0_15px_rgba(34,211,238,0.5)]"></div>
        </motion.div>

        {/* Timeline Content */}
        <div className="relative ml-2 md:ml-12">
          {/* Animated Main Timeline Path */}
          <motion.div 
            initial={{ height: 0 }}
            whileInView={{ height: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute left-0 top-2 w-[2px] bg-gradient-to-b from-cyan-500 via-blue-500/40 to-transparent"
          />

          <div className="space-y-12">
            {educationData.map((edu, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: index * 0.2 }}
                className="relative pl-10 md:pl-16 group"
              >
                
                {/* Modern Timeline Junction Icon */}
                <div className="absolute -left-[18px] top-0 z-20 transition-transform duration-500 group-hover:scale-110">
                    <div className="relative">
                        <motion.div 
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="absolute inset-0 bg-cyan-400/20 rounded-full blur-md"
                        />
                        <div className="relative w-9 h-9 bg-slate-900 border-2 border-cyan-400 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(34,211,238,0.3)]">
                            <BookOpen size={18} className="text-cyan-400" />
                        </div>
                    </div>
                </div>
                
                {/* Elegant Education Card */}
                <motion.div 
                  whileHover={{ x: 10 }}
                  className="bg-slate-900/30 backdrop-blur-md p-8 rounded-[2.5rem] border border-slate-800/50 hover:border-cyan-500/40 transition-all duration-500 shadow-xl group/card relative overflow-hidden"
                >
                  {/* Card Inner Glow */}
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${edu.color} opacity-[0.03] rounded-full -mr-16 -mt-16 group-hover/card:opacity-[0.08] transition-opacity`} />

                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                    <div>
                      <h3 className="text-2xl md:text-3xl font-black text-white mb-2 leading-tight">
                        {edu.degree}
                      </h3>
                      <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm tracking-wide">
                        <GraduationCap size={20} className="opacity-80" />
                        {edu.institution}
                      </div>
                    </div>
                    
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800/50 rounded-2xl border border-slate-700/50 text-slate-300 text-xs font-bold whitespace-nowrap self-start md:self-center">
                      <Calendar size={14} className="text-cyan-400" />
                      {edu.duration}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 mb-6">
                    <div className="flex items-center gap-2 text-slate-400 text-sm bg-slate-800/20 px-4 py-2 rounded-xl border border-slate-700/30">
                      <MapPin size={16} className="text-red-400/70" />
                      {edu.location}
                    </div>
                    <div className="flex items-center gap-2 text-white text-sm bg-gradient-to-r from-cyan-500/10 to-blue-500/10 px-4 py-2 rounded-xl border border-cyan-500/20">
                      <Award size={16} className="text-yellow-500" />
                      <span className="font-bold tracking-tight">{edu.result}</span>
                    </div>
                  </div>

                  <p className="text-slate-400 leading-relaxed text-base md:text-lg max-w-3xl">
                    {edu.description}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Education;