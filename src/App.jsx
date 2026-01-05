import './App.css'
import About from './Components/About';
import Contact from './Components/Contact';
import Education from './Components/Education';
import Hero from './Components/Hero';
import Navbar from './Components/Navbar';
import Projects from './Components/Projects';
import Skills from './Components/Skills';

function App() {

  return (
    <div className="bg-[#0b1120] text-slate-300 min-h-screen font-sans">
      <Navbar></Navbar>
      <Hero></Hero>
      <About></About>
      <Skills></Skills>
      <Education></Education>
      <Projects></Projects>
      <Contact></Contact>
      <footer className="py-10 border-t border-slate-800 text-center text-slate-500">
        <p>&copy; 2026 Your Pijush Sarker. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App
