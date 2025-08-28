'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

interface StepData {
  id: number;
  title: string;
  description: string;
  image: string;
}

const WorkingProcessSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.2, once: true });

  useEffect(() => {
    if (isInView) {
      setIsVisible(true);
    }
  }, [isInView]);

  useEffect(() => {
    if (isVisible) {
      const interval = setInterval(() => {
        setActiveStep((prev) => (prev + 1) % 4);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [isVisible]);

  const steps: StepData[] = [
    {
      id: 1,
      title: 'Site Visit & Analysis',
      description: 'Our expert team conducts comprehensive site analysis to understand your space, requirements, and architectural possibilities.',
      image: '/Images/visit-project.webp'
    },
    {
      id: 2,
      title: 'Design Planning',
      description: 'We create detailed architectural plans and interior design concepts tailored to your lifestyle and preferences.',
      image: '/Images/Planning-design.webp'
    },
    {
      id: 3,
      title: 'Detailed Sketching',
      description: 'Professional sketching and 3D visualization bring your dream space to life before construction begins.',
      image: '/Images/project-sketch.webp'
    },
    {
      id: 4,
      title: 'Project Execution',
      description: 'Skilled craftsmen and project managers ensure flawless execution of your architectural and interior design vision.',
      image: '/Images/start-working.webp'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  };

  const stepVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.8
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1
    }
  };

  const arrowVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { 
      opacity: 1, 
      x: 0
    }
  };

  return (
    <section 
      ref={sectionRef}
      className="py-20 lg:py-32 bg-gradient-to-br from-gray-50 via-white to-gray-100 relative overflow-hidden"
    >
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          className="absolute top-[15%] right-[10%] w-96 h-96 bg-amber-500/5 rounded-full blur-3xl"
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
          className="absolute bottom-[20%] left-[5%] w-80 h-80 bg-blue-500/5 rounded-full blur-3xl"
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

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-16 xl:px-24 2xl:px-32 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative inline-block mb-6">
            <span className="text-amber-600 text-lg font-semibold tracking-[0.15em] uppercase">
              Working Process
            </span>
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full"></div>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight max-w-4xl mx-auto">
            Our Professional Process
          </h2>
          <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
            From initial consultation to final execution, we follow a systematic approach to deliver exceptional architectural and interior design solutions.
          </p>
        </motion.div>

        {/* Process Steps */}
        <motion.div 
          className="relative"
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
        >
          {/* Desktop Layout */}
          <div className="hidden lg:flex items-center justify-center space-x-8 relative max-w-6xl mx-auto">
            {steps.map((step, index) => (
              <div key={step.id} className="flex flex-col items-center flex-1">
                {/* Step Circle */}
                <motion.div
                  className="relative"
                  variants={stepVariants}
                  whileHover={{ scale: 1.05 }}
                  onHoverStart={() => setActiveStep(index)}
                >
                  {/* Step Number */}
                  <div className="absolute -top-4 -left-4 z-20">
                    <motion.div
                      className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-all duration-500 ${
                        activeStep === index
                          ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/30'
                          : 'bg-white text-amber-600 border-2 border-amber-200'
                      }`}
                      animate={{
                        scale: activeStep === index ? 1.1 : 1,
                        boxShadow: activeStep === index 
                          ? "0 10px 25px rgba(245, 158, 11, 0.4)" 
                          : "0 4px 6px rgba(0, 0, 0, 0.1)"
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      {step.id}
                    </motion.div>
                  </div>

                  {/* Main Circle with Rotating Border */}
                  <div className="relative w-48 h-48">
                    {/* Rotating Dashed Border */}
                    <motion.div
                      className="absolute inset-0 rounded-full"
                      style={{
                        background: `conic-gradient(from 0deg, ${
                          activeStep === index ? '#f59e0b' : '#d1d5db'
                        } 0deg, transparent 90deg, ${
                          activeStep === index ? '#f59e0b' : '#d1d5db'
                        } 180deg, transparent 270deg)`
                      }}
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "linear"
                      }}
                    />
                    
                    {/* Inner Circle */}
                    <motion.div
                      className={`absolute inset-2 rounded-full overflow-hidden transition-all duration-500 ${
                        activeStep === index
                          ? 'shadow-2xl shadow-amber-500/30 border-4 border-amber-400'
                          : 'shadow-xl border-4 border-gray-200'
                      }`}
                      animate={{
                        scale: activeStep === index ? 1.05 : 1
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      <Image
                        src={step.image}
                        alt={step.title}
                        fill
                        className="object-cover"
                      />
                      <div className={`absolute inset-0 transition-all duration-500 ${
                        activeStep === index
                          ? 'bg-amber-500/20'
                          : 'bg-black/10'
                      }`} />
                    </motion.div>

                    {/* Glow Effect */}
                    {activeStep === index && (
                      <motion.div
                        className="absolute inset-0 rounded-full bg-amber-500/20 blur-xl"
                        animate={{
                          scale: [1, 1.2, 1],
                          opacity: [0.5, 0.8, 0.5]
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      />
                    )}
                  </div>

                  {/* Step Content */}
                  <div className="mt-6 text-center max-w-xs">
                    <h3 className={`text-xl md:text-2xl font-bold mb-3 transition-colors duration-300 ${
                      activeStep === index ? 'text-amber-600' : 'text-gray-800'
                    }`}>
                      {step.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>

                {/* Animated Arrow */}
                {index < steps.length - 1 && (
                  <motion.div
                    className="mx-8 flex items-center"
                    variants={arrowVariants}
                  >
                    <motion.div
                      className="flex items-center"
                      animate={{
                        x: [0, 10, 0],
                        opacity: [0.6, 1, 0.6]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    >
                      <div className="w-16 h-0.5 bg-gradient-to-r from-amber-400 to-amber-600"></div>
                      <div className="w-0 h-0 border-l-[8px] border-l-amber-500 border-y-[6px] border-y-transparent ml-1"></div>
                      
                      {/* Glow Effect */}
                      <motion.div
                        className="absolute w-20 h-4 bg-amber-500/30 blur-sm -translate-x-2"
                        animate={{
                          opacity: [0, 0.8, 0],
                          scaleX: [0.8, 1.2, 0.8]
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      />
                    </motion.div>
                  </motion.div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Layout */}
          <div className="lg:hidden space-y-12">
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                className="flex flex-col items-center"
                variants={stepVariants}
                whileTap={{ scale: 0.95 }}
                onTap={() => setActiveStep(index)}
              >
                {/* Step Number */}
                <motion.div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm mb-4 transition-all duration-500 ${
                    activeStep === index
                      ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/30'
                      : 'bg-white text-amber-600 border-2 border-amber-200'
                  }`}
                  animate={{
                    scale: activeStep === index ? 1.1 : 1
                  }}
                >
                  {step.id}
                </motion.div>

                {/* Main Circle */}
                <div className="relative w-40 h-40 mb-6">
                  {/* Rotating Border */}
                  <motion.div
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: `conic-gradient(from 0deg, ${
                        activeStep === index ? '#f59e0b' : '#d1d5db'
                      } 0deg, transparent 90deg, ${
                        activeStep === index ? '#f59e0b' : '#d1d5db'
                      } 180deg, transparent 270deg)`
                    }}
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                  />
                  
                  <motion.div
                    className={`absolute inset-2 rounded-full overflow-hidden transition-all duration-500 ${
                      activeStep === index
                        ? 'shadow-2xl shadow-amber-500/30 border-3 border-amber-400'
                        : 'shadow-xl border-3 border-gray-200'
                    }`}
                    animate={{
                      scale: activeStep === index ? 1.05 : 1
                    }}
                  >
                    <Image
                      src={step.image}
                      alt={step.title}
                      fill
                      className="object-cover"
                    />
                    <div className={`absolute inset-0 transition-all duration-500 ${
                      activeStep === index
                        ? 'bg-amber-500/20'
                        : 'bg-black/10'
                    }`} />
                  </motion.div>
                </div>

                {/* Content */}
                <div className="text-center max-w-sm">
                  <h3 className={`text-xl md:text-2xl font-bold mb-3 transition-colors duration-300 ${
                    activeStep === index ? 'text-amber-600' : 'text-gray-800'
                  }`}>
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Vertical Arrow */}
                {index < steps.length - 1 && (
                  <motion.div
                    className="my-8 flex flex-col items-center"
                    variants={arrowVariants}
                  >
                    <motion.div
                      animate={{
                        y: [0, 10, 0],
                        opacity: [0.6, 1, 0.6]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    >
                      <div className="w-0.5 h-12 bg-gradient-to-b from-amber-400 to-amber-600"></div>
                      <div className="w-0 h-0 border-t-[8px] border-t-amber-500 border-x-[6px] border-x-transparent"></div>
                    </motion.div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Progress Indicators */}
        <motion.div 
          className="flex justify-center mt-16 space-x-3"
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {steps.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => setActiveStep(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                activeStep === index
                  ? 'bg-amber-500 scale-125 shadow-lg shadow-amber-500/50'
                  : 'bg-gray-300 hover:bg-amber-300'
              }`}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WorkingProcessSection;