import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Award, Coffee, Code, Heart } from 'lucide-react';

const About = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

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

  const highlights = [
    {
      icon: <Code className="w-6 h-6 text-gold" />,
      title: 'Clean Code',
      description: 'Writing maintainable, efficient, and scalable code'
    },
    {
      icon: <Award className="w-6 h-6 text-gold" />,
      title: 'Problem Solving',
      description: 'Transforming complex challenges into elegant solutions'
    },
    {
      icon: <Heart className="w-6 h-6 text-gold" />,
      title: 'User-Focused',
      description: 'Building applications that users love to interact with'
    },
    {
      icon: <Coffee className="w-6 h-6 text-gold" />,
      title: 'Continuous Learning',
      description: 'Always exploring new technologies and best practices'
    }
  ];

  return (
    <section id="about" className="section-padding bg-gray-50 dark:bg-charcoal-light">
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
              About Me
            </h2>
            <div className="w-20 h-1 bg-gold mx-auto mb-6"></div>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Passionate about creating innovative solutions and transforming ideas into reality
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Profile Image */}
            <motion.div variants={itemVariants} className="relative">
              <div className="relative mx-auto lg:mx-0 w-80 h-80 rounded-2xl overflow-hidden shadow-2xl">
                {/* Placeholder for profile image - replace with actual photo */}
                <div className="w-full h-full bg-gradient-to-br from-gold-light to-gold flex items-center justify-center">
                  <div className="text-6xl font-serif font-bold text-white opacity-80">
                    VP
                  </div>
                </div>
                {/* Decorative elements */}
                <div className="absolute -top-4 -left-4 w-20 h-20 bg-gold/20 rounded-full blur-xl"></div>
                <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-gold/30 rounded-full blur-lg"></div>
              </div>
              
              {/* Background decoration */}
              <div className="absolute -z-10 top-8 left-8 w-80 h-80 border-2 border-gold/20 rounded-2xl"></div>
            </motion.div>

            {/* Content */}
            <motion.div variants={itemVariants} className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-2xl md:text-3xl font-serif font-bold text-charcoal dark:text-white">
                  Crafting Digital Excellence
                </h3>
                
                <div className="text-gray-600 dark:text-gray-300 space-y-4 text-lg leading-relaxed">
                  <p>
                    Driven and detail-oriented software developer with a strong foundation in 
                    <span className="text-gold font-semibold"> Java</span> and the 
                    <span className="text-gold font-semibold"> MERN stack</span>, passionate 
                    about building scalable, user-focused solutions.
                  </p>
                  
                  <p>
                    Adept at transforming complex challenges into clean, efficient, and 
                    impactful code. I blend an analytical mindset from my electrical 
                    engineering background with modern software development practices to 
                    craft solutions that solve real-world problems.
                  </p>
                  
                  <p>
                    Currently pursuing my B.Tech in Computer Science Engineering, I'm 
                    constantly learning and adapting to new technologies while maintaining 
                    a focus on code quality and user experience.
                  </p>
                </div>
              </div>

              {/* Key Highlights */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                {highlights.map((highlight, index) => (
                  <motion.div
                    key={index}
                    variants={{
                      hidden: { opacity: 0, x: -20 },
                      visible: {
                        opacity: 1,
                        x: 0,
                        transition: {
                          duration: 0.5,
                          delay: 0.2 * index,
                        },
                      },
                    }}
                    className="flex items-start space-x-3 p-4 bg-white dark:bg-charcoal rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300"
                  >
                    <div className="flex-shrink-0 p-2 bg-gold/10 rounded-lg">
                      {highlight.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold text-charcoal dark:text-white mb-1">
                        {highlight.title}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        {highlight.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Stats */}
              <motion.div
                variants={itemVariants}
                className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200 dark:border-gray-700"
              >
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-gold mb-1">50+</div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">Projects Built</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-gold mb-1">2+</div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">Years Learning</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-gold mb-1">10+</div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">Technologies</div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
