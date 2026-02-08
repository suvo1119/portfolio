'use client'

import { motion } from 'framer-motion'
import { FaCode, FaBrain, FaRocket } from 'react-icons/fa'

const highlights = [
  {
    icon: FaCode,
    title: 'Web Development',
    description: 'Building responsive and modern web applications',
  },
  {
    icon: FaBrain,
    title: 'Data Science',
    description: 'Exploring AI/ML and data-driven solutions',
  },
  {
    icon: FaRocket,
    title: 'Innovation',
    description: 'Creating impactful software projects',
  },
]

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="about" className="py-20 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-400 via-dark-300 to-dark-400" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="section-subtitle">
            Get to know more about who I am and what drives my passion for technology
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-12 items-center"
        >
          {/* Left Side - Description */}
          <motion.div variants={itemVariants} className="space-y-6">
            <div className="glass-card p-8 hover:shadow-primary-500/5 hover:shadow-2xl">
              <h3 className="text-2xl font-bold mb-4 text-primary-400 flex items-center gap-2">
                Hello! I&apos;m Suvadip
                <span className="text-2xl">✨</span>
              </h3>
              <div className="space-y-4 text-gray-300 leading-relaxed">
                <p>
                  I&apos;m a <span className="text-white font-medium">BTech Computer Science Engineering</span> student 
                  specializing in <span className="text-primary-400 font-medium">Data Science</span>. 
                  My journey in tech began with curiosity about how software shapes our world, 
                  and it has evolved into a deep passion for creating innovative solutions.
                </p>
                <p>
                  I love exploring the intersection of <span className="text-white font-medium">web development</span> and 
                  <span className="text-white font-medium"> artificial intelligence</span>. Whether it&apos;s building 
                  responsive web applications or diving into machine learning algorithms, 
                  I&apos;m always eager to learn and grow.
                </p>
                <p>
                  Currently, I&apos;m focused on strengthening my skills in modern web technologies 
                  like React and Next.js, while also exploring data science tools and techniques 
                  to solve real-world problems.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Highlights */}
          <motion.div variants={itemVariants} className="space-y-6">
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.5 }}
                whileHover={{ scale: 1.02, x: 10 }}
                className="glass-card p-6 flex items-start gap-4 group cursor-pointer"
              >
                <div className="w-12 h-12 rounded-lg bg-primary-600/20 flex items-center justify-center 
                              group-hover:bg-primary-600 transition-colors duration-300">
                  <item.icon className="text-primary-400 group-hover:text-white text-xl transition-colors" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white mb-1">{item.title}</h4>
                  <p className="text-gray-400 text-sm">{item.description}</p>
                </div>
              </motion.div>
            ))}

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-3 gap-4 mt-8"
            >
              {[
                { value: '10+', label: 'Projects' },
                { value: '5+', label: 'Technologies' },
                { value: '∞', label: 'Learning' },
              ].map((stat) => (
                <div key={stat.label} className="glass-card p-4 text-center">
                  <div className="text-2xl font-bold gradient-text">{stat.value}</div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
