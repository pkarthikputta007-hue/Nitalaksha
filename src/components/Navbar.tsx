'use client';

import { useState, useEffect } from 'react';

interface NavbarProps {
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
}

export default function Navbar({ isMenuOpen, setIsMenuOpen }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigationItems = [
    { name: 'HOME', href: '#', hasDropdown: false },
    { name: 'ABOUT US', href: '#about-section', hasDropdown: false },
    { name: 'SERVICES', href: '#services-section', hasDropdown: false },
    { name: 'WHY US', href: '#why-choose-us-section', hasDropdown: false },
    { name: 'CONTACT', href: '#footer', hasDropdown: false }
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled 
        ? 'py-3 bg-black/95 backdrop-blur-xl shadow-2xl' 
        : 'py-5 bg-black/10 backdrop-blur-md'
    }`}>
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-16 xl:px-24 2xl:px-32">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center space-x-3 cursor-pointer group transition-all duration-300 hover:-translate-y-1">
            <div className="w-10 h-10 text-amber-500 transition-all duration-300 group-hover:text-white group-hover:rotate-12">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
                <path d="M12 2L2 7v10c0 5.55 3.84 9.74 9 11 5.16-1.26 9-5.45 9-11V7l-10-5z"/>
                <path d="M8 11h8v2H8zm0 4h6v2H8z"/>
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-white text-xl font-bold leading-tight tracking-tight">Nitalaaksha</span>
              <span className="text-white/70 text-[10px] font-medium tracking-[0.15em] uppercase -mt-1">
                ARCHITECTURE
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-10">
            {navigationItems.map((item) => (
              <div key={item.name} className="relative group">
                <a 
                  href={item.href} 
                  className="flex items-center space-x-1 text-white/90 text-sm font-medium tracking-wide 
                    uppercase transition-all duration-300 hover:text-amber-500 hover:-translate-y-0.5 
                    py-2 relative overflow-hidden group"
                >
                  <span className="relative z-10">{item.name}</span>
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-500 to-amber-600 
                    transition-all duration-300 group-hover:w-full"></span>
                </a>
              </div>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden w-11 h-11 bg-white/10 backdrop-blur-sm border border-white/20 
              rounded-lg flex items-center justify-center transition-all duration-300 
              hover:bg-amber-500/20 hover:border-amber-500 hover:scale-105"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <div className="flex flex-col space-y-1">
              <span className={`w-5 h-0.5 bg-white transition-all duration-300 ${
                isMenuOpen ? 'rotate-45 translate-y-1.5' : ''
              }`}></span>
              <span className={`w-5 h-0.5 bg-white transition-all duration-300 ${
                isMenuOpen ? 'opacity-0 scale-0' : ''
              }`}></span>
              <span className={`w-5 h-0.5 bg-white transition-all duration-300 ${
                isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''
              }`}></span>
            </div>
          </button>

          {/* Mobile Menu Dropdown */}
          <div className={`absolute top-full left-0 right-0 bg-black/98 backdrop-blur-xl 
            border-t border-amber-500/20 transition-all duration-500 ${
            isMenuOpen 
              ? 'opacity-100 visible translate-y-0' 
              : 'opacity-0 invisible -translate-y-4'
          }`}>
            <div className="px-6 sm:px-8 py-8 space-y-6">
              {navigationItems.map((item, index) => (
                <div
                  key={item.name}
                  className={`border-b border-white/10 pb-6 last:border-b-0 last:pb-0 
                    transition-all duration-500 ${
                    isMenuOpen ? 'animate-slide-right' : 'opacity-0 translate-x-8'
                  }`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <a 
                    href={item.href} 
                    className="block text-white/90 text-lg font-medium tracking-wide uppercase 
                      transition-all duration-300 hover:text-amber-500 hover:translate-x-4 
                      relative overflow-hidden group py-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <span className="relative z-10">{item.name}</span>
                    <span className="absolute left-0 top-1/2 w-0 h-px bg-amber-500 -translate-y-1/2 
                      transition-all duration-300 group-hover:w-10"></span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}