import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Layout, Database, Wrench } from 'lucide-react';

const skillsData = [
  {
    category: "Programming Languages",
    icon: <Code2 className="text-neonBlue" size={32} />,
    items: ["C", "Python", "Java", "Go"]
  },
  {
    category: "Frontend Tools",
    icon: <Layout className="text-neonPurple" size={32} />,
    items: ["HTML", "CSS"]
  },
  {
    category: "Databases",
    icon: <Database className="text-neonBlue" size={32} />,
    items: ["MySQL"]
  },
  {
    category: "Dev Tools",
    icon: <Wrench className="text-neonPurple" size={32} />,
    items: ["VS Code"]
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" } }
};

const Skills = () => {
  return (
    <section id="skills" className="max-w-7xl mx-auto px-6 sm:px-16 py-24 w-full">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
      >
        <p className="text-gray-400 text-[18px] uppercase tracking-wider text-center">Tech Stack</p>
        <h2 className="text-white font-bold md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] mb-16 text-center">My Skills.</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillsData.map((skillGroup, index) => (
            <motion.div 
              key={index} 
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="glass p-8 rounded-3xl border border-white/10 flex flex-col items-center text-center relative overflow-hidden group shadow-lg"
            >
              <div className={`absolute top-0 right-0 w-32 h-32 blur-3xl rounded-full opacity-20 transition-opacity duration-500 group-hover:opacity-40 ${index % 2 === 0 ? 'bg-neonBlue' : 'bg-neonPurple'}`} />
              
              <div className="mb-6 bg-white/5 p-4 rounded-full inline-flex items-center justify-center">
                {skillGroup.icon}
              </div>
              
              <h3 className="text-xl font-bold text-white mb-6">{skillGroup.category}</h3>
              
              <ul className="flex flex-wrap justify-center gap-2">
                {skillGroup.items.map((item, i) => (
                  <li key={i} className="bg-white/10 px-4 py-2 rounded-full text-sm font-medium text-gray-300 shadow-sm border border-white/5 whitespace-nowrap">
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Skills;
