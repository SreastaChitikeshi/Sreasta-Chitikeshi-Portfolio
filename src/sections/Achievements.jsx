import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Award } from 'lucide-react';

const achievements = [
  {
    title: "Python Programming Certification",
    organization: "Certification Authority",
    date: "2024",
    description: "Successfully completed a comprehensive course in Python programming, covering data structures, algorithms, and application development.",
    link: "https://drive.google.com/file/d/1nefz00KGxAEFT1Qo-Y-T7Ue9Wg6RFJBp/view?usp=drive_link", 
    logo: null 
  },
  {
    title: "EduBridge Professional Certification",
    organization: "EduBridge",
    date: "2024",
    description: "Earned a professional certification focusing on advanced technical skills and industry-relevant projects.",
    link: "https://drive.google.com/file/d/1DDW9XUg6NtBUcmR5S-JPFJsTGIZYJFCD/view?usp=drive_link",
    logo: null
  }
];

const Achievements = () => {
  return (
    <section id="achievements" className="max-w-7xl mx-auto px-6 sm:px-16 py-24 w-full">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        <p className="text-gray-400 text-[18px] uppercase tracking-wider text-center">Recognition & Awards</p>
        <h2 className="text-white font-bold md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] mb-16 text-center">Achievements.</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass rounded-3xl p-8 group hover:shadow-[0_0_30px_rgba(188,19,254,0.15)] transition-all duration-300 border border-white/5 hover:border-neonPurple/30 relative"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                   <h3 className="text-xl font-bold text-white group-hover:text-neonPurple transition-colors">{achievement.title}</h3>
                   <p className="text-neonBlue font-semibold text-sm mt-1">{achievement.organization}</p>
                </div>
                
                {/* Clickable Logo / Link */}
                <a 
                  href={achievement.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 bg-neonPurple/10 rounded-2xl hover:bg-neonPurple/20 transition-all border border-neonPurple/20 group/link"
                  title="View Certificate"
                >
                  {achievement.logo ? (
                    <img src={achievement.logo} alt="logo" className="w-6 h-6 object-contain" />
                  ) : (
                    <ExternalLink size={20} className="text-neonPurple group-hover/link:scale-110 transition-transform" />
                  )}
                </a>
              </div>
              
              <div className="flex items-center gap-2 mb-3">
                 <span className="text-xs font-mono text-gray-500 bg-white/5 px-2 py-1 rounded">{achievement.date}</span>
              </div>
              
              <p className="text-gray-400 text-sm leading-relaxed">{achievement.description}</p>
              
              <div className="absolute -bottom-1 -right-1 opacity-10 group-hover:opacity-20 transition-opacity">
                <Award size={80} className="text-neonPurple" />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Achievements;
