import React from 'react';
import { 
  GitBranch as GithubIcon, Link as Linkedin, MessageSquare, 
  Mail, Camera, Link2 as Facebook, GraduationCap 
} from 'lucide-react';

const EducationSection = () => {
   const socialIcons = [
      { icon: <GithubIcon size={18} />, link: 'https://github.com/akhilaabraham88' },
      { icon: <Linkedin size={18} />, link: 'https://www.linkedin.com/akhilaabraham88' },
  
      { icon: <MessageSquare size={18} />, link: 'https://web.whatsapp.com/9744175248' },
      { icon: <Mail size={18} />, link: 'https://www.mail.com/akhilaabraham88/' },
      { icon: <Camera size={18} />, link: 'https://www.instagram.com/akhilaabraham88/' },
      { icon: <Facebook size={18} />, link: 'https://www.facebook.com/akhilaabraham88/' },
    ];
  const educationData = [
    { 
      year: "2025 — 2026",
      title: "Diploma in software engineering",
      subTitle: "Sinet perinthalmanna",
      description: "Full Stack Developer skilled in Flutter, Python, Django, React, JavaScript, HTML, CSS, Bootstrap, MySQL, and MongoDB.",
      position: "left"
    },
    {
      year: "2013 — 2017",
      title: "B.Tech in Electronics and Communication Engineering",
      subTitle: "Vimal Jyothi Engineering College,kannur, Kerala, India",
      description: "B.Tech in Electronics and Communication Engineering with knowledge in electronics, communication systems, and modern technologies. Skilled in problem-solving, programming, and hardware-software integration.",
      position: "right"
    },
    {
      year: "2011 — 2013",
      title: " Higher Secondary",
      subTitle: "Government Higher Secondary School, Pandikkad, Kerala, India",
      description: "Built strong foundations in mathematics, logic, and programming fundamentals.",
      position: "left"
    },
    {
      year: "2008 — 2011",
      title: "School Education",
      subTitle: "Pandhallur higher secondary school, Kerala, India",
      description: "Completed secondary education with a strong foundation in academics, communication skills, and problem-solving abilities.",
      position: "right"
    }
  ];

  return (
    <div id="education" className="relative min-h-screen bg-[#030b1d] text-white font-sans py-20 px-6 overflow-hidden">
      
      {/* Sidebar Socials - matching image_5851f8.jpg */}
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

      {/* Header Section */}
      <div className="text-center mb-24">
        <p className="text-[#00a8e8] text-xs font-bold tracking-[0.2em] uppercase mb-2">My Journey</p>
        <h2 className="text-5xl font-bold text-[#00a8e8] relative inline-block">
          Education
          <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-20 h-1 bg-[#00a8e8] rounded-full opacity-60"></span>
        </h2>
      </div>

      {/* Timeline Container */}
      <div className="relative max-w-5xl mx-auto">
        
        {/* Center Vertical Line */}
        <div className="absolute left-1/2 -translate-x-1/2 w-[2px] h-full bg-[#00a8e8] opacity-50"></div>

        <div className="space-y-12">
          {educationData.map((item, idx) => (
            <div key={idx} className={`relative flex items-center justify-between w-full ${item.position === 'right' ? 'flex-row-reverse' : ''}`}>
              
              {/* Card Content */}
              <div className="w-[45%] bg-[#0b162a] border border-gray-800 p-8 rounded-3xl shadow-xl hover:border-[#00a8e8]/30 transition-all">
                <p className="text-[#00a8e8] text-sm font-medium mb-2">{item.year}</p>
                <h3 className="text-xl font-bold mb-1">{item.title}</h3>
                <h4 className="text-gray-300 text-sm mb-4 font-medium">{item.subTitle}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
              </div>

              {/* Timeline Icon Node */}
              <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center w-10 h-10 rounded-full bg-[#00a8e8] shadow-[0_0_15px_rgba(0,168,232,0.5)] z-10">
                <GraduationCap size={20} className="text-white" />
              </div>

              {/* Empty Space for the other side */}
              <div className="w-[45%]"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Decorative Blur Orbs */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-blue-600/5 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none"></div>
    </div>
  );
};

export default EducationSection;