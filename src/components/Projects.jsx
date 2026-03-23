import React from 'react';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import { Github, ExternalLink, Calendar } from 'lucide-react';

const projects = [
  {
    name: 'Project Management Tool',
    duration: 'Jan 2026 – Feb 2026',
    description: [
      'Developed a highly secure project management platform leveraging the robust MERN stack architecture.',
      'Implemented full authentication, role-based access control (RBAC), live WebSockets, and scalable REST APIs.',
      'Built a heavily responsive frontend coupled tightly with an optimized backend capable of deep scaling.',
      'Containerized and seamlessly deployed using Vercel (frontend) and Render (backend).'
    ],
    tags: ['MongoDB', 'Express', 'React', 'Node.js', 'Render'],
    color: 'from-neon-blue to-neon-purple',
    sourceLink: 'https://github.com/Navadeep206/Project-TOOL',
    liveLink: 'https://projecttool-eo5y.vercel.app/'
  },
  {
    name: 'Fake Job Detection System',
    duration: 'Oct 2025 – Dec 2025',
    description: [
      'Engineered a deterministic NLP-based machine learning model utilizing TF-IDF alongside Logistic Regression.',
      'Overcame severe class imbalance by actively deploying SMOTE algorithms into the training pipeline.',
      'Designed a lightweight Flask backend serving a responsive dashboard for highly accurate, real-time job authenticity predictions.',
      'Validated and benchmarked precision mechanics on complex linguistic sets.'
    ],
    tags: ['Python', 'Scikit-learn', 'Pandas', 'NLP', 'SMOTE', 'Flask'],
    color: 'from-neon-purple to-muted-cyan',
    sourceLink: 'https://github.com/Navadeep206/Fake-Job-Prediction'
  }
];

const ProjectCard = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.15, ease: "easeOut" }}
      className="h-full flex"
    >
      {/* Containerized in flex to stretch heights absolutely evenly */}
      <Tilt
        tiltMaxAngleX={5}
        tiltMaxAngleY={5}
        scale={1.01}
        transitionSpeed={600}
        perspective={2000}
        glareEnable={false}
        className="bg-[#030305]/60 backdrop-blur-md border border-white/5 rounded-2xl w-full flex flex-col group hover:border-neon-blue/30 hover:shadow-[0_0_30px_rgba(0,229,255,0.15)] transition-all duration-300 overflow-hidden relative"
      >
        {/* Accent Bar */}
        <div className={`h-1.5 w-full bg-gradient-to-r ${project.color} opacity-80 group-hover:opacity-100 transition-opacity`} />
        
        <div className="p-8 md:p-10 flex flex-col flex-1">
          <h3 className="text-2xl font-bold text-off-white mb-3 group-hover:text-neon-blue transition-colors duration-300 tracking-tight">
            {project.name}
          </h3>
          
          <div className="flex items-center text-sm font-mono text-neon-purple mb-6 tracking-wide">
            <Calendar size={14} className="mr-2" />
            {project.duration}
          </div>
          
          {/* List bullets that naturally grow to push the CTA to the bottom */}
          <ul className="space-y-3 text-gray-400 text-sm md:text-base leading-relaxed flex-1 mb-8">
            {project.description.map((bullet, i) => (
              <li key={i} className="flex items-start">
                <span className="text-neon-blue mr-3 mt-1.5 text-[0.6rem]">●</span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
          
          <div className="flex flex-wrap gap-2 mb-8 mt-auto">
            {project.tags.map((tag) => (
              <span key={tag} className="px-3 py-1 text-xs font-mono text-off-white/80 bg-white/5 border border-white/10 rounded-xl group-hover:border-neon-blue/40 group-hover:shadow-[0_0_10px_rgba(0,229,255,0.2)] transition-all">
                {tag}
              </span>
            ))}
          </div>
          
          <div className="flex gap-6 pt-6 border-t border-off-white/[0.05] mt-auto">
            {project.sourceLink ? (
              <a href={project.sourceLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-gray-400 hover:text-off-white transition-colors duration-300 font-medium">
                <Github size={18} /> Source Code
              </a>
            ) : (
              <button disabled className="flex items-center gap-2 text-sm text-gray-600 cursor-not-allowed font-medium">
                <Github size={18} /> Source Code
              </button>
            )}
            
            {project.liveLink ? (
              <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-muted-cyan hover:text-neon-blue transition-colors duration-300 font-medium">
                <ExternalLink size={18} /> Live Access
              </a>
            ) : (
              <button disabled className="flex items-center gap-2 text-sm text-gray-600 cursor-not-allowed font-medium">
                <ExternalLink size={18} /> Live Access
              </button>
            )}
          </div>
        </div>
      </Tilt>
    </motion.div>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="py-32 w-full relative z-10 bg-dark-bg border-t border-off-white/[0.02]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 hidden md:block">
        <span className="text-xs font-mono tracking-widest text-off-white/30 uppercase mb-4 block">01 / Selected Work</span>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-16 md:mb-20"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 tracking-tight text-off-white">
            Featured <span className="text-neon-blue">Projects</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-neon-blue to-muted-cyan rounded-full md:hidden"></div>
        </motion.div>

        {/* 2 column grid for perfectly balanced equal height MERN and ML cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 xl:gap-12 items-stretch">
          {projects.map((project, index) => (
            <ProjectCard key={project.name} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
