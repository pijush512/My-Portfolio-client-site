import React, { useState, useEffect } from 'react';
import { Menu, X, Code2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logo1 from '../assets/PijushLogo1.jpeg'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-[#0b1120]/80 backdrop-blur-xl py-4 border-b border-cyan-500/20 shadow-lg shadow-cyan-500/5' : 'bg-transparent py-7'
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">

        {/* Logo */}
        {/* <motion.div
          whileHover={{ scale: 1.05 }}
          // whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 cursor-pointer"
        >
          <div className="relative p-[2px] bg-gradient-to-tr from-cyan-500 to-blue-500 rounded-full shadow-lg shadow-cyan-500/20">
            <img
              className="w-10 h-10 rounded-full object-cover border-2 border-[#0b1120]"
              src={logo1}
              alt="Pijush Logo"
            />
          </div>
        </motion.div> */}

        <motion.div
          whileHover={{ scale: 1.1, rotate: 5 }} // হোভার করলে সামান্য বড় হবে এবং ঘুরবে
          whileTap={{ scale: 0.9 }}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="relative">
            {/* ১. শ্যাডো এবং পালস এনিমেশন লেয়ার */}
            <div className="absolute inset-0 bg-cyan-500 rounded-full blur-md opacity-40 group-hover:opacity-80 animate-pulse transition-opacity duration-500"></div>

            {/* ২. মেইন লোগো কন্টেইনার */}
            <div className="relative p-[2px] bg-gradient-to-tr from-cyan-500 via-blue-500 to-purple-600 rounded-full shadow-2xl shadow-cyan-500/50">
              <img
                className="w-10 h-10 rounded-full object-cover border-2 border-[#0b1120] transition-all duration-500 group-hover:border-cyan-400"
                src={logo1}
                alt="Pijush Logo"
              />
            </div>

            {/* ৩. একটি এক্সট্রা প্রিমিয়াম শাইন ইফেক্ট */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
          </div>

          {/* ঐচ্ছিক: লোগোর পাশে আপনার নাম */}
          {/* <motion.span
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-white font-black tracking-widest text-lg hidden sm:block"
          >
            PIJUSH<span className="text-cyan-500 animate-pulse">_</span>
          </motion.span> */}
        </motion.div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center space-x-8">
          {navLinks.map((link, index) => (
            <motion.li
              key={link.name}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 + 0.5 }}
            >
              <a
                href={link.href}
                className="relative text-sm font-bold uppercase tracking-widest text-slate-400 hover:text-cyan-400 transition-colors group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
              </a>
            </motion.li>
          ))}

          <motion.li
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1 }}
          >
            <a
              href="#contact"
              className="bg-cyan-500 text-slate-900 px-6 py-2.5 rounded-full text-sm font-black hover:bg-cyan-400 transition-all shadow-lg shadow-cyan-500/20"
            >
              HIRE ME
            </a>
          </motion.li>
        </ul>

        {/* Mobile Menu Button */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          className="md:hidden text-white p-2 bg-slate-800/50 rounded-lg"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </motion.button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-[#0b1120] z-[60] flex flex-col items-center justify-center md:hidden"
          >
            <button
              className="absolute top-8 right-8 text-white p-2 hover:bg-slate-800 rounded-full transition"
              onClick={() => setIsOpen(false)}
            >
              <X size={35} />
            </button>

            <ul className="space-y-10 text-center">
              {navLinks.map((link, index) => (
                <motion.li
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <a
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-4xl font-black text-white hover:text-cyan-400 transition-all tracking-tighter"
                  >
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;