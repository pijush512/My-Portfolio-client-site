import React from 'react';
import { Heart, Coffee, Palette, Trophy, Plane, Quote, User, Code } from 'lucide-react';
import { motion } from 'framer-motion';

const About = () => {
  // Animation Variants
  const fadeInRight = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const fadeInLeft = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const cardHover = {
    hover: {
      y: -10,
      borderColor: "rgba(34, 211, 238, 0.5)",
      boxShadow: "0px 10px 30px rgba(34, 211, 238, 0.1)",
      transition: { duration: 0.3 }
    }
  };

  return (
    <section id="about" className="py-24 bg-slate-900/50 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* Section Header with Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            About <span className="text-cyan-400">Me</span>
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.5 }}
            className="h-1.5 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"
          />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-start">

          {/* Left Side: The Story (Fades in from Left) */}

          <motion.div
            variants={fadeInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold text-white flex items-center gap-3">
              <User className="text-cyan-400" size={28} /> About Me
            </h3>

            <div className="text-slate-400 leading-relaxed space-y-4 text-lg">
              <p>
                Hi, I'm <span className="text-cyan-400 font-medium">Pijush Sarker</span>. My journey into web development started with a simple question: "How do websites work?" This curiosity led me to write my first line of HTML, and I haven't looked back since.
              </p>
              <p>
                Currently, I am an aspiring developer focusing on building clean and user-friendly web interfaces. I spend most of my time practicing <span className="text-white">JavaScript and React</span>, trying to turn creative ideas into reality through code.
              </p>
              <p>
                Even though I am at the beginning of my career, I am a fast learner and always excited to take on new challenges. I love the thrill of fixing a bug and the satisfaction of seeing a project come to life.
              </p>
            </div>

            <motion.div
              whileHover={{ scale: 1.02, x: 5 }}
              className="bg-slate-800/40 p-6 rounded-2xl border border-slate-700/50 hover:border-cyan-500/30 transition-all duration-300"
            >
              <h4 className="text-cyan-400 font-bold mb-2 flex items-center gap-2">
                <Code size={20} /> My Current Focus
              </h4>
              <p className="text-sm text-slate-300">
                Right now, I am dedicated to mastering <span className="text-white">Next.js</span> and modern web technologies. My ultimate goal is to evolve into a highly skilled <span className="text-cyan-400">Full Stack Developer</span>, capable of handling everything from beautiful front-end interfaces to robust back-end systems.
              </p>
            </motion.div>
          </motion.div>

          {/* Right Side: Hobbies (Fades in from Right) */}

          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 gap-6"
          >
            <h3 className="text-2xl font-bold text-white flex items-center gap-3">
              <Heart className="text-pink-500 animate-pulse" size={28} /> Beyond Coding
            </h3>

            <div className="grid sm:grid-cols-2 gap-4">
              {[
                {
                  icon: <Coffee className="text-orange-400 mb-3" size={28} />,
                  title: "Tea & Coffee Lover",
                  desc: "Fueling my late-night coding sessions with the perfect brew.",
                  shadow: "shadow-orange-500/20"
                },
                {
                  icon: <Palette className="text-purple-400 mb-3" size={28} />,
                  title: "Creative Arts",
                  desc: "I find balance by exploring digital arts and creative sketching.",
                  shadow: "shadow-purple-500/20"
                },
                {
                  icon: <Trophy className="text-yellow-500 mb-3" size={28} />,
                  title: "Sports Enthusiast",
                  desc: "A big fan of football; I love the strategy and teamwork involved.",
                  shadow: "shadow-yellow-500/20"
                },
                {
                  icon: <Plane className="text-blue-400 mb-3" size={28} />,
                  title: "Traveling",
                  desc: "Exploring new cultures and places keeps my mind fresh.",
                  shadow: "shadow-blue-500/20"
                }
              ].map((hobby, index) => (
                <motion.div
                  key={index}
                  // হোভার এনিমেশন এবং শ্যাডো ইফেক্ট
                  whileHover={{
                    y: -8,
                    transition: { duration: 0.3 },
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`p-5 bg-slate-800/20 rounded-2xl border border-slate-800 transition-all duration-300 group hover:bg-slate-800/40 hover:border-cyan-500/40 hover:shadow-2xl ${hobby.shadow}`}
                >
                  {/* আইকন এনিমেশন */}
                  <motion.div
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: index * 0.5 }}
                    className="group-hover:scale-110 transition-transform duration-300"
                  >
                    {hobby.icon}
                  </motion.div>

                  <h4 className="text-white font-bold mb-1 group-hover:text-cyan-400 transition-colors">
                    {hobby.title}
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed">{hobby.desc}</p>
                </motion.div>
              ))}
            </div>

            {/* Quote Section with Glow */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              whileHover={{ scale: 1.01 }}
              className="relative p-4 mt-4 bg-slate-900/50 rounded-xl border-l-4 border-cyan-500/50 hover:shadow-[0_0_20px_rgba(34,211,238,0.15)] transition-all duration-500"
            >
              <Quote className="absolute top-2 right-4 text-slate-800/50" size={40} />
              <p className="text-slate-400 italic text-sm relative z-10 leading-relaxed">
                "Logic will get you from A to B. <span className="text-cyan-400">Imagination will take you everywhere.</span>"
              </p>
              <p className="text-[10px] text-slate-600 mt-2 uppercase tracking-widest">— Albert Einstein</p>
            </motion.div>
          </motion.div>



        </div>
      </div>
    </section>
  );
};

export default About;