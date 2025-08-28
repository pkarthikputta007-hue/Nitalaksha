'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

const WhyChooseUsSection = () => {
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

    const element = document.getElementById('why-choose-us-section');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: (
        <svg className="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      title: 'Innovative Design',
      description: 'We create cutting-edge architectural solutions that blend functionality with aesthetic excellence, ensuring your space stands out with modern sophistication.'
    },
    {
      icon: (
        <svg className="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      title: 'Expert Team',
      description: 'Our certified architects and interior designers bring years of experience and professional expertise to every project, ensuring exceptional quality and attention to detail.'
    },
    {
      icon: (
        <svg className="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'Value-Driven Solutions',
      description: 'We deliver premium design solutions at competitive prices, providing exceptional value without compromising on quality or innovation in our architectural services.'
    }
  ];

  return (
    <section id="why-choose-us-section" className="py-20 lg:py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-16 xl:px-24 2xl:px-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left Side - Features */}
          <div 
            className="space-y-8"
            style={{
              transform: isVisible ? 'translateX(0)' : 'translateX(-40px)',
              opacity: isVisible ? 1 : 0,
              transition: 'all 1s ease-out'
            }}
          >
            <div className="mb-8">
              <span className="text-amber-600 text-lg font-semibold tracking-[0.15em] uppercase mb-4 block">Why Choose Us</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight">
                Why Choose Nitalaaksha
              </h2>
            </div>

            {/* Features List */}
            <div className="space-y-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className={`flex items-start gap-4 transition-all duration-300 hover:translate-x-2 ${isVisible ? 'visible' : 'hidden'}`}
                  style={{
                    transform: isVisible ? 'translateX(0)' : 'translateX(-20px)',
                    opacity: isVisible ? 1 : 0,
                    transition: 'all 0.7s ease-out',
                    transitionDelay: `${index * 200}ms`
                  }}
                >
                  {/* Icon */}
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-amber-100 border border-amber-200 rounded-xl flex items-center justify-center text-amber-600 transition-all duration-300 hover:bg-amber-500 hover:text-white hover:scale-110">
                      <div className="w-8 h-8">
                        {feature.icon}
                      </div>
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2 transition-colors duration-300 hover:text-amber-600">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Images Grid */}
          <div 
            className="flex justify-center items-center"
            style={{
              transform: isVisible ? 'translateX(0)' : 'translateX(40px)',
              opacity: isVisible ? 1 : 0,
              transition: 'all 1s ease-out',
              transitionDelay: '300ms'
            }}
          >
            <div className="w-full max-w-lg">
              {/* Featured Image */}
              <div className="relative overflow-hidden rounded-3xl shadow-2xl transition-transform duration-700 hover:scale-105">
                <div className="relative w-full h-96 lg:h-[500px]">
                  <Image
                    src="/Images/Why-Choose-Us.webp"
                    alt="Why Choose Us"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  
                  {/* Floating Elements */}
                  <div className="absolute top-4 right-4 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg transition-transform duration-300 hover:rotate-12">
                    <svg className="w-6 h-6 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Background Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div 
            className="absolute top-20 right-20 w-32 h-32 bg-amber-100 rounded-full opacity-20"
            style={{
              transform: isVisible ? 'scale(1) rotate(180deg)' : 'scale(0) rotate(0deg)',
              transition: 'all 2s ease-out'
            }}
          ></div>
          <div 
            className="absolute bottom-20 left-20 w-24 h-24 bg-blue-100 rounded-full opacity-25"
            style={{
              transform: isVisible ? 'scale(1) rotate(-90deg)' : 'scale(0) rotate(0deg)',
              transition: 'all 2s ease-out',
              transitionDelay: '500ms'
            }}
          ></div>
          <div 
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-amber-50 to-blue-50 rounded-full opacity-5"
            style={{
              transform: isVisible ? 'scale(1)' : 'scale(0)',
              transition: 'all 3s ease-out',
              transitionDelay: '1000ms'
            }}
          ></div>
        </div>
      </div>

      <style jsx>{`
        .why-choose-us-section {
          padding: 80px 0;
          background: white;
          position: relative;
          overflow: hidden;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 16px;
        }

        .grid-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 64px;
          align-items: center;
        }

        .section-header {
          margin-bottom: 32px;
        }

        .section-subtitle {
          color: #d97706;
          font-weight: 500;
          font-size: 18px;
          margin-bottom: 16px;
          display: block;
        }

        .section-title {
          font-size: 48px;
          font-weight: bold;
          color: #111827;
          margin-bottom: 24px;
          line-height: 1.2;
        }

        .features-list {
          display: flex;
          flex-direction: column;
          gap: 32px;
        }

        .feature-item {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          transition: all 0.3s ease;
        }

        .feature-item:hover {
          transform: translateX(8px);
        }

        .feature-icon-container {
          flex-shrink: 0;
        }

        .feature-icon {
          width: 64px;
          height: 64px;
          background: #fef3c7;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #d97706;
          transition: all 0.3s ease;
        }

        .feature-item:hover .feature-icon {
          background: #d97706;
          color: white;
          transform: scale(1.1) rotate(6deg);
        }

        .icon {
          width: 32px;
          height: 32px;
        }

        .feature-content {
          flex: 1;
        }

        .feature-title {
          font-size: 20px;
          font-weight: bold;
          color: #111827;
          margin-bottom: 8px;
          transition: color 0.3s ease;
        }

        .feature-item:hover .feature-title {
          color: #d97706;
        }

        .feature-description {
          color: #6b7280;
          line-height: 1.6;
        }

        .images-grid {
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
        }

        .grid-item.featured-image {
          width: 100%;
          max-width: 500px;
        }

        .image-card {
          position: relative;
          overflow: hidden;
          border-radius: 16px;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
          height: 400px;
          transition: transform 0.7s ease;
        }

        .image-card.featured {
          height: 500px;
          border-radius: 24px;
        }

        .image-card:hover {
          transform: scale(1.05);
        }

        .floating-element {
          position: absolute;
          top: 16px;
          right: 16px;
          background: white;
          border-radius: 50%;
          padding: 12px;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
          transition: transform 0.3s ease;
        }

        .image-card:hover .floating-element {
          transform: rotate(12deg);
        }

        .amber-color {
          color: #d97706;
        }



        .decorative-elements {
          position: absolute;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
        }

        .decoration {
          position: absolute;
          border-radius: 50%;
        }

        .decoration-1 {
          top: 80px;
          right: 80px;
          width: 128px;
          height: 128px;
          background: #fef3c7;
          opacity: 0.1;
        }

        .decoration-2 {
          bottom: 80px;
          left: 80px;
          width: 96px;
          height: 96px;
          background: #dbeafe;
          opacity: 0.15;
        }

        .decoration-3 {
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 384px;
          height: 384px;
          background: linear-gradient(to right, #fffbeb, #eff6ff);
          opacity: 0.05;
        }

        @media (max-width: 1024px) {
          .grid-layout {
            grid-template-columns: 1fr;
            gap: 48px;
          }

          .section-title {
            font-size: 40px;
          }

          .images-container {
            order: -1;
          }
        }

        @media (max-width: 768px) {
          .why-choose-us-section {
            padding: 60px 0;
          }

          .section-title {
            font-size: 32px;
          }

          .image-card {
            height: 300px;
          }

          .image-card.featured {
            height: 350px;
          }
        }
      `}</style>
    </section>
  );
};

export default WhyChooseUsSection;