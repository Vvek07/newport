import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { GraduationCap, Calendar, MapPin, Award, BookOpen } from 'lucide-react';

const Education = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const education = [
    {
      id: 1,
      degree: 'B.Tech in Computer Science Engineering',
      institution: 'KCE Society\'s College of Engineering and Management',
      location: 'Jalgaon, Maharashtra',
      duration: '2021 - 2025',
      status: '4th Year (Currently Pursuing)',
      description: 'Focusing on software development, data structures, algorithms, and modern web technologies. Actively involved in coding competitions and project development.',
      achievements: [
        'Consistent academic performance with focus on practical applications',
        'Active participation in technical events and hackathons',
        'Leading team projects in web development and software engineering',
        'Member of coding club and technical societies'
      ],
      icon: <GraduationCap className="w-8 h-8 text-gold" />,
      type: 'current'
    },
    {
      id: 2,
      degree: 'Diploma in Electrical Engineering',
      institution: 'Government Polytechnic',
      location: 'Nashik, Maharashtra',
      duration: '2018 - 2021',
      status: 'Completed',
      description: 'Strong foundation in electrical engineering principles, circuit analysis, and problem-solving methodologies. This background provides analytical thinking skills that complement software development.',
      achievements: [
        'Strong foundation in engineering mathematics and physics',
        'Developed analytical and problem-solving skills',
        'Understanding of system design and optimization',
        'Project work on electrical systems and automation'
      ],
      icon: <BookOpen className="w-8 h-8 text-gold" />,
      type: 'completed'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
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

  const timelineVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section id="education" className="section-padding bg-white dark:bg-charcoal">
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
              Education Journey
            </h2>
            <div className="w-20 h-1 bg-gold mx-auto mb-6"></div>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Building a strong foundation through continuous learning and academic excellence
            </p>
          </motion.div>

          {/* Timeline */}
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-8 md:left-1/2 md:transform md:-translate-x-px top-0 h-full w-0.5 bg-gradient-to-b from-gold to-gold-light"></div>

              {/* Education Items */}
              <div className="space-y-12">
                {education.map((item, index) => (
                  <motion.div
                    key={item.id}
                    variants={timelineVariants}
                    className={`relative flex flex-col md:flex-row items-start md:items-center ${
                      index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                  >
                    {/* Timeline Node */}
                    <div className="absolute left-4 md:left-1/2 md:transform md:-translate-x-1/2 w-8 h-8 bg-gold rounded-full flex items-center justify-center shadow-lg z-10">
                      <div className="w-4 h-4 bg-white dark:bg-charcoal rounded-full"></div>
                    </div>

                    {/* Content Card */}
                    <div className={`ml-20 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="bg-gray-50 dark:bg-charcoal-light rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
                      >
                        {/* Status Badge */}
                        <div className="flex items-center space-x-2 mb-4">
                          <span
                            className={`px-3 py-1 rounded-full text-sm font-medium ${
                              item.type === 'current'
                                ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                                : 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
                            }`}
                          >
                            {item.status}
                          </span>
                          {item.type === 'current' && (
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                          )}
                        </div>

                        {/* Header */}
                        <div className="flex items-start space-x-4 mb-6">
                          <div className="flex-shrink-0 p-3 bg-gold/10 rounded-lg">
                            {item.icon}
                          </div>
                          <div className="flex-grow">
                            <h3 className="text-xl md:text-2xl font-serif font-bold text-charcoal dark:text-white mb-2">
                              {item.degree}
                            </h3>
                            <div className="space-y-2">
                              <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-300">
                                <Award className="w-4 h-4" />
                                <span className="font-medium">{item.institution}</span>
                              </div>
                              <div className="flex items-center space-x-2 text-gray-500 dark:text-gray-400 text-sm">
                                <MapPin className="w-4 h-4" />
                                <span>{item.location}</span>
                              </div>
                              <div className="flex items-center space-x-2 text-gray-500 dark:text-gray-400 text-sm">
                                <Calendar className="w-4 h-4" />
                                <span>{item.duration}</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Description */}
                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                          {item.description}
                        </p>

                        {/* Achievements */}
                        <div>
                          <h4 className="font-semibold text-charcoal dark:text-white mb-3">
                            Key Highlights:
                          </h4>
                          <ul className="space-y-2">
                            {item.achievements.map((achievement, idx) => (
                              <li
                                key={idx}
                                className="flex items-start space-x-2 text-sm text-gray-600 dark:text-gray-300"
                              >
                                <div className="w-1.5 h-1.5 bg-gold rounded-full mt-2 flex-shrink-0"></div>
                                <span>{achievement}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Additional Information */}
          <motion.div
            variants={itemVariants}
            className="mt-16 text-center"
          >
            <div className="bg-gold/5 dark:bg-gold/10 rounded-2xl p-8 max-w-4xl mx-auto">
              <h3 className="text-xl md:text-2xl font-serif font-bold text-charcoal dark:text-white mb-4">
                Learning Philosophy
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
                My educational journey reflects a commitment to continuous learning and adaptation. 
                The transition from electrical engineering to computer science has provided me with 
                a unique analytical perspective and problem-solving approach that I apply to software 
                development challenges.
              </p>
              
              <div className="grid md:grid-cols-3 gap-8 mt-8">
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-gold mb-2">4+</div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">Years of Higher Education</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-gold mb-2">2</div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">Different Engineering Domains</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-gold mb-2">∞</div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">Commitment to Learning</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Certifications Placeholder */}
          <motion.div
            variants={itemVariants}
            className="mt-16 text-center"
          >
            <h3 className="text-xl font-semibold text-charcoal dark:text-white mb-6">
              Continuous Learning & Certifications
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-8">
              Always expanding knowledge through online courses, tutorials, and hands-on projects
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
              {[
                'React Development',
                'Node.js Fundamentals',
                'Database Design',
                'API Development',
                'Version Control',
                'Agile Methodology'
              ].map((cert, index) => (
                <motion.span
                  key={cert}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="px-4 py-2 bg-white dark:bg-charcoal border-2 border-gray-200 dark:border-gray-600 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:border-gold hover:text-gold transition-all duration-200"
                >
                  {cert}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
