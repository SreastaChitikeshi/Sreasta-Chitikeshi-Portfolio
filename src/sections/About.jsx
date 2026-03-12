import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="max-w-7xl mx-auto px-6 sm:px-16 pt-24 pb-12 w-full">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, amount: 0.2 }}
      >
        <p className="text-gray-400 text-[18px] uppercase tracking-wider">Introduction</p>
        <h2 className="text-white font-bold md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] mb-8">Overview.</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="glass p-8 rounded-3xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-r from-neonBlue/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <p className="text-gray-300 text-[17px] leading-[30px]">
              {`I am a passionate Artificial Intelligence and Data Science student with a strong interest in technology, problem-solving, and innovative software development.`} 
              <br/><br/>
              {`I enjoy building practical projects using Python and AI concepts, focusing on real-world applications that improve productivity and efficiency. I actively participate in technical competitions and collaborative team projects, where I apply analytical thinking and creativity to develop effective solutions.`}
              <br/><br/>
              {`My goal is to continuously learn, explore emerging technologies, and contribute to impactful technological advancements.`}
            </p>
          </div>

          <div className="flex flex-col gap-6">
            <div className="glass p-8 rounded-3xl relative overflow-hidden group h-full">
              <div className="absolute inset-0 bg-gradient-to-bl from-neonPurple/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-neonPurple shadow-[0_0_10px_#bc13fe]"></span> Motivations
              </h3>
              <p className="text-gray-300 text-base leading-relaxed">
                {`I’m motivated by solving problems and turning ideas into real applications. Every project helps me learn something new and improve my skills as a developer.`}
              </p>
            </div>
            
            <div className="glass p-8 rounded-3xl relative overflow-hidden group h-full">
              <div className="absolute inset-0 bg-gradient-to-tl from-neonBlue/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-neonBlue shadow-[0_0_10px_#00f3ff]"></span> What Makes Me Unique
              </h3>
              <p className="text-gray-300 text-base leading-relaxed">
                {`My ability to stay curious and keep experimenting. I don’t just write code, I enjoy understanding the problem deeply and finding creative, simple solutions. I also like learning continuously through projects, which helps me grow and adapt quickly.`}
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
