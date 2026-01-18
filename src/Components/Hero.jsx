import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Twitter, Facebook, Download, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import resume from '../assets/Pijush-Sarker-Resume.pdf'
const Hero = () => {
  // ১. স্লাইডিং টেক্সট এর জন্য ডাটা এবং স্টেট
  const roles = ["MERN Stack Web Developer", "Web Developer", "Frontend Developer"];
  const [index, setIndex] = useState(0);

  // ২. অটোমেটিক টেক্সট চেঞ্জ করার ইফেক্ট
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % roles.length);
    }, 3000); // প্রতি ৩ সেকেন্ড পর পর পরিবর্তন হবে
    return () => clearInterval(timer);
  }, [roles.length]);

  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center px-6 overflow-hidden bg-[#0b1120]">
      {/* Background Animated Glows */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1]
        }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-1/4 -left-20 w-72 h-72 bg-cyan-500 rounded-full blur-[120px]"
      />
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.1, 0.15, 0.1]
        }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute bottom-1/4 -right-20 w-72 h-72 bg-blue-500 rounded-full blur-[120px]"
      />

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">

        {/* Text Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="order-2 md:order-1 text-center md:text-left"
        >
          <motion.h3 variants={itemVariants} className="text-cyan-400 font-bold tracking-[0.2em] uppercase text-sm mb-4">
            Available for Hire
          </motion.h3>

          <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
            I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              Pijush Sarker
            </span>
          </motion.h1>

          <motion.h2
            variants={itemVariants}
            className="text-2xl md:text-3xl font-semibold text-slate-200 mb-6 flex items-center justify-center md:justify-start gap-3"
          >
            <span className="text-cyan-500">I'm a</span>
            <div className="flex items-center">
              <AnimatePresence mode="wait">
                <motion.span
                  key={roles[index]}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-cyan-400 font-bold tracking-tight"
                >
                  {roles[index]}
                </motion.span>
              </AnimatePresence>

              <motion.span
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                className="inline-block w-[3px] h-8 bg-cyan-500 ml-1"
              />
            </div>
          </motion.h2>

          <motion.p variants={itemVariants} className="text-slate-400 text-lg mb-10 max-w-lg mx-auto md:mx-0 leading-relaxed">
            Crafting high-performance, beautiful, and user-centric web applications
            using the MERN stack and modern design principles.
          </motion.p>

          {/* Action Buttons */}
          <motion.div variants={itemVariants} className="flex flex-wrap justify-center md:justify-start gap-5 mb-12">
            <motion.a
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0px 0px 20px rgba(34, 211, 238, 0.4)"
              }}
              whileTap={{ scale: 0.95 }}
              href={resume}
              download="Pijush_Sarker_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-slate-900 px-8 py-4 rounded-2xl font-black transition-colors shadow-lg shadow-cyan-500/20"
            >
              <Download size={20} /> DOWNLOAD RESUME
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.05, backgroundColor: "rgba(30, 41, 59, 1)" }}
              href="#projects"
              className="flex items-center gap-2 bg-slate-800/50 text-white px-8 py-4 rounded-2xl font-bold border border-slate-700 transition-all"
            >
              View Projects <ArrowRight size={18} />
            </motion.a>
          </motion.div>

          {/* Social Links */}
          <motion.div variants={itemVariants} className="flex justify-center md:justify-start items-center gap-6">
            <span className="text-slate-500 text-sm font-bold uppercase tracking-widest">Follow Me:</span>
            <div className="flex gap-4">
              {[
                { icon: <Github size={20} />, href: "https://github.com/pijush512" },
                { icon: <Linkedin size={20} />, href: "https://www.linkedin.com/in/pijushsarkeralways" },
                { icon: <Facebook size={20} />, href: "https://www.facebook.com/share/1FDAVFHtBF/" }
              ].map((social, index) => (
                <motion.a
                  key={index}
                  whileHover={{ y: -5, color: "#22d3ee" }}
                  href={social.href}
                  className="w-10 h-10 rounded-xl bg-slate-800/50 flex items-center justify-center text-slate-400 border border-slate-700/50 transition-colors"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Profile Image with Floating Animation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="order-1 md:order-2 flex justify-center"
        >
          <div className="relative group">
            <motion.div
              animate={{
                rotate: [0, 360],
              }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-4 bg-gradient-to-tr from-cyan-500 to-blue-600 rounded-[3rem] opacity-20 blur-2xl"
            />

            <motion.div
              whileHover={{ rotate: 2 }}
              className="relative w-64 h-64 md:w-96 md:h-96 rounded-[3rem] overflow-hidden border-2 border-slate-700 p-3 bg-slate-900 shadow-2xl"
            >
              <img
                src="https://i.ibb.co.com/4Rt4P9C9/Pijush2.jpg"
                alt="Pijush Sarker"
                className="w-full h-full object-cover rounded-[2.2rem] grayscale group-hover:grayscale-0 transition duration-700"
              />
            </motion.div>

            {/* Floating Experience Badge */}
            {/* <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -right-6 bg-slate-800 border border-slate-700 p-4 rounded-2xl shadow-2xl hidden md:block"
            >
              <div className="text-cyan-400 font-black text-2xl">2+</div>
              <div className="text-[10px] text-slate-400 uppercase font-bold tracking-tighter">Years of Experience</div>
            </motion.div> */}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;