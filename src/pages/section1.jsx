import React from 'react';
import { Download, Send } from 'lucide-react';
import TypingEffect from '../components/TypingEffect';

const PortfolioHero = () => {
  const navItems = ['Home', 'About', 'Skills', 'Education', 'Projects', 'Certifications', 'Contact'];

  return (
    <div id="home" className="relative min-h-screen w-full bg-[#030b1d] text-white font-sans overflow-hidden pt-20">
      {/* Background Overlay to mimic image_62b320.jpg */}
      <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900 via-transparent to-transparent"></div>
      
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-12 py-6 bg-[#030b1d]/95 backdrop-blur-sm">
        <div className="text-2xl font-bold text-[#00a8e8]">Akhila Abraham P</div>
        <div className="hidden md:flex space-x-6 text-sm text-gray-300">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-white transition-colors">
              {item}
            </a>
          ))}
        </div>
        {/* <button className="bg-[#00a8e8] hover:bg-blue-500 text-white px-6 py-2 rounded-full text-sm font-medium transition-all">
          Hire Me
        </button> */}
      </nav>

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 pt-32">
        <p className="text-[#00a8e8] font-medium mb-4">Hello, I'm</p>
        
        <h1 className="text-6xl md:text-7xl font-bold mb-4 tracking-tight">
          Akhila <span className="text-[#00a8e8]">Abraham P</span>
        </h1>
        
        <TypingEffect />

        <p className="max-w-2xl text-gray-400 leading-relaxed mb-10">
          React | Django | Flutter — Building responsive and scalable web applications with 
          clean, efficient code and thoughtful design.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a href="/resume.pdf" download="Akhila_Abraham_Resume.pdf" className="flex items-center justify-center bg-[#00a8e8] hover:bg-blue-500 text-white px-8 py-3 rounded-full font-medium transition-all shadow-lg shadow-blue-900/20 hover:shadow-xl hover:scale-105">
                      <Download size={18} className="mr-2" />
                      Download Resume
                    </a>
                    
                    <a href="mailto:akhilaabraham88@gmail.com" className="flex items-center justify-center border border-gray-600 hover:border-white text-white px-8 py-3 rounded-full font-medium transition-all bg-white/5 hover:bg-white/10 shadow-lg hover:shadow-xl hover:scale-105">
                      <Send size={18} className="mr-2" />
                      Hire Me
                    </a>
                  </div>
      </div>

      {/* Decorative Blur Orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-600/10 rounded-full blur-[100px]"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-400/10 rounded-full blur-[120px]"></div>
    </div>
  );
};

export default PortfolioHero;