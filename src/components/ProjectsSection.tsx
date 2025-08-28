'use client';

import { useState, useEffect } from 'react';

const ProjectsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    const element = document.getElementById('projects-section');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const projects = [
    {
      id: 1,
      title: 'D-Orex Home Interior',
      category: 'interior',
      description: 'Artima is one of the most popular for those who want to explore the',
      image: 'project1'
    },
    {
      id: 2,
      title: 'Luxe Living Home Decor',
      category: 'decor',
      description: 'Artima is one of the most popular for those who want to explore the',
      image: 'project2'
    },
    {
      id: 3,
      title: 'Home Corner Interior',
      category: 'interior',
      description: 'Artima is one of the most popular for those who want to explore the',
      image: 'project3'
    },
    {
      id: 4,
      title: 'Orion Home Studio Interior',
      category: 'studio',
      description: 'Artima is one of the most popular for those who want to explore the',
      image: 'project4'
    }
  ];

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'interior', label: 'Interior' },
    { id: 'decor', label: 'Decor' },
    { id: 'studio', label: 'Studio' }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <section id="projects-section" className="section bg-gray-light">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <span className="text-amber-600 font-medium text-lg mb-4 block">Latest Projects</span>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Our Projects & Designs
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto mb-8">
              Sed ut lorem vulputate, imperdiet quam & fermentum mi. Etiam urna
              tellus, feugiat ut accumsan vel, consectetur ut nulla tellus. Proin libero
              vulputate lorem Proin libero.
            </p>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className={`flex flex-wrap justify-center gap-4 mb-12 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} style={{ transitionDelay: '200ms' }}>
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover-scale ${
                activeFilter === filter.id
                  ? 'bg-amber-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover-bg-amber-50 hover-text-amber-600'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid-2 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className={`group bg-white rounded-2xl overflow-hidden shadow-lg hover-shadow-2xl transition-all duration-500 transform hover-translate-y-up ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
              style={{ transitionDelay: `${(index + 2) * 150}ms` }}
            >
              {/* Project Image */}
              <div className="relative overflow-hidden" style={{ height: '256px' }}>
                {/* Image Placeholder */}
                <div className="w-full h-full bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center group-hover-scale transition-transform duration-700">
                  <div className="text-center">
                    <div 
                      className="bg-amber-600 rounded-full mx-auto mb-3 flex items-center justify-center"
                      style={{ width: '64px', height: '64px' }}
                    >
                      <svg className="text-white" width="32" height="32" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <p className="text-amber-800 font-medium text-sm">{project.title}</p>
                  </div>
                </div>
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover-bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                  <div className="transform scale-0 group-hover-scale-100 transition-transform duration-300">
                    <button className="bg-white text-amber-600 p-3 rounded-full shadow-lg hover-bg-amber-600 hover-text-white transition-colors duration-300">
                      <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover-text-amber-600 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {project.description}
                </p>
                
                {/* Project Meta */}
                <div className="flex items-center justify-between">
                  <span className="text-sm text-amber-600 font-medium capitalize">
                    {project.category}
                  </span>
                  <a 
                    href="#" 
                    className="inline-flex items-center text-gray-700 hover-text-amber-600 font-medium group-hover-translate-x transition-all duration-300"
                  >
                    View Details
                    <svg className="ml-2 transform group-hover-translate-x-small transition-transform duration-300" width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className={`text-center mt-12 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} style={{ transitionDelay: '800ms' }}>
          <button className="bg-amber-600 hover-bg-amber-700 text-white px-8 py-4 rounded-lg font-medium transition-all duration-300 transform hover-scale hover-shadow-lg">
            View All Projects
          </button>
        </div>

        {/* Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div 
            className={`absolute bg-amber-100 rounded-full transform transition-all duration-2000 ${isVisible ? 'scale-100 rotate-45' : 'scale-0 rotate-0'}`}
            style={{ 
              top: '128px', 
              left: '80px', 
              width: '80px', 
              height: '80px', 
              opacity: '0.2' 
            }}
          ></div>
          <div 
            className={`absolute bg-amber-200 rounded-full transform transition-all duration-2000 ${isVisible ? 'scale-100 -rotate-45' : 'scale-0 rotate-0'}`} 
            style={{ 
              bottom: '128px', 
              right: '80px', 
              width: '64px', 
              height: '64px', 
              opacity: '0.3',
              transitionDelay: '600ms' 
            }}
          ></div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .grid-2 {
            grid-template-columns: 1fr;
          }
          .text-4xl {
            font-size: 2rem;
          }
        }
      `}</style>
    </section>
  );
};

export default ProjectsSection;