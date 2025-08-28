'use client';

export default function SocialLinks() {
  return (
    <div className="absolute bottom-8 left-6 lg:left-12 z-10">
      <div className="flex space-x-6">
        {[
          { name: 'Facebook', href: '#' },
          { name: 'Instagram', href: '#' },
          { name: 'Twitter', href: '#' },
          { name: 'Dribbble', href: '#' }
        ].map((social) => (
          <a
            key={social.name}
            href={social.href}
            className="text-white hover:text-orange-300 transition-colors duration-300 text-sm font-medium tracking-wide transform hover:scale-105"
          >
            {social.name}
          </a>
        ))}
      </div>
    </div>
  );
}