import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full bg-black/50 border-t border-white/10 py-10 mt-10">
      <div className="max-w-7xl mx-auto px-6 sm:px-16 flex flex-col md:flex-row justify-between items-center gap-6">
        
        <div>
          <p className="text-gray-400 font-medium text-sm text-center md:text-left">
            &copy; {new Date().getFullYear()} Chitikeshi Sreasta. All rights reserved.
          </p>
        </div>
        
        <div className="flex gap-6">
          <a href="https://github.com/SreastaChitikeshi" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-neonBlue transition-colors w-10 h-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10">
            <Github size={20} />
          </a>
          <a href="https://www.linkedin.com/in/sreasta-chitikeshi-a20616341" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-neonPurple transition-colors w-10 h-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10">
            <Linkedin size={20} />
          </a>
          <a href="mailto:sreastachitikeshi66@gmail.com" className="text-gray-400 hover:text-neonBlue transition-colors w-10 h-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10">
            <Mail size={20} />
          </a>
        </div>
        
      </div>
    </footer>
  );
};

export default Footer;
