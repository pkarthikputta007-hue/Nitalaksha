'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/interior-home.jpg"
          alt="Modern Architecture"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/85 via-black/40 to-black/70"></div>
      </div>

      {/* Floating Social Links */}
      <div className="fixed bottom-12 left-12 z-20 hidden lg:block">
        <div className="flex flex-col space-y-5">
          {['FACEBOOK', 'INSTAGRAM'].map((social, index) => (
            <span
              key={social}
              className={`text-white/60 text-xs font-medium tracking-[0.2em] writing-mode-vertical cursor-pointer 
                transition-all duration-300 hover:text-amber-500 hover:translate-x-1 transform
                ${isVisible ? 'animate-slide-right' : 'opacity-0'}`}
              style={{ 
                animationDelay: `${index * 100}ms`,
                writingMode: 'vertical-rl',
                textOrientation: 'mixed'
              }}
            >
              {social}
            </span>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full px-6 sm:px-8 lg:px-16 xl:px-24 2xl:px-32">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-center items-center">
            
            {/* Centered Content */}
            <div className="text-center space-y-8 max-w-4xl">
              <div className={`space-y-6 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
                
                {/* Main Title */}
                <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight tracking-tight">
                  <span className="block transform transition-all duration-700 hover:translate-x-2">
                    CREATING SPACES
                  </span>
                  <span className="block transform transition-all duration-700 delay-150 hover:translate-x-2">
                    THROUGH INNOVATIVE
                  </span>
                  <span className="block text-amber-500 relative transform transition-all duration-700 delay-300 hover:translate-x-2">
                    DESIGN.
                    <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full"></div>
                  </span>
                </h1>
                
                {/* Description */}
                <div className={`${isVisible ? 'animate-slide-up' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: '0.5s' }}>
                  <p className="text-lg md:text-xl text-white/90 leading-relaxed max-w-2xl mx-auto">
                    Welcome to Nitalaaksha, crafting timeless interiors that tell your story. 
                    Discover a world where design meets emotion.
                  </p>
                </div>
                
                {/* CTA Button */}
                <div className={`${isVisible ? 'animate-scale-in' : 'opacity-0 scale-95'}`} style={{ animationDelay: '0.8s' }}>
                  <a href="#about-section" className="group relative inline-block px-8 py-4 border-2 border-white/80 text-white font-semibold 
                    tracking-[0.1em] text-sm uppercase transition-all duration-500 hover:border-amber-500 
                    hover:text-amber-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-amber-500/20 
                    overflow-hidden bg-transparent">
                    <span className="relative z-10">ABOUT US</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent 
                      -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl 
          ${isVisible ? 'animate-float' : 'opacity-0'}`}></div>
        <div className={`absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl 
          ${isVisible ? 'animate-float-delayed' : 'opacity-0'}`}></div>
      </div>
    </section>
  );
}