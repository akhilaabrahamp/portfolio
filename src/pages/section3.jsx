import React from 'react';
import { 
  GitBranch as GithubIcon, Link as Linkedin, MessageSquare, 
  Mail, Camera, Link2 as Facebook 
} from 'lucide-react';

const SkillsSection = () => {
   const socialIcons = [
      { icon: <GithubIcon size={18} />, link: 'https://github.com/akhilaabraham88' },
      { icon: <Linkedin size={18} />, link: 'https://www.linkedin.com/akhilaabraham88' },
  
      { icon: <MessageSquare size={18} />, link: 'https://web.whatsapp.com/9744175248' },
      { icon: <Mail size={18} />, link: 'https://www.mail.com/akhilaabraham88/' },
      { icon: <Camera size={18} />, link: 'https://www.instagram.com/akhilaabraham88/' },
      { icon: <Facebook size={18} />, link: 'https://www.facebook.com/akhilaabraham88/' },
    ];

  const skillGroups = [
    {
      title: "Frontend",
      skills: [
        { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
        { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
        { name: "Bootstrap", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" },
        { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
        { name: "jQuery", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jquery/jquery-original.svg" },
        { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
      ]
    },
    {
      title: "Backend",
      skills: [
        { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
        { name: "Django", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg" },
      ]
    },
    {
      title: "Database",
      skills: [
        { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
        // { name: "Oracle", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/oracle/oracle-original.svg" },
        { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
      ]
    },
    {
      title: "App Development",
      skills: [
        { name: "Flutter", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg" },
        { name: "Dart", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dart/dart-original.svg" },
        { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
      ]
    }
  ];

  return (
    <div id="skills" className="relative min-h-screen bg-[#0b162a] text-white font-sans py-16 px-6 md:px-24">
      
      {/* Fixed Sidebar - matching image_585615.jpg */}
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

      {/* Section Header */}
      <div className="text-center mb-16">
        <h2 className="text-5xl font-bold text-[#00a8e8] relative inline-block">
          My Skills
          <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-20 h-1 bg-[#00a8e8] rounded-full"></span>
        </h2>
      </div>

      {/* Skills Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {skillGroups.map((group, idx) => (
          <div key={idx} className="bg-[#131f35]/80 backdrop-blur-sm border border-gray-700/50 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]">
            <div className="flex items-center mb-8">
              <div className="w-2 h-2 rounded-full bg-[#00a8e8] mr-3"></div>
              <h3 className="text-xl font-semibold text-gray-100">{group.title}</h3>
            </div>
            
            <div className="flex flex-wrap gap-4">
              {group.skills.map((skill, sIdx) => (
                <div 
                  key={sIdx} 
                  className="flex flex-col items-center justify-center bg-[#0b162a] border border-gray-700/30 rounded-2xl w-24 h-24 md:w-28 md:h-28 p-2 hover:border-[#00a8e8]/50 hover:shadow-lg hover:shadow-[#00a8e8]/20 transition-all duration-300 hover:scale-110 cursor-default group"
                >
                  <img 
                    src={skill.icon} 
                    alt={skill.name} 
                    className="w-10 h-10 mb-2 transition-all group-hover:brightness-110"
                  />
                  <span className="text-xs text-gray-400 group-hover:text-white transition-colors">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillsSection;