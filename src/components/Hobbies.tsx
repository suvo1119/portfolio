'use client'

import { motion } from 'framer-motion'
import { 
  FaBook, 
  FaFilm, 
  FaGamepad, 
  FaUsers 
} from 'react-icons/fa'

const hobbies = [
  {
    icon: FaBook,
    title: 'Reading Stories',
    description: 'Exploring different worlds through books and stories',
    color: '#F59E0B',
  },
  {
    icon: FaFilm,
    title: 'Watching Movies',
    description: 'Enjoying cinema from various genres and cultures',
    color: '#EC4899',
  },
  {
    icon: FaGamepad,
    title: 'Online Games',
    description: 'Having fun with multiplayer gaming experiences',
    color: '#10B981',
  },
  {
    icon: FaUsers,
    title: 'Talking with Friends',
    description: 'Connecting and sharing ideas with close friends',
    color: '#6366F1',
  },
]

export default function Hobbies() {
  return (
    <section id="hobbies" className="py-20 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-primary-600/10 rounded-full blur-[100px]" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">
            My <span className="gradient-text">Hobbies</span>
          </h2>
          <p className="section-subtitle">
            Beyond coding, here are the things that bring joy to my life
          </p>
        </motion.div>

        {/* Hobbies Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {hobbies.map((hobby, index) => (
            <motion.div
              key={hobby.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="glass-card p-6 text-center group cursor-pointer"
            >
              {/* Icon Container */}
              <motion.div
                whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.1 }}
                transition={{ duration: 0.5 }}
                className="w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center"
                style={{ backgroundColor: `${hobby.color}20` }}
              >
                <hobby.icon 
                  className="text-3xl transition-transform duration-300" 
                  style={{ color: hobby.color }}
                />
              </motion.div>

              {/* Title */}
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-primary-400 transition-colors">
                {hobby.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 text-sm">
                {hobby.description}
              </p>

              {/* Decorative Line */}
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 + 0.3, duration: 0.5 }}
                className="w-12 h-1 mx-auto mt-4 rounded-full"
                style={{ backgroundColor: hobby.color }}
              />
            </motion.div>
          ))}
        </div>

        {/* Fun Fact */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-12 text-center"
        >
          <div className="glass-card inline-block px-8 py-4">
            <p className="text-gray-400">
              💡 Fun fact: I believe that balancing hobbies with work leads to better creativity and productivity!
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
