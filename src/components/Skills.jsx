import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Layers, Wrench, Users } from 'lucide-react';

const skillCategories = [
  {
    title: 'Languages',
    icon: <Code2 className="text-blue-400 mr-3" size={24} />,
    skills: ['C++', 'Java', 'Python'],
    color: 'from-neon-blue to-neon-purple'
  },
  {
    title: 'Frameworks',
    icon: <Layers className="text-neon-purple mr-3" size={24} />,
    skills: ['React', 'Node.js', 'Express', 'NumPy', 'Pandas'],
    color: 'from-neon-purple to-muted-cyan'
  },
  {
    title: 'Tools & Platforms',
    icon: <Wrench className="text-muted-cyan mr-3" size={24} />,
    skills: ['Git', 'GitHub', 'VS Code', 'MongoDB', 'SQL'],
    color: 'from-neon-blue to-[#B000FF]'
  },
  {
    title: 'Soft Skills',
    icon: <Users className="text-green-400 mr-3" size={24} />,
    skills: ['Problem Solving', 'Time Management', 'Communication', 'Team Collaboration'],
    color: 'from-muted-cyan to-[#00E5FF]'
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-32 w-full relative z-10 bg-dark-bg border-t border-off-white/[0.02]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 tracking-tight text-off-white">
            Technical <span className="text-neon-purple">Arsenal</span>
          </h2>
          <div className="w-16 h-1 bg-neon-blue/60 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 xl:gap-12">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.15, ease: "easeOut" }}
              whileHover={{ y: -6 }}
              className="bg-[#030305]/60 backdrop-blur-md border border-white/5 hover:border-neon-blue/30 p-8 md:p-10 rounded-2xl transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.4)] hover:shadow-[0_0_20px_rgba(0,229,255,0.15)] relative overflow-hidden group h-full flex flex-col"
            >
              <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${category.color} opacity-80 group-hover:opacity-100 group-hover:shadow-[0_0_15px_rgba(0,229,255,0.5)] transition-all duration-300`} />
              
              <h3 className="text-xl md:text-2xl font-bold text-off-white mb-8 flex items-center tracking-tight">
                {category.icon}
                {category.title}
              </h3>
              
              <div className="flex flex-wrap gap-3 mt-auto">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-dark-bg/80 border border-white/5 rounded-xl text-gray-300 text-sm font-medium tracking-wide hover:bg-white/5 hover:border-neon-blue/30 hover:text-neon-blue hover:shadow-[0_0_10px_rgba(0,229,255,0.2)] transition-all duration-300 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
