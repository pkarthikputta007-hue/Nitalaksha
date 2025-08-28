'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

const ServicesSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    const element = document.getElementById('services-section');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      image: '/Images/Home-interior-design.webp',
      title: 'Home Interior Design',
      description: 'Transform your living spaces with our expert interior design services. We create harmonious environments that reflect your personality while maximizing functionality and aesthetic appeal.'
    },
    {
      image: '/Images/Home-exterior-design.webp',
      title: 'Home Exterior Design',
      description: 'Enhance your home\'s curb appeal with stunning exterior design solutions. From architectural facades to landscape integration, we create impressive outdoor experiences.'
    },
    {
      image: '/Images/2D-3D-Design-Layout.webp',
      title: '2D/3D Design Layout',
      description: 'Visualize your project with detailed 2D plans and immersive 3D renderings. Our advanced modeling helps you experience your space before construction begins.'
    },
    {
      image: '/Images/Modern-Home-Interior.webp',
      title: 'Modern Home Interior',
      description: 'Embrace contemporary living with sleek, minimalist interiors. We specialize in modern design principles that emphasize clean lines and innovative spatial solutions.'
    },
    {
      image: '/Images/Custom-Design-Plan.webp',
      title: 'Custom Design Plan',
      description: 'Every project is unique. Our custom design plans are tailored specifically to your requirements, lifestyle, and budget, ensuring a perfectly personalized result.'
    }
  ];

  return (
    <section id="services-section" className="py-20 lg:py-32 bg-gradient-to-br from-gray-50 via-white to-gray-100 relative overflow-hidden">
      
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute top-[10%] right-[10%] w-48 h-48 bg-amber-500/5 rounded-full blur-3xl 
          transition-all duration-2000 ${isVisible ? 'animate-float opacity-100' : 'opacity-0'}`}></div>
        <div className={`absolute bottom-[20%] left-[5%] w-36 h-36 bg-blue-500/5 rounded-full blur-3xl 
          transition-all duration-2000 ${isVisible ? 'animate-float-delayed opacity-100' : 'opacity-0'}`}></div>
        <div className={`absolute top-[40%] left-1/2 w-24 h-24 bg-green-500/5 rounded-full blur-3xl 
          transition-all duration-2000 ${isVisible ? 'animate-bounce-slow opacity-100' : 'opacity-0'}`}></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-16 xl:px-24 2xl:px-32 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className={`space-y-6 transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
          }`}>
            <div className="relative inline-block">
              <span className="text-amber-600 text-lg font-semibold tracking-[0.15em] uppercase">What We Do</span>
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full"></div>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight max-w-4xl mx-auto">
              Comprehensive Design Solutions
            </h2>
            <p className="mt-6 text-lg text-gray-600 max-w-3xl mx-auto">
              From conceptual design to final execution, we offer a complete range of architectural and interior design services to bring your vision to life with precision and creativity.
            </p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 lg:gap-10 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group relative bg-white/80 backdrop-blur-lg rounded-3xl p-8 lg:p-10 
                border border-amber-500/10 transition-all duration-700 hover:border-amber-500/30 
                hover:-translate-y-4 hover:scale-[1.02] hover:shadow-2xl hover:shadow-amber-500/10 
                cursor-pointer overflow-hidden transform
                ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}
              style={{ transitionDelay: `${index * 150}ms` }}

            >
              
              {/* Card Background Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-amber-500/10 
                opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-3xl"></div>
              
              {/* Floating Particles */}
              <div className="absolute inset-0 pointer-events-none">
                <div className={`absolute top-[20%] right-[15%] w-1 h-1 bg-amber-500 rounded-full 
                  transition-all duration-1000 opacity-0 group-hover:opacity-60 group-hover:animate-float`}></div>
                <div className={`absolute bottom-[25%] left-[20%] w-1 h-1 bg-blue-500 rounded-full 
                  transition-all duration-1000 opacity-0 group-hover:opacity-60 group-hover:animate-float-delayed`}></div>
                <div className={`absolute top-[60%] right-[25%] w-1 h-1 bg-green-500 rounded-full 
                  transition-all duration-1000 opacity-0 group-hover:opacity-60 group-hover:animate-bounce-slow`}></div>
              </div>

              {/* Image Container */}
              <div className="relative mb-6">
                <div className="relative w-full h-56 rounded-2xl overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-all duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent 
                    group-hover:from-amber-500/20 transition-all duration-700"></div>
                </div>
              </div>

              {/* Content */}
              <div className="relative z-10 space-y-4 text-center">
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 transition-colors duration-300 
                  group-hover:text-amber-600">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Hover Effect Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 via-transparent to-transparent 
                opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-3xl pointer-events-none"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;