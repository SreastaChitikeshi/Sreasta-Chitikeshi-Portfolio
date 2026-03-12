import React from 'react';
import { motion } from 'framer-motion';

const experiences = [
  {
    role: "Your Role (e.g. Frontend Developer)",
    company: "Company Name",
    date: "Month Year - Present",
    points: [
      "Describe your key achievement or responsibility here.",
      "Summarize a project you led or contributed significantly to.",
      "Mention any impact you had on the team or product."
    ],
    technologies: ["Tech 1", "Tech 2", "Tech 3"]
  },
  {
    role: "Previous Role",
    company: "Previous Company",
    date: "Month Year - Month Year",
    points: [
      "Detail your responsibilities and accomplishments in this role.",
      "Highlight specific skills you utilized or developed.",
      "Include quantifiable results if possible (e.g., improved performance by X%)."
    ],
    technologies: ["Tech 1", "Tech 2"]
  }
];

const ExperienceCard = ({ experience, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      viewport={{ once: true, amount: 0.2 }}
      className="mb-12 flex justify-between items-center w-full right-timeline"
    >
      <div className="order-1 w-5/12 hidden md:block"></div>
      
      {/* Timeline Dot */}
      <div className="z-20 flex items-center order-1 shadow-xl w-8 h-8 rounded-full bg-neonBlue">
        <h1 className="mx-auto font-semibold text-lg text-black"></h1>
      </div>
      
      {/* Card Detail */}
      <div className="order-1 glass rounded-3xl p-8 w-full md:w-5/12 relative group hover:shadow-[0_0_30px_rgba(0,243,255,0.2)] transition-shadow duration-300">
        <h3 className="font-bold text-white text-[24px]">{experience.role}</h3>
        <p className="text-neonPurple font-semibold text-[16px] mb-2">{experience.company}</p>
        <p className="text-gray-400 text-sm mb-4 font-mono">{experience.date}</p>
        
        <ul className="list-disc ml-5 space-y-2 text-gray-300 text-[14px] leading-relaxed">
          {experience.points.map((point, i) => (
            <li key={i}>{point}</li>
          ))}
        </ul>
        
        <div className="mt-6 flex flex-wrap gap-2">
          {experience.technologies.map((tech, i) => (
            <span key={i} className="text-xs bg-white/5 border border-white/10 px-3 py-1 rounded-full text-gray-300">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const Experience = () => {
  return (
    <section id="experience" className="max-w-7xl mx-auto px-6 sm:px-16 py-24 w-full">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        <p className="text-gray-400 text-[18px] uppercase tracking-wider text-center">What I have done so far</p>
        <h2 className="text-white font-bold md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] mb-16 text-center">Work Experience.</h2>
        
        <div className="relative wrap overflow-hidden p-10 h-full">
          {/* Vertical Line */}
          <div className="absolute border-opacity-20 border-white h-full border-t-0 border-b-0 border border-l-2 left-[38px] md:left-1/2"></div>
          
          {experiences.map((exp, index) => (
            <div key={index} className={`mb-8 flex justify-between items-center w-full ${index % 2 === 0 ? 'flex-row-reverse left-timeline' : 'right-timeline'}`}>
               <div className="order-1 w-5/12 hidden md:block"></div>
               
               {/* Timeline Dot */}
               <div className="z-20 flex items-center order-1 shadow-[0_0_15px_rgba(188,19,254,0.5)] w-6 h-6 rounded-full bg-neonPurple left-[27px] md:left-auto absolute md:relative">
               </div>
               
               {/* Card Detail md */}
               <div className="order-1 glass rounded-3xl p-6 sm:p-8 w-full md:w-5/12 ml-12 md:ml-0 group hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden">
                 {/* Internal glow line */}
                 <div className={`absolute top-0 w-full h-1 left-0 ${index % 2 === 0 ? 'bg-gradient-to-r from-neonPurple to-transparent' : 'bg-gradient-to-l from-neonBlue to-transparent'}`}></div>
                 
                 <h3 className="font-bold text-white text-xl sm:text-2xl">{exp.role}</h3>
                 <p className={`font-semibold text-[16px] mb-2 ${index % 2 === 0 ? 'text-neonPurple' : 'text-neonBlue'}`}>{exp.company}</p>
                 <p className="text-gray-400 text-sm mb-4 font-mono">{exp.date}</p>
                 
                 <ul className="list-none space-y-2 text-gray-300 text-[14px]">
                   {exp.points.map((point, i) => (
                     <li key={i} className="flex items-start gap-2">
                       <span className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${index % 2 === 0 ? 'bg-neonPurple' : 'bg-neonBlue'}`}></span>
                       <span className="leading-relaxed">{point}</span>
                     </li>
                   ))}
                 </ul>
                 
                 <div className="mt-5 flex flex-wrap gap-2">
                   {exp.technologies.map((tech, i) => (
                     <span key={i} className={`text-xs px-3 py-1 rounded-full border ${index % 2 === 0 ? 'border-neonPurple/30 text-neonPurple/80 bg-neonPurple/5' : 'border-neonBlue/30 text-neonBlue/80 bg-neonBlue/5'}`}>
                       {tech}
                     </span>
                   ))}
                 </div>
               </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Experience;
