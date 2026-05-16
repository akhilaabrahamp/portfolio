import React from 'react';
import { 
  GitBranch as GithubIcon, Link as Linkedin, MessageSquare, 
  Mail, Camera, Link2 as Facebook, Download 
} from 'lucide-react';

const AboutSection = () => {
   const socialIcons = [
      { icon: <GithubIcon size={18} />, link: 'https://github.com/akhilaabraham88' },
      { icon: <Linkedin size={18} />, link: 'https://www.linkedin.com/akhilaabraham88' },
  
      { icon: <MessageSquare size={18} />, link: 'https://web.whatsapp.com/9744175248' },
      { icon: <Mail size={18} />, link: 'https://www.mail.com/akhilaabraham88/' },
      { icon: <Camera size={18} />, link: 'https://www.instagram.com/akhilaabraham88/' },
      { icon: <Facebook size={18} />, link: 'https://www.facebook.com/akhilaabraham88/' },
    ];

  return (
    <div id="about" className="relative min-h-screen bg-[#0b162a] text-white font-sans py-20 px-6 md:px-12 lg:px-24 overflow-hidden">
      
      {/* Sidebar Socials */}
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
      <div className="text-center mb-16">
        <p className="text-[#00a8e8] text-sm font-semibold uppercase tracking-widest mb-4">Get To Know Me</p>
        <h2 className="text-5xl md:text-6xl font-bold text-[#00a8e8] relative inline-block">
          About Me
          <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-24 h-1 bg-[#00a8e8] rounded-full"></span>
        </h2>
      </div>

      {/* Content Grid */}
      <div className="max-w-4xl mx-auto">
        
        {/* Bio Card */}
        <div className="bg-[#131f35]/80 backdrop-blur-sm border border-gray-700/50 p-8 md:p-12 rounded-3xl shadow-2xl hover:shadow-[#00a8e8]/10 hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]">
          <h3 className="text-3xl font-bold mb-6 text-gray-100">Passionate Full Stack Developer</h3>
          <p className="text-gray-300 leading-relaxed text-lg mb-8">
           Motivated and detail-oriented Full Stack Developer with hands-on experience in developing responsive and user-friendly web applications. Skilled in Python, Django, Flutter, HTML, CSS, JavaScript, Bootstrap, MySQL, MongoDB, and React. Strong foundation in frontend and backend development with knowledge of database integration and modern web technologies. Quick learner with excellent problem-solving, teamwork, and communication skills, passionate about building efficient and scalable digital solutions. Holds a B.Tech in Electronics and Communication Engineering and is committed to continuous learning and professional growth.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
                              <a href="/resume.pdf" download="Akhila_Abraham_Resume.pdf" className="flex items-center justify-center bg-[#00a8e8] hover:bg-blue-500 text-white px-8 py-3 rounded-full font-medium transition-all shadow-lg shadow-blue-900/20 hover:shadow-xl hover:scale-105">
                                <Download size={18} className="mr-2" />
                                Download Resume
                              </a>
            
            {/* <button className="flex items-center justify-center border border-gray-600 hover:border-white text-white px-8 py-3 rounded-full font-medium transition-all bg-white/5 hover:bg-white/10 shadow-lg hover:shadow-xl hover:scale-105">
              <Send size={18} className="mr-2" />
              Hire Me
            </button> */}
          </div>
        </div>
      </div>

      {/* Decorative Glows */}
      <div className="absolute top-1/4 right-0 w-64 h-64 bg-blue-600/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-[150px] pointer-events-none"></div>
    </div>
  );
};

export default AboutSection;