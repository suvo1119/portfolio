'use client'

import { motion } from 'framer-motion'
import { FaDownload, FaFileAlt, FaCheckCircle } from 'react-icons/fa'

const resumeHighlights = [
  'BTech CSE (Data Science) Student',
  'Web Development Skills',
  'Programming in C, C++, Python, Java',
  'Data Science & ML Basics',
  'Problem Solving & DSA',
  'Team Collaboration',
]

export default function Resume() {
  return (
    <section id="resume" className="py-20 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-400 via-dark-300 to-dark-400" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary-600/10 rounded-full blur-[150px]" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">
            My <span className="gradient-text">Resume</span>
          </h2>
          <p className="section-subtitle">
            Download my resume to learn more about my education, skills, and experience
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card p-8 md:p-12"
          >
            {/* Resume Icon */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="w-20 h-20 mx-auto mb-8 rounded-2xl bg-primary-600/20 flex items-center justify-center"
            >
              <FaFileAlt className="text-4xl text-primary-400" />
            </motion.div>

            {/* Title */}
            <h3 className="text-2xl font-bold text-center text-white mb-6">
              Suvadip Mondal&apos;s Resume
            </h3>

            {/* Highlights */}
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {resumeHighlights.map((highlight, index) => (
                <motion.div
                  key={highlight}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <FaCheckCircle className="text-primary-400 flex-shrink-0" />
                  <span className="text-gray-300">{highlight}</span>
                </motion.div>
              ))}
            </div>

            {/* Download Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="text-center"
            >
              <motion.a
                href="/resume.pdf"
                download="Suvadip_Mondal_Resume.pdf"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary inline-flex items-center gap-3 text-lg px-8 py-4"
              >
                <FaDownload className="animate-bounce" />
                Download CV
              </motion.a>
              <p className="text-gray-500 text-sm mt-4 flex items-center justify-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                PDF format • Last updated 2025
              </p>
            </motion.div>
          </motion.div>

          {/* Additional Note */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7 }}
            className="text-center mt-8"
          >
            <p className="text-gray-400">
              📧 For the most up-to-date resume or any inquiries, feel free to{' '}
              <a href="#contact" className="text-primary-400 hover:underline">
                contact me
              </a>
              .
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
