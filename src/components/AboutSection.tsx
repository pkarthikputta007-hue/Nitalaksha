'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

const AboutSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [counters, setCounters] = useState({
    interiorDesign: 0,
    architecture: 0,
    design3D: 0
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById('about-section');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible) {
      const animateCounter = (target: number, key: keyof typeof counters) => {
        let current = 0;
        const increment = target / 100;
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          setCounters(prev => ({ ...prev, [key]: Math.floor(current) }));
        }, 20);
      };

      animateCounter(90, 'interiorDesign');
      animateCounter(80, 'architecture');
      animateCounter(95, 'design3D');
    }
  }, [isVisible]);

  return (
    <section id="about-section" className="py-20 lg:py-32 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl 
          transition-all duration-1000 ${isVisible ? 'animate-float opacity-100' : 'opacity-0'}`}></div>
        <div className={`absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl 
          transition-all duration-1000 ${isVisible ? 'animate-float-delayed opacity-100' : 'opacity-0'}`}></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-16 xl:px-24 2xl:px-32 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          
          {/* Left Side - Image with Statistics */}
          <div className="relative">
            <div className="relative">
              
              {/* Main Image */}
              <div className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl group hover:shadow-3xl transition-all duration-700 
                transform hover:scale-[1.02]">
                
                <Image
                  src="/Images/Welcome.webp"
                  alt="Welcome to Artima"
                  fill
                  className="object-cover transition-all duration-700 group-hover:scale-105"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                
                <div className="absolute bottom-8 left-8 text-white z-10">
                  <div className="w-16 h-16 bg-amber-500/90 backdrop-blur-lg rounded-full flex items-center justify-center 
                    mb-4 border-2 border-amber-500/50 group-hover:bg-amber-500 group-hover:scale-110 
                    transition-all duration-500">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2L3 7v10c0 5.55 3.84 9.74 9 11 5.16-1.26 9-5.45 9-11V7l-10-5z"/>
                      <path d="M9 12l2 2 4-4"/>
                    </svg>
                  </div>
                  <p className="text-white text-lg font-semibold tracking-wide">Nitalaaksha Architecture</p>
                </div>

                {/* Floating Geometric Elements */}
                <div className="absolute inset-0 pointer-events-none">
                  <div className={`absolute top-12 right-12 w-20 h-20 bg-amber-500/20 rounded-full 
                    transition-all duration-1000 ${isVisible ? 'animate-float opacity-100' : 'opacity-0'}`}></div>
                  <div className={`absolute bottom-20 right-12 w-16 h-16 bg-blue-500/20 rounded-full 
                    transition-all duration-1000 ${isVisible ? 'animate-float-delayed opacity-100' : 'opacity-0'}`}></div>
                  <div className={`absolute top-40 right-10 w-10 h-10 bg-green-500/20 rounded-full 
                    transition-all duration-1000 ${isVisible ? 'animate-bounce-slow opacity-100' : 'opacity-0'}`}></div>
                </div>
              </div>
            </div>


          </div>

          {/* Right Side - Content */}
          <div className="lg:pl-10">
            <div className={`space-y-8 transition-all duration-1000 ${
              isVisible ? 'translate-x-0 opacity-100' : 'translate-x-12 opacity-0'
            }`}>
              
              {/* Section Header */}
              <div className="space-y-6">
                <div className="relative">
                  <span className="text-amber-600 text-lg font-semibold tracking-wide">Welcome To Nitalaaksha</span>
                  <div className="absolute -bottom-2 left-0 w-12 h-1 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full"></div>
                </div>
                
                <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 leading-[1.1]">
                  Architectural Excellence with<br />
                  <span className="text-gray-700">Innovative Vision</span>
                </h2>
              </div>
              
              <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
                At Nitalaaksha Architecture, we believe every space tells a story. Our team of passionate architects and designers transforms ordinary environments into extraordinary experiences through thoughtful design, sustainable practices, and meticulous attention to detail.
              </p>

              {/* Progress Bars */}
              <div className="space-y-8">
                {[
                  { label: 'Residential Projects', value: counters.interiorDesign, max: 90 },
                  { label: 'Commercial Spaces', value: counters.architecture, max: 80 },
                  { label: 'Design Innovation', value: counters.design3D, max: 95 }
                ].map((item, index) => (
                  <div 
                    key={item.label} 
                    className={`transition-all duration-1000 ${
                      isVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
                    }`}
                    style={{ transitionDelay: `${(index + 3) * 200}ms` }}
                  >
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-gray-700 font-semibold">{item.label}</span>
                      <span className="text-amber-600 font-bold text-lg">{item.value}%</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-amber-500 to-amber-600 rounded-full 
                          transition-all duration-2000 ease-out relative overflow-hidden"
                        style={{ width: `${item.value}%` }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent 
                          animate-shimmer"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>


            </div>
          </div>
        </div>
      </div>

    </section>
  );
};

export default AboutSection;