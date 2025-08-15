import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ExternalLink, Github, Server, Database, Eye, Code } from 'lucide-react';

const Projects = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const [hoveredProject, setHoveredProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: 'Smart Utility Billing System',
      description: 'A comprehensive web application that automates electricity and water billing for residential complexes, integrating real-time meter readings and reducing manual errors by 90%.',
      longDescription: 'Built for residential complexes to streamline utility management. Features include automated meter reading integration, bill generation, payment tracking, and comprehensive reporting dashboard for administrators.',
      technologies: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'Chart.js'],
      features: [
        'Real-time meter reading integration',
        'Automated bill generation',
        'Payment gateway integration',
        'Admin dashboard with analytics',
        'Tenant portal for bill viewing'
      ],
      impact: 'Reduced manual errors by 90% and processing time by 75%',
      github: 'https://github.com/Vvek07', // Replace with actual GitHub link
      demo: '#',   // Replace with actual demo link
      image: '/src/components/p1.webp',
      category: 'Full-Stack Web Application'
    },
    {
      id: 2,
      title: 'PhotoMatch Application',
      description: 'An advanced facial recognition-based image search tool that matches uploaded photos against a dataset for faster verification and identification processes.',
      longDescription: 'Developed using computer vision technologies to provide accurate facial recognition capabilities. The system processes images in real-time and provides confidence scores for matches.',
      technologies: ['JavaScript', 'OpenCV', 'Node.js', 'Python', 'Machine Learning'],
      features: [
        'Real-time facial recognition',
        'Confidence score matching',
        'Batch image processing',
        'Secure data handling',
        'API for integration'
      ],
      impact: 'Improved verification speed by 80% with 95% accuracy rate',
      github: 'https://github.com/Vvek07',
      demo: '#',
      image: '/api/placeholder/400/250',
      category: 'AI & Computer Vision'
    },
    {
      id: 3,
      title: 'Community Aid Hub System',
      description: 'A MERN-stack platform connecting volunteers with local NGOs for resource requests, event coordination, and donation tracking to strengthen community support networks.',
      longDescription: 'Created to bridge the gap between volunteers and NGOs. The platform includes volunteer management, event scheduling, resource tracking, and impact measurement tools.',
      technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.io'],
      features: [
        'Volunteer registration and matching',
        'Event creation and management',
        'Donation tracking system',
        'Real-time notifications',
        'Impact analytics dashboard'
      ],
      impact: 'Connected 500+ volunteers with 50+ NGOs in the first month',
      github: 'https://github.com/Vvek07',
      demo: '#',
      image: '/api/placeholder/400/250',
      category: 'Social Impact Platform'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        duration: 0.6,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section id="projects" className="section-padding bg-gray-50 dark:bg-charcoal-light">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={containerVariants}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-charcoal dark:text-white mb-4">
              Featured Projects
            </h2>
            <div className="w-20 h-1 bg-gold mx-auto mb-6"></div>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Real-world solutions that demonstrate my passion for solving complex problems through innovative technology
            </p>
          </motion.div>

          {/* Projects Grid */}
          <div className="grid lg:grid-cols-1 gap-12">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                variants={cardVariants}
                className="group relative"
                onHoverStart={() => setHoveredProject(project.id)}
                onHoverEnd={() => setHoveredProject(null)}
              >
                <div className="bg-white dark:bg-charcoal rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden">
                  <div className={`grid lg:grid-cols-2 gap-0 ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                    {/* Project Image */}
                    <div className={`relative h-64 lg:h-96 overflow-hidden ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                      {/* Placeholder for project image */}
                      <div className="w-full h-full bg-gradient-to-br from-gold-light to-gold flex items-center justify-center relative">
                        <div className="text-4xl font-bold text-white opacity-80">
                          {project.title.split(' ').map(word => word[0]).join('')}
                        </div>
                        
                        {/* Hover overlay */}
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: hoveredProject === project.id ? 1 : 0 }}
                          className="absolute inset-0 bg-charcoal/80 flex items-center justify-center space-x-4"
                        >
                          <motion.a
                            href={project.demo}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            className="p-3 bg-gold rounded-full text-white hover:bg-gold-dark transition-colors duration-200"
                          >
                            <Eye size={24} />
                          </motion.a>
                          <motion.a
                            href={project.github}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            className="p-3 bg-white rounded-full text-charcoal hover:bg-gray-100 transition-colors duration-200"
                          >
                            <Github size={24} />
                          </motion.a>
                        </motion.div>
                      </div>
                    </div>

                    {/* Project Content */}
                    <div className={`p-8 lg:p-12 flex flex-col justify-center ${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                      <div className="space-y-6">
                        <div>
                          <div className="flex items-center space-x-2 mb-2">
                            <span className="text-sm font-medium text-gold bg-gold/10 px-3 py-1 rounded-full">
                              {project.category}
                            </span>
                          </div>
                          <h3 className="text-2xl md:text-3xl font-serif font-bold text-charcoal dark:text-white mb-3">
                            {project.title}
                          </h3>
                          <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-4">
                            {project.description}
                          </p>
                          <p className="text-gray-500 dark:text-gray-400 leading-relaxed">
                            {project.longDescription}
                          </p>
                        </div>

                        {/* Key Features */}
                        <div>
                          <h4 className="font-semibold text-charcoal dark:text-white mb-3">Key Features:</h4>
                          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            {project.features.map((feature, idx) => (
                              <li key={idx} className="flex items-start space-x-2 text-sm text-gray-600 dark:text-gray-300">
                                <div className="w-1.5 h-1.5 bg-gold rounded-full mt-2 flex-shrink-0"></div>
                                <span>{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Impact */}
                        <div className="bg-gold/5 dark:bg-gold/10 rounded-lg p-4 border-l-4 border-gold">
                          <div className="flex items-start space-x-2">
                            <Server className="w-5 h-5 text-gold mt-0.5" />
                            <div>
                              <h4 className="font-semibold text-charcoal dark:text-white mb-1">Impact</h4>
                              <p className="text-sm text-gray-600 dark:text-gray-300">{project.impact}</p>
                            </div>
                          </div>
                        </div>

                        {/* Technologies */}
                        <div>
                          <h4 className="font-semibold text-charcoal dark:text-white mb-3">Technologies Used:</h4>
                          <div className="flex flex-wrap gap-2">
                            {project.technologies.map((tech, idx) => (
                              <span
                                key={idx}
                                className="px-3 py-1 bg-gray-100 dark:bg-charcoal-light text-gray-700 dark:text-gray-300 rounded-full text-sm font-medium"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex space-x-4 pt-4">
                          <motion.a
                            href={project.demo}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="btn-primary flex items-center space-x-2"
                          >
                            <ExternalLink size={18} />
                            <span>Live Demo</span>
                          </motion.a>
                          <motion.a
                            href={project.github}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="btn-secondary flex items-center space-x-2"
                          >
                            <Github size={18} />
                            <span>Source Code</span>
                          </motion.a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Call to Action */}
          <motion.div
            variants={itemVariants}
            className="text-center mt-16"
          >
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
              Want to see more projects or discuss a collaboration?
            </p>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary inline-flex items-center space-x-2"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <Code size={18} />
              <span>Let's Build Something Amazing</span>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
