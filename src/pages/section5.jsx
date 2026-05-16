import React, { useState } from 'react';
import { 
  GitBranch as GithubIcon, Link as Linkedin, MessageSquare, 
  Mail, Camera, Link2 as Facebook, ExternalLink 
} from 'lucide-react';

const ProjectsSection = () => {
  const [activeTab, setActiveTab] = useState('Frontend');

  const socialIcons = [
     { icon: <GithubIcon size={18} />, link: 'https://github.com/akhilaabraham88' },
     { icon: <Linkedin size={18} />, link: 'https://www.linkedin.com/akhilaabraham88' },
 
     { icon: <MessageSquare size={18} />, link: 'https://web.whatsapp.com/9744175248' },
     { icon: <Mail size={18} />, link: 'https://www.mail.com/akhilaabraham88/' },
     { icon: <Camera size={18} />, link: 'https://www.instagram.com/akhilaabraham88/' },
     { icon: <Facebook size={18} />, link: 'https://www.facebook.com/akhilaabraham88/' },
   ];

  const projects = [
  {
    title: "Electronic Shopping Cart",
    letter: "E",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop&crop=center",
    category: "Full Stack",
    desc: "A Django-based e-commerce application that allows users to browse products, manage cart and wishlist, and simulate a real shopping experience.",
    tags: ["DJANGO", "PYTHON", "HTML", "CSS"],
    link: "https://akhilaabrahamp.github.io/electronics-shopping-cart/",
    github: "https://github.com/akhilaabrahamp/electronics-shopping-cart",
  },
  {
    title: "Calculator App",
    letter: "C",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=300&fit=crop&crop=center",
    category: "Frontend",
    desc: "A simple calculator built using HTML, CSS, and JavaScript for performing basic arithmetic operations with a clean UI.",
    tags: ["HTML", "CSS", "JAVASCRIPT"],
    link: "https://akhilaabrahamp.github.io/calculator/",
    github: "https://github.com/akhilaabrahamp/calculator",
  },
  {
    title: "To-Do App",
    letter: "T",
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=400&h=300&fit=crop&crop=center",
    category: "Frontend",
    desc: "A task management app that allows users to add, update, and delete daily tasks efficiently.",
    tags: ["HTML", "CSS", "JAVASCRIPT"],
    link: "https://akhilaabrahamp.github.io/to-do-list/",
    github: "https://github.com/akhilaabrahamp/to-do-list",
  },
  {
    title: "Bank UI",
    letter: "B",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=300&fit=crop&crop=center",
    category: "Vibe Coding",
    desc: "A Flutter-based banking UI showcasing modern card design with gradients, shadows, and responsive layout.",
    tags: ["FLUTTER", "DART", "UI/UX"],
    link: "https://akhilaabrahamp.github.io/bank_ui/",
    github: "https://github.com/akhilaabrahamp/bank_ui",
  },
  {
    title: "Expense Tracker",
    letter: "E",
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400&h=300&fit=crop&crop=center",
    category: "Vibe Coding",
    desc: "A Flutter app to track daily expenses with category selection, date picker, and local storage support.",
    tags: ["FLUTTER", "DART", "LOCALSTORAGE"],
    link: "https://akhilaabrahamp.github.io/expensetracker/",
    github: "https://github.com/akhilaabrahamp/expensetracker",
  },
  {
    title: "MYG",
    letter: "M",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=300&fit=crop&crop=center",
    category: "Vibe Coding",
    desc: "A modern mobile application developed using Flutter with clean UI design, responsive layouts, and enhanced user experience.",
    tags: ["FLUTTER", "UI DESIGN", "RESPONSIVE"],
    link: "https://akhilaabrahamp.github.io/myg/",
    github: "https://github.com/akhilaabrahamp/myg",
  },
 
  {
    title: "AQUAULTRA PROJECT",
    letter: "A",
    image: "https://images.unsplash.com/photo-1544006659-f0b21884ce1d?w=400&h=300&fit=crop&crop=center",
    category: "Full Stack",
    desc: "A modern water purifier web application built using Django with a clean and responsive interface for exploring products and viewing details.",
    tags: ["DJANGO", "BOOTSTRAP", "HTML", "CSS"],
    link: "https://aquaultra.in/",
    github: "https://github.com/akhilaabrahamp/aquaultra",
  },
  {
    title: "PORTFOLIO",
    letter: "P",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop&crop=center",
    category: "Full Stack",
    desc: "A responsive personal portfolio website designed to showcase projects, skills, and achievements with a clean modern UI.",
    tags: ["react", "CSS", "BOOTSTRAP", "JAVASCRIPT"],
    link: "https://akhilaabrahamp.github.io/portfolio/",
    github: "https://github.com/akhilaabrahamp/portfolio",
  }

];

  const filteredProjects = projects.filter(project => project.category === activeTab);
  return (
    <div id="projects" className="relative min-h-screen bg-[#030b1d] text-white font-sans py-20 px-6 lg:px-24">
      
      {/* Sidebar Navigation - matching image_584e75.jpg */}
      <div className="fixed left-6 top-1/2 -translate-y-1/2 z-10 flex flex-col space-y-4">
        {socialIcons.map((social, idx) => (
          <a
            key={idx}
            href={social.link}
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-full border border-gray-700 bg-gray-800/30 text-gray-400 hover:text-[#00a8e8] hover:border-[#00a8e8] transition-all"
          >
            {social.icon}
          </a>
        ))}
      </div>

      {/* Header */}
      <div className="text-center mb-12">
        <p className="text-[#00a8e8] text-xs font-bold tracking-[0.2em] uppercase mb-2">What I Built</p>
        <h2 className="text-5xl font-bold text-[#00a8e8] relative inline-block mb-10">
          Projects
          <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-20 h-1 bg-[#00a8e8] rounded-full"></span>
        </h2>

        {/* Tab Switcher */}
        <div className="flex items-center justify-center space-x-2 bg-[#0b162a] border border-gray-800 p-1 rounded-full max-w-sm mx-auto">
          {['Frontend', 'Full Stack', 'Vibe Coding'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                activeTab === tab 
                ? 'bg-[#00a8e8] text-white shadow-lg' 
                : 'text-gray-400 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredProjects.map((project, idx) => (
          <div key={idx} className="bg-[#0b162a] border border-gray-800 rounded-3xl overflow-hidden flex flex-col group transition-transform hover:-translate-y-2">
            
            {/* Visual Thumbnail Area */}
            <div className="h-48 bg-gradient-to-br from-blue-600/40 to-[#0b162a] flex items-center justify-center relative overflow-hidden">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform group-hover:scale-105"
              />
              {/* Subtle Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b162a] to-transparent opacity-60"></div>
            </div>

            {/* Content Area */}
            <div className="p-6 flex flex-col flex-grow">
              <h3 className="text-xl font-bold mb-2">{project.title}</h3>
              <p className="text-gray-400 text-sm mb-6 line-clamp-2">
                {project.desc}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-8">
                {project.tags.map(tag => (
                  <span key={tag} className="text-[10px] font-bold bg-gray-800 text-gray-400 px-2 py-1 rounded">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Footer Buttons */}
              <div className="mt-auto flex space-x-3">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center space-x-2 bg-gray-800/50 hover:bg-gray-800 text-white py-2 rounded-xl text-sm transition-colors border border-gray-700"
                >
                  <GithubIcon size={16} />
                  <span>Code</span>
                </a>
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center space-x-2 bg-[#00a8e8] hover:bg-blue-500 text-white py-2 rounded-xl text-sm transition-colors shadow-lg shadow-blue-900/20"
                  >
                    <ExternalLink size={16} />
                    <span>Demo</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectsSection;