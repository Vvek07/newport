import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Skills = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const [animatedValues, setAnimatedValues] = useState({});

  const skillCategories = [
    {
      title: 'Programming Languages',
      skills: [
        { name: 'Java', level: 85, color: 'from-orange-500 to-red-500' },
        { name: 'JavaScript (ES6+)', level: 90, color: 'from-yellow-400 to-orange-500' },
        { name: 'HTML5', level: 95, color: 'from-orange-500 to-red-600' },
        { name: 'CSS3', level: 90, color: 'from-blue-500 to-indigo-600' },
        { name: 'SQL', level: 80, color: 'from-green-500 to-teal-500' },
      ]
    },
    {
      title: 'Frameworks & Libraries',
      skills: [
        { name: 'React.js', level: 88, color: 'from-cyan-400 to-blue-500' },
        { name: 'Node.js', level: 82, color: 'from-green-500 to-emerald-600' },
        { name: 'Express.js', level: 85, color: 'from-gray-600 to-gray-800' },
        { name: 'Next.js', level: 75, color: 'from-gray-800 to-black' },
        { name: 'TailwindCSS', level: 92, color: 'from-teal-400 to-cyan-500' },
      ]
    },
    {
      title: 'Databases & Tools',
      skills: [
        { name: 'MongoDB', level: 80, color: 'from-green-600 to-emerald-700' },
        { name: 'MySQL', level: 78, color: 'from-blue-600 to-indigo-700' },
        { name: 'Git & GitHub', level: 85, color: 'from-gray-700 to-gray-900' },
        { name: 'Postman', level: 90, color: 'from-orange-500 to-red-500' },
        { name: 'Vercel', level: 88, color: 'from-black to-gray-800' },
        { name: 'Figma', level: 75, color: 'from-purple-500 to-pink-500' },
      ]
    },
    {
      title: 'Concepts & Methodologies',
      skills: [
        { name: 'REST API Development', level: 85, color: 'from-blue-500 to-purple-600' },
        { name: 'Responsive Design', level: 92, color: 'from-pink-500 to-rose-500' },
        { name: 'Agile Methodology', level: 80, color: 'from-indigo-500 to-purple-600' },
        { name: 'Performance Optimization', level: 78, color: 'from-yellow-500 to-orange-500' },
      ]
    }
  ];

  useEffect(() => {
    if (inView) {
      // Animate skill levels when in view
      const newAnimatedValues = {};
      skillCategories.forEach(category => {
        category.skills.forEach(skill => {
          const skillKey = `${category.title}-${skill.name}`;
          setTimeout(() => {
            setAnimatedValues(prev => ({
              ...prev,
              [skillKey]: skill.level
            }));
          }, Math.random() * 1000); // Random delay for staggered animation
        });
      });
    }
  }, [inView]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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

  return (
    <section id="skills" className="section-padding bg-white dark:bg-charcoal">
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
              Skills & Expertise
            </h2>
            <div className="w-20 h-1 bg-gold mx-auto mb-6"></div>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              A comprehensive toolkit for building modern web applications and solving complex problems
            </p>
          </motion.div>

          {/* Skills Grid */}
          <div className="grid lg:grid-cols-2 gap-12">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                variants={itemVariants}
                className="bg-gray-50 dark:bg-charcoal-light rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <h3 className="text-xl md:text-2xl font-serif font-bold text-charcoal dark:text-white mb-8 text-center">
                  {category.title}
                </h3>
                
                <div className="space-y-6">
                  {category.skills.map((skill, skillIndex) => {
                    const skillKey = `${category.title}-${skill.name}`;
                    const animatedLevel = animatedValues[skillKey] || 0;
                    
                    return (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, x: -20 }}
                        animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                        transition={{ 
                          duration: 0.5, 
                          delay: categoryIndex * 0.1 + skillIndex * 0.05 
                        }}
                        className="group"
                      >
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-medium text-charcoal dark:text-white group-hover:text-gold transition-colors duration-200">
                            {skill.name}
                          </span>
                          <span className="text-sm text-gray-500 dark:text-gray-400 font-mono">
                            {Math.round(animatedLevel)}%
                          </span>
                        </div>
                        
                        <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${animatedLevel}%` }}
                            transition={{ 
                              duration: 1.5, 
                              delay: categoryIndex * 0.1 + skillIndex * 0.05,
                              ease: "easeOut"
                            }}
                            className={`h-full bg-gradient-to-r ${skill.color} rounded-full relative`}
                          >
                            {/* Shimmer effect */}
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 animate-pulse"></div>
                          </motion.div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Additional Skills Tags */}
          <motion.div
            variants={itemVariants}
            className="mt-16 text-center"
          >
            <h3 className="text-xl font-semibold text-charcoal dark:text-white mb-6">
              Additional Technologies & Concepts
            </h3>
            
            <div className="flex flex-wrap justify-center gap-3">
              {[
                'OpenCV', 'Facial Recognition', 'API Integration', 'Database Design',
                'UI/UX Design', 'Version Control', 'Code Review', 'Testing',
                'Deployment', 'Performance Tuning', 'Security Best Practices',
                'Cross-browser Compatibility', 'Mobile-first Design'
              ].map((tech, index) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="px-4 py-2 bg-gold/10 text-gold border border-gold/20 rounded-full text-sm font-medium hover:bg-gold/20 hover:scale-105 transition-all duration-200 cursor-default"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
