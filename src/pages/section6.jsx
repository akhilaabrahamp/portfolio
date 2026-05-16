import React from 'react';
import { 
  GitBranch as GithubIcon, Link as Linkedin, MessageSquare, 
  Mail, Camera, Link2 as Facebook, Award, ExternalLink 
} from 'lucide-react';
import htmlCssCert from '../certificates/html&css/html&css.pdf';
import jsCert from '../certificates/js/js.pdf';
import pythonCert from '../certificates/python/LUEATMFEB126477.pdf';
import reactCert from '../certificates/react/LUEETJAN12647.pdf';
import mysqlCert from '../certificates/mysql/LUESQLMAY126153.pdf';

const CertificationsSection = () => {
   const socialIcons = [
      { icon: <GithubIcon size={18} />, link: 'https://github.com/akhilaabraham88' },
      { icon: <Linkedin size={18} />, link: 'https://www.linkedin.com/akhilaabraham88' },
  
      { icon: <MessageSquare size={18} />, link: 'https://web.whatsapp.com/9744175248' },
      { icon: <Mail size={18} />, link: 'https://www.mail.com/akhilaabraham88/' },
      { icon: <Camera size={18} />, link: 'https://www.instagram.com/akhilaabraham88/' },
      { icon: <Facebook size={18} />, link: 'https://www.facebook.com/akhilaabraham88/' },
    ];

  const certifications = [
    { title: "HTML & CSS Design", href: htmlCssCert },
    { title: "JavaScript Development", href: jsCert },
    { title: "Python Programming", href: pythonCert },
    { title: "React JS", href: reactCert },
    { title: "Database Management (MySQL)", href: mysqlCert },
  ];

  return (
    <div id="certifications" className="relative min-h-screen bg-[#030b1d] text-white font-sans py-20 px-6 lg:px-24 overflow-hidden">
      
      {/* Fixed Sidebar Navigation - matching image_584d80.jpg */}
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
        <p className="text-[#00a8e8] text-xs font-bold tracking-[0.2em] uppercase mb-2">Verified Knowledge</p>
        <h2 className="text-5xl font-bold text-[#00a8e8] relative inline-block">
          My Certifications
          <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-20 h-1 bg-[#00a8e8] rounded-full opacity-60"></span>
        </h2>
      </div>

      {/* Certifications Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {certifications.map((cert, idx) => (
          <div 
            key={idx} 
            className="group bg-[#0b162a] border border-gray-800 p-6 rounded-3xl flex items-start space-x-5 hover:border-[#00a8e8]/40 hover:shadow-[0_0_20px_rgba(0,168,232,0.1)] transition-all cursor-default"
          >
            {/* Badge Icon Container */}
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[#00a8e8] flex items-center justify-center shadow-lg shadow-blue-900/20">
              <Award size={24} className="text-white" />
            </div>

            {/* Content */}
            <div className="flex flex-col">
              <h3 className="text-lg font-bold mb-1 group-hover:text-[#00a8e8] transition-colors">
                {cert.title}
              </h3>
              <p className="text-gray-400 text-sm mb-4">Certified professional program</p>
              
              <a 
                href={cert.href} 
                target="_blank" 
                rel="noreferrer" 
                className="flex items-center text-[#00a8e8] text-xs font-medium hover:underline group-hover:opacity-100 opacity-80"
              >
                View certificate
                <ExternalLink size={12} className="ml-1" />
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Background Decorative Glows */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-64 h-64 bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none"></div>
    </div>
  );
};

export default CertificationsSection;