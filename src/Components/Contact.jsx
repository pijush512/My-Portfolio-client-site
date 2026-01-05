import React from 'react';
import { Mail, Phone, MessageSquare, Send } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact = () => {
  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="contact" className="py-24 px-6 bg-[#0b1120] relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-black text-white mb-4 tracking-tight">
            Get In <span className="text-cyan-400">Touch</span>
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto text-lg">
            Let's build something amazing together! Amar sathe jogajog korar jonno message din.
          </p>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-1.5 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mt-6 rounded-full"
          />
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12">
          
          {/* 1. Contact Info Cards */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            {[
              { icon: <Mail size={24} />, title: "Email Me", detail: "pijushsarker711@gmail.com", link: "mailto:yourname@email.com", label: "Send Email", color: "cyan" },
              { icon: <Phone size={24} />, title: "Call Me", detail: "+880 1734781457", label: "Available 10AM - 10PM", color: "blue" },
              { icon: <MessageSquare size={24} />, title: "WhatsApp", detail: "+880 1734781457", link: "https://wa.me/8801XXXXXXXXX", label: "Message Now", color: "green" }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -5, scale: 1.02 }}
                className={`bg-slate-900/50 p-6 rounded-[2rem] border border-slate-800 hover:border-${item.color}-500/30 transition-all group backdrop-blur-sm`}
              >
                <div className={`w-12 h-12 bg-${item.color}-500/10 rounded-2xl flex items-center justify-center text-${item.color}-400 mb-4 group-hover:scale-110 transition-transform`}>
                  {item.icon}
                </div>
                <h4 className="text-white font-bold mb-1">{item.title}</h4>
                <p className="text-slate-400 text-sm mb-3">{item.detail}</p>
                {item.link ? (
                  <a href={item.link} className={`text-${item.color}-400 text-xs font-black uppercase tracking-widest hover:underline`}>{item.label}</a>
                ) : (
                  <span className={`text-${item.color}-400 text-xs font-black uppercase tracking-widest`}>{item.label}</span>
                )}
              </motion.div>
            ))}
          </motion.div>

          {/* 2. Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2 bg-slate-900/50 p-8 md:p-12 rounded-[2.5rem] border border-slate-800 backdrop-blur-sm"
          >
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-500 ml-2 uppercase tracking-widest">Your Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe" 
                    className="w-full bg-slate-800/40 border border-slate-700/50 p-4 rounded-2xl focus:outline-none focus:border-cyan-400 focus:bg-slate-800 transition-all text-white" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-500 ml-2 uppercase tracking-widest">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com" 
                    className="w-full bg-slate-800/40 border border-slate-700/50 p-4 rounded-2xl focus:outline-none focus:border-cyan-400 focus:bg-slate-800 transition-all text-white" 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-500 ml-2 uppercase tracking-widest">Subject</label>
                <input 
                  type="text" 
                  placeholder="Project Collaboration" 
                  className="w-full bg-slate-800/40 border border-slate-700/50 p-4 rounded-2xl focus:outline-none focus:border-cyan-400 focus:bg-slate-800 transition-all text-white" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-500 ml-2 uppercase tracking-widest">Message</label>
                <textarea 
                  rows="5" 
                  placeholder="Tell me more about your project..." 
                  className="w-full bg-slate-800/40 border border-slate-700/50 p-4 rounded-2xl focus:outline-none focus:border-cyan-400 focus:bg-slate-800 transition-all text-white resize-none"
                ></textarea>
              </div>
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center justify-center gap-3 w-full py-5 bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-900 font-black rounded-2xl transition-all shadow-xl shadow-cyan-500/20 uppercase tracking-[0.2em]"
              >
                Send Message <Send size={20} />
              </motion.button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;