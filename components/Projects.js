'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Github, ExternalLink, Code, Zap, Cloud } from 'lucide-react'

const projects = [
  {
    title: 'SmartConnect 6G',
    subtitle: 'Optimizing M2M Communication in Future IoT Networks',
    description:
      'Developed centralized tabular Q-learning framework to optimize LTE-A Random Access for mMTC/IoT networks. Achieved ~3% reduction in collision probability and access delay vs DRL baseline.',
    tech: ['Python', 'Q-Learning', 'Machine Learning', 'IoT'],
    highlights: [
      'Reduced computational complexity while maintaining competitive performance',
      'Achieved ~3% reduction in collision probability',
      'Optimized access delay vs deep RL models',
    ],
    icon: Zap,
    gradient: 'from-accent-primary to-accent-secondary',
    link: 'https://www.researchgate.net/publication/393475650_Literature_Review_SmartConnect_6G_-Optimizing_M2M_Communication_Using_Q-Learning?showFulltext=1&linkId=686c69b692697d42903daf82',
  },
  {
    title: 'StayEase',
    subtitle: 'Hotel Booking Platform',
    description:
      'Developed full-stack hotel booking application using MERN stack with JWT authentication. Built search and filter functionalities with complete room booking system.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Tailwind CSS'],
    highlights: [
      'Full-stack MERN application with authentication',
      'Search and filter functionalities',
      'Deployed on Vercel and Render',
    ],
    icon: Cloud,
    gradient: 'from-accent-secondary to-accent-tertiary',
    github: 'https://github.com/piyushprak/StayEase',
  },
  {
    title: 'Real-Time Weather Dashboard',
    subtitle: 'Weather Application',
    description:
      'Built weather dashboard using JavaScript Fetch API and OpenWeatherMap API. Implemented loading states and error handling for better user experience.',
    tech: ['JavaScript', 'HTML5', 'CSS3', 'OpenWeatherMap API'],
    highlights: [
      'Real-time weather data integration',
      'Loading states and error handling',
      'Responsive design',
    ],
    icon: Code,
    gradient: 'from-accent-tertiary to-accent-primary',
    github: 'https://github.com/piyushprak/Weather-app',
  },
]

export default function Projects() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="projects" className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-4xl sm:text-5xl font-bold mb-4"
          >
            Featured <span className="text-gradient">Projects</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            animate={inView ? { width: '100px' } : {}}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="h-1 bg-gradient-to-r from-accent-primary to-accent-secondary mx-auto rounded-full"
          />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="group"
            >
              <motion.div
                className="glass-effect p-6 rounded-lg h-full flex flex-col hover:glow-effect transition-all relative overflow-hidden"
                whileHover={{ scale: 1.03, y: -5 }}
              >
                {/* Gradient Background Effect */}
                <div
                  className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${project.gradient} opacity-10 blur-2xl rounded-full -z-0`}
                />

                {/* Icon */}
                <div className="mb-4 relative z-10">
                  <div className={`p-3 bg-gradient-to-br ${project.gradient} rounded-lg w-fit`}>
                    <project.icon className="w-6 h-6 text-white" />
                  </div>
                </div>


                {/* Content */}
                <div className="flex-1 relative z-10">
                  <h3 className="text-2xl font-bold text-white mb-1">{project.title}</h3>
                  <p className="text-accent-primary text-sm mb-3">{project.subtitle}</p>
                  <p className="text-gray-400 mb-4 text-sm leading-relaxed">{project.description}</p>

                  {/* Highlights */}
                  <ul className="space-y-2 mb-4">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx} className="text-gray-300 text-sm flex items-start gap-2">
                        <span className="text-accent-primary mt-1">▹</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-2 py-1 bg-dark-card rounded text-gray-400 border border-dark-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Links */}
                <div className="flex gap-4 mt-4 relative z-10">
                  {project.github && (
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-accent-primary transition-colors"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      title="View on GitHub"
                    >
                      <Github className="w-5 h-5" />
                    </motion.a>
                  )}
                  {project.link && (
                    <motion.a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-accent-primary transition-colors"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      title="View Project"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </motion.a>
                  )}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

