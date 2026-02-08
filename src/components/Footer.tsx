'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { FaGithub, FaLinkedin, FaEnvelope, FaHeart } from 'react-icons/fa'

const socialLinks = [
  { icon: FaGithub, href: 'https://github.com/suvo1119', label: 'GitHub' },
  { icon: FaLinkedin, href: 'https://www.linkedin.com/in/suvadip-mondal-1119-suvo/', label: 'LinkedIn' },
  { icon: FaEnvelope, href: 'mailto:suvadipmondal614@gmail.com', label: 'Email' },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gradient-to-t from-dark-400 to-dark-300 border-t border-white/5">
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Link href="#home" className="text-2xl font-bold">
              <span className="gradient-text">Suvadip</span>
              <span className="text-white">.dev</span>
            </Link>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex items-center gap-4"
          >
            {socialLinks.map((social) => (
              <Link
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-400 
                         hover:text-primary-400 hover:border-primary-400 transition-all duration-300"
                aria-label={social.label}
              >
                <social.icon size={18} />
              </Link>
            ))}
          </motion.div>

          {/* Copyright */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-sm flex items-center gap-1"
          >
            © {currentYear} Suvadip Mondal. Made with 
            <FaHeart className="text-red-500 animate-pulse" /> 
            using Next.js
          </motion.p>
        </div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-8 pt-8 border-t border-white/5"
        >
          <ul className="flex flex-wrap justify-center gap-6 text-sm text-gray-500">
            {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((link) => (
              <li key={link}>
                <Link
                  href={`#${link.toLowerCase()}`}
                  className="hover:text-primary-400 transition-colors duration-300"
                >
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </footer>
  )
}
