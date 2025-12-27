import React from 'react';
import { Linkedin, Facebook, Instagram, Twitter, Mail } from 'lucide-react';
import { socialLinks, companyEmail } from '../mockData';

const iconMap = {
  Linkedin,
  Facebook,
  Instagram,
  Twitter
};

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#021024] dark:bg-[#052659] text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-[#C1E8FF] mb-4">Rync Studio</h3>
            <p className="text-[#7DA0CA] text-sm">
              Modern digital solutions for growing brands.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold text-[#C1E8FF] mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: 'Services', href: '#services' },
                { label: 'Projects', href: '#projects' },
                { label: 'Process', href: '#process' },
                { label: 'Pricing', href: '#pricing' },
                { label: 'About', href: '#about' }
              ].map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-[#7DA0CA] hover:text-[#C1E8FF] transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-[#C1E8FF] mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-[#7DA0CA]">
              <li>Software Development</li>
              <li>Web Development</li>
              <li>UI/UX Design</li>
              <li>Digital Marketing</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-[#C1E8FF] mb-4">Contact</h4>
            <div className="space-y-3">
              <a
                href={`mailto:${companyEmail}`}
                className="flex items-center gap-2 text-sm text-[#7DA0CA] hover:text-[#C1E8FF] transition-colors"
              >
                <Mail className="h-4 w-4" />
                {companyEmail}
              </a>

              {/* Social Links */}
              <div className="flex gap-3 pt-2">
                {socialLinks.map((social) => {
                  const Icon = iconMap[social.icon];
                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-full bg-[#5483B3]/20 hover:bg-[#5483B3]/40 flex items-center justify-center transition-colors"
                      aria-label={social.name}
                    >
                      <Icon className="h-4 w-4 text-[#C1E8FF]" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#5483B3]/30 pt-8 text-center">
          <p className="text-sm text-[#7DA0CA]">
            © {currentYear} Rync Studio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;