import React from 'react';
import { motion } from 'framer-motion';
import heroImg from '../assets/hero-img.jpeg';

const Hero = () => {
  return (
    <section className="relative w-full h-screen mx-auto flex items-center justify-center pt-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-16 flex flex-col sm:flex-row items-center justify-between z-10 w-full gap-10">
        
        {/* Text Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1"
        >
          <h1 className="font-bold text-5xl sm:text-7xl leading-tight">
            Hi, I'm <span className="text-gradient">Chitikeshi Sreasta</span>
          </h1>
          <h2 className="text-2xl sm:text-4xl mt-4 font-semibold text-gray-300">
            AI Developer
          </h2>
          <p className="mt-6 text-gray-400 text-lg max-w-lg leading-relaxed">
            I am a passionate Artificial Intelligence and Data Science student focusing on real-world applications that improve productivity and efficiency.
          </p>
          
          <div className="mt-10 flex gap-4">
            <a href="#projects" className="bg-neonBlue text-black font-semibold px-8 py-3 rounded-full hover:bg-opacity-80 transition-all shadow-[0_0_15px_rgba(0,243,255,0.4)]">
              View My Work
            </a>
            <a href="#" className="border border-neonBlue text-neonBlue font-semibold px-8 py-3 rounded-full hover:bg-neonBlue hover:text-black transition-all">
              Download CV
            </a>
          </div>
        </motion.div>

        {/* 3D Model Placeholder / Float Element */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-1 flex justify-center items-center"
        >
          <div className="w-64 h-64 sm:w-96 sm:h-96 relative">
            {/* Glowing Orb to represent AI */}
            <motion.div 
              animate={{ 
                y: [0, -20, 0],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute inset-0 rounded-full bg-gradient-to-tr from-neonBlue to-neonPurple opacity-30 blur-3xl"
            />
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="w-full h-full rounded-full border border-white/20 glass flex items-center justify-center relative z-10 overflow-hidden shadow-[0_0_30px_rgba(188,19,254,0.3)]"
            >
               <img src={heroImg} alt="Sreasta" className="w-full h-full object-cover opacity-90" />
            </motion.div>
          </div>
        </motion.div>

      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute xs:bottom-10 bottom-32 w-full flex justify-center items-center">
        <a href="#about">
          <div className="w-[35px] h-[64px] rounded-3xl border-4 border-gray-400 flex justify-center items-start p-2">
            <motion.div
              animate={{ y: [0, 24, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, repeatType: 'loop' }}
              className="w-3 h-3 rounded-full bg-white mb-1"
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
