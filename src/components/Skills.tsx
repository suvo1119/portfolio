'use client'

import { motion } from 'framer-motion'
import { 
  SiC, SiCplusplus, SiPython, SiJavascript, SiTypescript,
  SiHtml5, SiCss3, SiReact, SiNextdotjs, SiTailwindcss,
  SiGit, SiGithub
} from 'react-icons/si'
import { FaJava, FaDatabase } from 'react-icons/fa'

const skills = [
  { name: 'C', icon: SiC, color: '#A8B9CC', category: 'Languages' },
  { name: 'C++', icon: SiCplusplus, color: '#00599C', category: 'Languages' },
  { name: 'Python', icon: SiPython, color: '#3776AB', category: 'Languages' },
  { name: 'Java', icon: FaJava, color: '#007396', category: 'Languages' },
  { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E', category: 'Languages' },
  { name: 'TypeScript', icon: SiTypescript, color: '#3178C6', category: 'Languages' },
  { name: 'HTML5', icon: SiHtml5, color: '#E34F26', category: 'Web' },
  { name: 'CSS3', icon: SiCss3, color: '#1572B6', category: 'Web' },
  { name: 'React', icon: SiReact, color: '#61DAFB', category: 'Frameworks' },
  { name: 'Next.js', icon: SiNextdotjs, color: '#FFFFFF', category: 'Frameworks' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4', category: 'Frameworks' },
  { name: 'Git', icon: SiGit, color: '#F05032', category: 'Tools' },
  { name: 'GitHub', icon: SiGithub, color: '#FFFFFF', category: 'Tools' },
  { name: 'Data Science', icon: FaDatabase, color: '#3B82F6', category: 'Other' },
]

const categories = ['Languages', 'Web', 'Frameworks', 'Tools', 'Other']

export default function Skills() {
  return (
    <section id="skills" className="py-20 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-600/10 rounded-full blur-[150px]" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="section-subtitle">
            Technologies and tools I work with to bring ideas to life
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-4"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.3 }}
              whileHover={{ 
                scale: 1.08, 
                y: -8,
              }}
              style={{ 
                boxShadow: 'none',
              }}
              className="glass-card p-5 flex flex-col items-center gap-3 cursor-pointer group hover:shadow-2xl"
            >
              <div 
                className="w-12 h-12 flex items-center justify-center rounded-lg transition-all duration-300"
                style={{ backgroundColor: `${skill.color}15` }}
              >
                <skill.icon 
                  className="text-2xl transition-transform duration-300 group-hover:scale-110" 
                  style={{ color: skill.color }}
                />
              </div>
              <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">
                {skill.name}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Skill Categories Legend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-12 flex flex-wrap justify-center gap-4"
        >
          {categories.map((category) => (
            <span
              key={category}
              className="px-4 py-2 glass-card text-xs text-gray-400 font-medium"
            >
              {category}
            </span>
          ))}
        </motion.div>

        {/* Learning More Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="glass-card inline-block px-8 py-4">
            <p className="text-gray-400">
              🚀 Always learning and exploring new technologies to stay updated with the industry trends
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
