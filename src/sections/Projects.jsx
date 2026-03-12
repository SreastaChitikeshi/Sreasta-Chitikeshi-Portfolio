import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    name: "AI Digital Twin Project",
    description: "A functional project that creates a virtual representation of a student, predicting academic performance, analyzing productivity, and providing personalized suggestions.",
    technologies: ["Python", "Machine Learning", "Data Analysis"],
    role: "AI Developer",
    features: "Performance Prediction, Productivity Analysis, Personalized Suggestions",
    github: "https://github.com/SreastaChitikeshi",
    live: "#",
    image: "https://via.placeholder.com/600x400/1a1a1a/00f3ff?text=Digital+Twin"
  },
  {
    name: "AI Knowledge Memory System",
    description: "Developed a functional project that minimizes errors and bugs, effectively storing, organizing, and retrieving information using AI concepts.",
    technologies: ["AI", "Python", "Vector Databases"],
    role: "Developer",
    features: "Information Retrieval, Data Organization, Bug Minimization",
    github: "https://github.com/SreastaChitikeshi",
    live: "#",
    image: "https://via.placeholder.com/600x400/1a1a1a/bc13fe?text=Knowledge+System"
  },
  {
    name: "AI Skill Analyzer",
    description: "An AI Resume Skill Analyzer project that extracts skills from resumes, compares them to job requirements, and provides a match score.",
    technologies: ["Python", "NLP", "Machine Learning"],
    role: "Developer",
    features: "Resume Parsing, Skill Extraction, Match Scoring",
    github: "https://github.com/SreastaChitikeshi",
    live: "#",
    image: "https://via.placeholder.com/600x400/1a1a1a/00f3ff?text=Skill+Analyzer"
  }
];

const ProjectCard = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.2 }}
      viewport={{ once: true, amount: 0.2 }}
      className="glass rounded-3xl overflow-hidden flex flex-col group"
    >
      <div className="relative h-60 overflow-hidden">
        <img 
          src={project.image} 
          alt={project.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-darkBg to-transparent opacity-80" />
        
        <div className="absolute top-4 right-4 flex gap-2">
          {project.github !== "#" && (
            <a href={project.github} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center border border-white/20 hover:border-white hover:text-neonBlue transition-all">
              <Github size={20} />
            </a>
          )}
          {project.live !== "#" && (
            <a href={project.live} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center border border-white/20 hover:border-white hover:text-neonPurple transition-all">
              <ExternalLink size={20} />
            </a>
          )}
        </div>
      </div>
      
      <div className="p-8 flex-1 flex flex-col">
        <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-neonBlue transition-colors">{project.name}</h3>
        <p className="text-gray-400 text-sm mb-4 line-clamp-3">{project.description}</p>
        
        <div className="mt-auto">
          <p className="text-xs text-gray-500 mb-1 tracking-wider uppercase font-semibold">Technologies</p>
          <div className="flex flex-wrap gap-2 mb-4">
            {project.technologies.map((tech, i) => (
              <span key={i} className="text-xs font-medium text-neonPurple bg-neonPurple/10 px-2 py-1 rounded-md border border-neonPurple/20">
                {tech}
              </span>
            ))}
          </div>
          
          <div className="pt-4 border-t border-white/10 flex justify-between text-sm text-gray-400 font-medium">
            <span>Role: <span className="text-white">{project.role}</span></span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="max-w-7xl mx-auto px-6 sm:px-16 py-24 w-full">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        <p className="text-gray-400 text-[18px] uppercase tracking-wider">My Work</p>
        <h2 className="text-white font-bold md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] mb-12">Projects.</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;
