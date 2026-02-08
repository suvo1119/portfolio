'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { FaArrowDown } from 'react-icons/fa'
import AnimatedBackground from './AnimatedBackground'
import Typewriter from './Typewriter'

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  }

  const floatingVariants = {
    animate: {
      y: [0, -15, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  }

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20 md:pt-0"
    >
      {/* Animated Background */}
      <AnimatedBackground />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="container mx-auto px-4 text-center relative z-10"
      >
        {/* Greeting Badge */}
        <motion.div
          variants={itemVariants}
          className="inline-block mb-6"
        >
          <span className="px-5 py-2.5 glass-card text-sm text-primary-300 font-medium inline-flex items-center gap-2 hover:scale-105 transition-transform cursor-default">
            <span className="animate-bounce">👋</span> Welcome to my portfolio
          </span>
        </motion.div>

        {/* Profile Picture */}
        <motion.div
          variants={itemVariants}
          className="mb-8"
        >
          <motion.div
            whileHover={{ scale: 1.05, rotate: 2 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="relative w-40 h-40 md:w-52 md:h-52 mx-auto"
          >
            {/* Outer Glow Ring */}
            <div className="absolute -inset-2 bg-gradient-to-r from-primary-500 via-blue-400 to-primary-600 rounded-full blur-xl opacity-40 animate-pulse-slow" />
            {/* Spinning Border */}
            <div className="absolute -inset-1 bg-gradient-to-r from-primary-500 via-blue-400 to-primary-600 rounded-full animate-spin-slow opacity-70" style={{ animationDuration: '8s' }} />
            {/* Profile Image */}
            <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-white/20 bg-dark-300">
              <Image
                src="/profile.png"
                alt="Suvadip Mondal"
                width={208}
                height={208}
                className="object-cover rounded-full w-full h-full"
                priority
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          variants={itemVariants}
          className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-glow tracking-tight"
        >
          Hi, I&apos;m{' '}
          <span className="gradient-text drop-shadow-lg">Suvadip Mondal</span>
        </motion.h1>

        {/* Animated Subtitle */}
        <motion.div
          variants={itemVariants}
          className="mb-8"
        >
          <div className="text-xl md:text-2xl text-gray-300 h-10 flex items-center justify-center">
            <span className="mr-2">I&apos;m a</span>
            <Typewriter
              texts={[
                'Developer',
                'Data Science Student',
                'Problem Solver',
                'Tech Enthusiast',
                'Creative Coder',
              ]}
              speed={80}
              deleteSpeed={40}
              pauseDuration={2500}
            />
          </div>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Passionate about building innovative web applications, exploring AI/ML, 
            and creating impactful software solutions.
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="#projects">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary flex items-center gap-2 group"
            >
              View Projects
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </motion.button>
          </Link>
          <Link href="#contact">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-outline"
            >
              Contact Me
            </motion.button>
          </Link>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          variants={floatingVariants}
          animate="animate"
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <Link href="#about" className="text-gray-400 hover:text-primary-400 transition-colors">
            <FaArrowDown className="animate-bounce" />
          </Link>
        </motion.div>
      </motion.div>

      {/* Decorative Elements */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute top-20 right-20 w-20 h-20 border border-primary-500/30 rounded-full hidden lg:block"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        className="absolute bottom-40 left-20 w-12 h-12 bg-primary-500/20 rounded-lg rotate-45 hidden lg:block"
      />
    </section>
  )
}
