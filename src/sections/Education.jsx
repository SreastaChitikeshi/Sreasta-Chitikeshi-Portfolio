import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Trophy, Award } from 'lucide-react';

const Education = () => {
  return (
    <section id="education" className="max-w-7xl mx-auto px-6 sm:px-16 py-24 w-full">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true, amount: 0.2 }}
      >
        <p className="text-gray-400 text-[18px] uppercase tracking-wider text-center">My Academic Journey</p>
        <h2 className="text-white font-bold md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] mb-16 text-center">Education.</h2>
        
        <div className="max-w-3xl mx-auto">
          <h3 className="text-3xl font-bold text-white mb-8 flex items-center justify-center gap-3">
            <GraduationCap className="text-neonBlue" size={36} /> Academic Background
          </h3>
          
          <div className="glass p-8 rounded-3xl relative overflow-hidden group mb-6">
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-neonBlue rounded-l-3xl"></div>
            <h4 className="text-xl font-bold text-white">Bachelors of Technology</h4>
            <p className="text-neonBlue font-semibold mt-1">Swami Vivekananda Institute Of Technology</p>
            <p className="text-gray-400 text-sm mb-4 font-mono">2024 - 2028</p>
            <p className="text-gray-300 text-sm leading-relaxed">
              GPA: 8.59
            </p>
          </div>

          <div className="glass p-8 rounded-3xl relative overflow-hidden group">
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-neonBlue rounded-l-3xl"></div>
            <h4 className="text-xl font-bold text-white">Intermediate</h4>
            <p className="text-neonBlue font-semibold mt-1">Abhyaas Junior College</p>
            <p className="text-gray-400 text-sm mb-4 font-mono">2022 - 2024</p>
            <p className="text-gray-300 text-sm leading-relaxed">
              GPA: 9.4
            </p>
          </div>

          <div className="glass p-8 rounded-3xl relative overflow-hidden group">
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-neonBlue rounded-l-3xl"></div>
            <h4 className="text-xl font-bold text-white">SSC</h4>
            <p className="text-neonBlue font-semibold mt-1">Vijaya High School</p>
            <p className="text-gray-400 text-sm mb-4 font-mono">2021 - 2022</p>
            <p className="text-gray-300 text-sm leading-relaxed">
              GPA: 9.5
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Education;
