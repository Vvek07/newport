import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Linkedin, Github, Mail, ArrowUp } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: <Linkedin className="w-5 h-5" />,
      name: 'LinkedIn',
      url: '#', // Replace with actual LinkedIn URL
      color: 'hover:text-blue-600'
    },
    {
      icon: <Github className="w-5 h-5" />,
      name: 'GitHub',
      url: '#', // Replace with actual GitHub URL
      color: 'hover:text-gray-800 dark:hover:text-white'
    },
    {
      icon: <Mail className="w-5 h-5" />,
      name: 'Email',
      url: 'mailto:vivekpatil.dev@gmail.com', // Replace with actual email
      color: 'hover:text-gold'
    }
  ];

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-charcoal dark:bg-black text-white relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg
          className="w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 100 100"
        >
          <defs>
            <pattern
              id="footer-grid"
              width="10"
              height="10"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 10 0 L 0 0 0 10"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#footer-grid)" />
        </svg>
      </div>

      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="container-custom py-12">
          <div className="grid md:grid-cols-3 gap-8 items-center">
            {/* Brand/Logo */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center md:text-left"
            >
              <h3 className="text-2xl font-serif font-bold text-white mb-2">
                Vivek Patil
              </h3>
              <p className="text-gray-400 text-sm">
                Software Developer & Problem Solver
              </p>
              <div className="w-12 h-0.5 bg-gold mt-3 mx-auto md:mx-0"></div>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center"
            >
              <p className="text-gray-400 text-sm mb-4">Connect with me</p>
              <div className="flex justify-center space-x-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.2, y: -3 }}
                    transition={{ 
                      duration: 0.3, 
                      delay: index * 0.1,
                      type: "spring",
                      stiffness: 400
                    }}
                    className={`p-3 bg-charcoal-light hover:bg-gold rounded-lg text-gray-400 ${social.color} transition-all duration-300 shadow-lg hover:shadow-xl`}
                    title={social.name}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Quick Contact */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-center md:text-right"
            >
              <p className="text-gray-400 text-sm mb-2">Ready to collaborate?</p>
              <motion.a
                href="mailto:vivekpatil.dev@gmail.com" // Replace with actual email
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center space-x-2 text-gold hover:text-gold-light transition-colors duration-200 font-medium"
              >
                <Mail className="w-4 h-4" />
                <span>vivekpatil9944@gmail.com</span>
              </motion.a>
            </motion.div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700"></div>

        {/* Bottom Section */}
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="text-center md:text-left"
            >
              <p className="text-gray-400 text-sm flex items-center justify-center md:justify-start space-x-2">
                <span>&copy; {currentYear} Vivek Patil. Made with</span>
                <Heart className="w-4 h-4 text-red-500 animate-pulse" />
                <span>in India</span>
              </p>
            </motion.div>

            {/* Tech Stack Badge */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center"
            >
              <div className="flex items-center space-x-2 text-gray-400 text-sm">
                <span>Built with</span>
                <div className="flex items-center space-x-1">
                  <span className="px-2 py-1 bg-blue-600 text-white text-xs rounded">React</span>
                  <span className="px-2 py-1 bg-indigo-600 text-white text-xs rounded">Vite</span>
                  <span className="px-2 py-1 bg-cyan-600 text-white text-xs rounded">Tailwind</span>
                </div>
              </div>
            </motion.div>

            {/* Back to Top Button */}
            <motion.button
              onClick={scrollToTop}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.9 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="p-3 bg-gold hover:bg-gold-dark text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              title="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </motion.button>
          </div>
        </div>

        {/* Additional Footer Info */}
        <div className="border-t border-gray-700">
          <div className="container-custom py-4">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <p className="text-gray-500 text-xs">
                Designed & Developed by Vivek Patil • All rights reserved • 
                <a 
                  href="#" 
                  className="hover:text-gold transition-colors duration-200 ml-1"
                >
                  Privacy Policy
                </a>
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Floating Decorative Elements */}
      <motion.div
        className="absolute top-10 right-10 w-2 h-2 bg-gold rounded-full opacity-60"
        animate={{
          y: [0, -10, 0],
          opacity: [0.6, 1, 0.6],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          delay: 0,
        }}
      />
      <motion.div
        className="absolute bottom-10 left-10 w-1.5 h-1.5 bg-gold rounded-full opacity-40"
        animate={{
          y: [0, -8, 0],
          opacity: [0.4, 0.8, 0.4],
        }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          delay: 1,
        }}
      />
    </footer>
  );
};

export default Footer;
