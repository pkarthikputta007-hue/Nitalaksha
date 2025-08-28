'use client';

import { motion } from 'framer-motion';

const Footer = () => {
  const navigationItems = [
    { name: 'HOME', href: '#' },
    { name: 'ABOUT US', href: '#about-section' },
    { name: 'SERVICES', href: '#services-section' },
    { name: 'WHY US', href: '#why-choose-us-section' },
    { name: 'CONTACT', href: '#contact' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
        duration: 0.6
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0
    }
  };

  return (
    <footer id="footer" className="bg-gray-900 text-white relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          className="absolute top-10 left-10 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute bottom-10 right-10 w-40 h-40 bg-blue-500/10 rounded-full blur-2xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.4, 0.2, 0.4]
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />
      </div>

      <div className="relative z-10">
        {/* Main Footer Content */}
        <motion.div 
          className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-16 xl:px-24 2xl:px-32 py-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
                     viewport={{ once: true, amount: 0.1 }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            
            {/* Company Info */}
            <motion.div 
              className="lg:col-span-1"
              variants={itemVariants}
            >
              {/* Logo */}
              <div className="flex items-center space-x-3 mb-6 group">
                <motion.div 
                  className="w-12 h-12 text-amber-500 transition-all duration-300 group-hover:text-white group-hover:rotate-12"
                  whileHover={{ scale: 1.1, rotate: 12 }}
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
                    <path d="M12 2L2 7v10c0 5.55 3.84 9.74 9 11 5.16-1.26 9-5.45 9-11V7l-10-5z"/>
                    <path d="M8 11h8v2H8zm0 4h6v2H8z"/>
                  </svg>
                </motion.div>
                <div className="flex flex-col">
                  <span className="text-white text-2xl font-bold leading-tight tracking-tight">Nitalaaksha</span>
                  <span className="text-white/70 text-xs font-medium tracking-[0.15em] uppercase -mt-1">
                    ARCHITECTURE
                  </span>
                </div>
              </div>

              <p className="text-gray-400 leading-relaxed mb-6 max-w-md">
                Premier architecture and interior design consultancy firm that brings exceptional creativity and technical expertise to residential and commercial projects. We transform spaces into extraordinary experiences.
              </p>

              {/* Contact Info */}
              <div className="space-y-4">
                <motion.div 
                  className="flex items-center space-x-3 text-gray-300 hover:text-amber-500 transition-colors duration-300"
                  whileHover={{ x: 5 }}
                >
                  <div className="w-5 h-5 text-amber-500">
                    <svg fill="currentColor" viewBox="0 0 20 20" className="w-full h-full">
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
                    </svg>
                  </div>
                                     <span className="font-medium">+91 8374744785</span>
                </motion.div>

                <motion.div 
                  className="flex items-center space-x-3 text-gray-300 hover:text-amber-500 transition-colors duration-300"
                  whileHover={{ x: 5 }}
                >
                  <div className="w-5 h-5 text-amber-500">
                    <svg fill="currentColor" viewBox="0 0 20 20" className="w-full h-full">
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                    </svg>
                  </div>
                                     <span className="font-medium">nitalaakshaint@gmail.com</span>
                </motion.div>

                <motion.div 
                  className="flex items-center space-x-3 text-gray-300 hover:text-amber-500 transition-colors duration-300"
                  whileHover={{ x: 5 }}
                >
                  <div className="w-5 h-5 text-amber-500">
                    <svg fill="currentColor" viewBox="0 0 20 20" className="w-full h-full">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
                    </svg>
                  </div>
                                     <span className="font-medium">ksr enclave, ranjay&apos;s lakepoint, chandanagar, Hyderabad</span>
                </motion.div>
              </div>
            </motion.div>

            {/* Navigation Links */}
            <motion.div 
              className="lg:col-span-1"
              variants={itemVariants}
            >
              <h3 className="text-xl font-bold text-white mb-6 relative">
                Quick Links
                <div className="absolute -bottom-2 left-0 w-12 h-1 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full"></div>
              </h3>
              
              <ul className="space-y-4">
                {navigationItems.map((item, index) => (
                  <motion.li key={item.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    viewport={{ once: true }}
                  >
                    <a
                      href={item.href}
                      className="text-gray-400 hover:text-amber-500 transition-all duration-300 relative group py-2 block"
                    >
                      <span className="relative z-10">{item.name}</span>
                      <span className="absolute left-0 top-1/2 w-0 h-px bg-amber-500 -translate-y-1/2 
                        transition-all duration-300 group-hover:w-8"></span>
                      <motion.span
                        className="absolute left-0 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100"
                        whileHover={{ x: 10 }}
                        transition={{ duration: 0.3 }}
                      >
                        →
                      </motion.span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Contact Info */}
            <motion.div 
              className="lg:col-span-1"
              variants={itemVariants}
            >
              <h3 className="text-xl font-bold text-white mb-6 relative">
                Contact Us
                <div className="absolute -bottom-2 left-0 w-12 h-1 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full"></div>
              </h3>

              <div className="space-y-6">
                <div>
                  <h4 className="text-amber-500 font-semibold mb-2">Phone Number</h4>
                  <p className="text-gray-300">+91 8374744785</p>
                </div>

                <div>
                  <h4 className="text-amber-500 font-semibold mb-2">Email Address</h4>
                  <p className="text-gray-300">nitalaakshaint@gmail.com</p>
                </div>

                <div>
                  <h4 className="text-amber-500 font-semibold mb-2">Location</h4>
                  <p className="text-gray-300">ksr enclave, ranjay&apos;s lakepoint, chandanagar, Hyderabad</p>
                </div>

                {/* Attribution */}
                <div className="pt-4">
                  <h4 className="text-amber-500 font-semibold mb-2">Image Credits</h4>
                  <p className="text-gray-400 text-sm">Images by Freepik</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div 
          className="border-t border-gray-800"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-16 xl:px-24 2xl:px-32 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <motion.p 
                className="text-gray-400 text-sm"
                whileHover={{ color: "#f59e0b" }}
                transition={{ duration: 0.3 }}
              >
                © 2024 Nitalaaksha Architecture. All rights reserved.
              </motion.p>
              
              <div className="flex space-x-6 text-sm">
                <motion.a 
                  href="#" 
                  className="text-gray-400 hover:text-amber-500 transition-colors duration-300"
                  whileHover={{ y: -2 }}
                >
                  Privacy Policy
                </motion.a>
                <motion.a 
                  href="#" 
                  className="text-gray-400 hover:text-amber-500 transition-colors duration-300"
                  whileHover={{ y: -2 }}
                >
                  Terms of Service
                </motion.a>
                <motion.a 
                  href="#" 
                  className="text-gray-400 hover:text-amber-500 transition-colors duration-300"
                  whileHover={{ y: -2 }}
                >
                  Cookie Policy
                </motion.a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
