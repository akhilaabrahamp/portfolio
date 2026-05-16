import React from 'react';
import { 
  GitBranch as GithubIcon, Link as Linkedin, MessageSquare, 
  Mail, Camera, Link2 as Facebook, MapPin, Phone, Send 
} from 'lucide-react';

const FooterSection = () => {
  const socialIcons = [
     { icon: <GithubIcon size={18} />, link: 'https://github.com/akhilaabrahamp' },
     { icon: <Linkedin size={18} />, link: 'https://www.linkedin.com/in/akhila-abraham-p-89709a113/' },
 
     { icon: <MessageSquare size={18} />, link: 'https://web.whatsapp.com/9744175248' },
     { icon: <Mail size={18} />, link: 'https://www.gmail.com/akhilaabraham88@gmail.com/' },
     { icon: <Camera size={18} />, link: 'https://www.instagram.com/akhilaabraham88/' },
     { icon: <Facebook size={18} />, link: 'https://www.facebook.com/akhila.abraham.2025' },
   ];

  const contactDetails = [
    { label: "EMAIL", value: "akhilaabraham88@gmail.com", icon: <Mail size={20} /> },
    { label: "PHONE", value: "+91 9744175248", icon: <Phone size={20} /> },
    { label: "LOCATION", value: "Pandikkad,Malappuram,Kerala, India", icon: <MapPin size={20} /> },
  ];

  return (
    <div id="contact" className="relative min-h-screen bg-[#030b1d] text-white font-sans flex flex-col">
      
      {/* Sidebar Navigation - matches image_58461b.jpg */}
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

      {/* Main Content Area */}
      <div className="flex-grow py-20 px-6 lg:px-24">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-[#00a8e8] relative inline-block">
            Get In Touch
            <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-16 h-1 bg-[#00a8e8] rounded-full"></span>
          </h2>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20">
          {/* Left Column: Info Cards */}
          <div className="lg:col-span-4 space-y-4">
            {contactDetails.map((info, idx) => (
              <div key={idx} className="bg-[#0b162a] border border-gray-800 p-6 rounded-3xl flex items-center space-x-4">
                <div className="w-12 h-12 bg-[#00a8e8] rounded-xl flex items-center justify-center">
                  {info.icon}
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-500 tracking-widest">{info.label}</p>
                  <p className="text-sm font-semibold">{info.value}</p>
                </div>
              </div>
            ))}
            
            <button className="w-full mt-4 bg-gradient-to-r from-[#007cf0] to-[#00dfd8] text-white font-bold py-4 rounded-2xl shadow-lg">
              Chat on WhatsApp
            </button>
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-8 bg-[#0b162a] border border-gray-800 p-8 rounded-3xl">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-500 tracking-widest ml-1">NAME</label>
                  <input type="text" placeholder="Your name" className="w-full bg-[#131f35] border border-gray-700/50 rounded-2xl py-4 px-6 focus:outline-none focus:border-[#00a8e8]" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-500 tracking-widest ml-1">EMAIL</label>
                  <input type="email" placeholder="you@example.com" className="w-full bg-[#131f35] border border-gray-700/50 rounded-2xl py-4 px-6 focus:outline-none focus:border-[#00a8e8]" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-500 tracking-widest ml-1">MESSAGE</label>
                <textarea rows="5" placeholder="Tell me about your project..." className="w-full bg-[#131f35] border border-gray-700/50 rounded-2xl py-4 px-6 focus:outline-none focus:border-[#00a8e8] resize-none"></textarea>
              </div>
              <button className="flex items-center space-x-2 bg-gradient-to-r from-[#007cf0] to-[#00dfd8] text-white font-bold py-3 px-8 rounded-full shadow-lg">
                <Send size={18} />
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Footer Bar - specific to image_58461b.jpg */}
      <footer className="border-t border-gray-800/50 py-8 px-12 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
        <p>© 2026 Akhila Abraham P. Crafted with passion.</p>
        <p>
          Built with <span className="text-[#00a8e8]">React</span> & <span className="text-[#00a8e8]">Tailwind</span>
        </p>
      </footer>
    </div>
  );
};

export default FooterSection;