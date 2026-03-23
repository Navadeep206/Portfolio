import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, BookOpen, Target } from 'lucide-react';

const education = [
  {
    role: 'B.Tech in Artificial Intelligence & Machine Learning',
    institution: 'Lovely Professional University',
    date: '2023 - Present',
    details: 'CGPA: 7.61. Specializing in Deep Learning and advanced system integrations.'
  },
  {
    role: 'Intermediate',
    institution: 'Narayana Junior College',
    date: '2021 - 2023',
    details: 'Score: 97.9%. Rigorous foundation in Mathematics and Physics.'
  },
  {
    role: 'Secondary School Certificate (SSC)',
    institution: 'RMC High School',
    date: '2021',
    details: 'Score: 100%. Board Topper.'
  }
];

const trainings = [
  {
    title: 'MERN Stack & DevOps Training',
    issuer: 'Programming Patashala',
    date: 'May 2025 – June 2025',
    points: [
      'Built full-stack applications with robust REST APIs and complex authentication strategies.',
      'Learned Docker containerization, CI/CD pipeline automation, and advanced deployment practices.'
    ]
  }
];

const certificates = [
  {
    title: 'ChatGPT-4 Prompt Engineering',
    issuer: 'Infosys Springboard',
    date: 'Aug 2025 – Sep 2025',
    link: 'https://drive.google.com/file/d/1_RJMsemNvq8oDwHbKJwDJs0Bj38mTKVW/view'
  },
  {
    title: 'Master Generative AI & Tools',
    issuer: 'Udemy',
    date: 'Sep 2025 – Oct 2025',
    link: 'https://drive.google.com/file/d/1r7cRTRhjccK6fgms9ttqWkaH7zx0B208/view'
  }
];

const achievements = [
  'Successfully selected to participate in the prestigious Code of Duty Hackathon (Web Development Track).'
];

const Experience = () => {
  return (
    <section id="experience" className="py-32 w-full relative z-10 bg-dark-bg border-t border-off-white/[0.02]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-24"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 tracking-tight text-off-white">
            My <span className="text-neon-purple">Journey</span>
          </h2>
          <div className="w-16 h-1 bg-neon-purple/60 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Left Column: Education Timeline */}
          <div>
            <div className="flex items-center mb-12">
              <GraduationCap className="text-neon-purple mr-4" size={32} />
              <h3 className="text-3xl font-bold text-off-white tracking-tight">Education</h3>
            </div>
            
            <div className="relative border-l border-off-white/[0.08] ml-4 md:ml-6 pl-8 md:pl-10 space-y-12">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.8, delay: index * 0.15, ease: "easeOut" }}
                  className="relative"
                >
                  <div className="absolute -left-[45px] md:-left-[53px] top-1.5 w-4 h-4 rounded-full bg-dark-bg border-4 border-neon-purple z-10 shadow-[0_0_10px_rgba(139,92,246,0.3)]"></div>
                  
                  <div className="bg-[#030305]/60 backdrop-blur-md border border-white/5 p-8 rounded-2xl hover:border-neon-purple/40 hover:shadow-[0_0_20px_rgba(176,0,255,0.15)] transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.4)] group">
                    <span className="text-xs md:text-sm font-mono text-neon-blue mb-3 block tracking-wider uppercase">{edu.date}</span>
                    <h4 className="text-xl md:text-2xl font-bold text-off-white mb-2 group-hover:text-neon-blue transition-colors duration-300 tracking-tight">{edu.role}</h4>
                    <h5 className="text-sm text-gray-500 font-medium mb-4 uppercase tracking-wider">{edu.institution}</h5>
                    <p className="text-gray-400 leading-relaxed text-sm md:text-base">{edu.details}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Training, Certificates & Achievements */}
          <div className="space-y-16">
            
            {/* Training */}
            <div>
              <div className="flex items-center mb-10">
                <BookOpen className="text-neon-blue mr-4" size={30} />
                <h3 className="text-3xl font-bold text-off-white tracking-tight">Training</h3>
              </div>
              <div className="space-y-6">
                {trainings.map((train, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: index * 0.15, ease: "easeOut" }}
                    className="bg-[#030305]/60 backdrop-blur-md border border-white/5 p-8 rounded-2xl hover:border-neon-blue/40 hover:shadow-[0_0_20px_rgba(0,229,255,0.15)] transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.4)] group"
                  >
                    <span className="text-xs font-mono text-muted-cyan mb-2 block tracking-wider uppercase">{train.date}</span>
                    <h4 className="text-xl font-bold text-off-white mb-2 tracking-tight group-hover:text-muted-cyan transition-colors">{train.title}</h4>
                    <div className="text-sm text-gray-500 font-medium mb-5 uppercase tracking-wider">{train.issuer}</div>
                    <ul className="space-y-2 text-gray-400 text-sm leading-relaxed">
                      {train.points.map((pt, i) => (
                        <li key={i} className="flex items-start">
                          <span className="text-muted-cyan mr-2 mt-1.5 text-[0.5rem]">●</span>
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Certificates */}
            <div>
              <div className="flex items-center mb-8">
                <Award className="text-green-400 mr-4" size={30} />
                <h3 className="text-3xl font-bold text-off-white tracking-tight">Certifications</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {certificates.map((cert, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 + (index * 0.1), ease: "easeOut" }}
                    className="bg-[#030305]/60 backdrop-blur-md border border-white/5 p-6 rounded-2xl hover:border-muted-cyan/40 hover:shadow-[0_0_20px_rgba(112,0,255,0.15)] transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.4)] flex flex-col justify-between group"
                  >
                    <div>
                      {cert.link ? (
                        <a href={cert.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                          <h4 className="text-lg font-bold text-off-white mb-2 tracking-tight group-hover:text-green-400 transition-colors">{cert.title}</h4>
                          <span className="text-gray-500 group-hover:text-green-400 mb-2 transition-colors">↗</span>
                        </a>
                      ) : (
                        <h4 className="text-lg font-bold text-off-white mb-2 tracking-tight group-hover:text-green-400 transition-colors">{cert.title}</h4>
                      )}
                      <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-4">{cert.issuer}</div>
                    </div>
                    <span className="text-xs font-mono text-gray-600 block">{cert.date}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div>
              <div className="flex items-center mb-8">
                <Target className="text-pink-400 mr-4" size={30} />
                <h3 className="text-3xl font-bold text-off-white tracking-tight">Milestones</h3>
              </div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                className="bg-[#030305]/60 backdrop-blur-md border border-white/5 p-8 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.4)] border-l-4 border-l-muted-cyan/80 hover:shadow-[0_0_20px_rgba(112,0,255,0.15)] transition-all duration-300"
              >
                <ul className="space-y-4 text-gray-300 text-sm md:text-base">
                  {achievements.map((achieve, i) => (
                    <li key={i} className="flex items-start">
                      <span className="text-pink-500 mr-3 mt-1.5 font-bold">✓</span>
                      <span className="leading-relaxed">{achieve}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
