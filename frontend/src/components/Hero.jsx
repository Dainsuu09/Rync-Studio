import React, { useState, useEffect } from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { Button } from './ui/button';
import { heroImages } from '../mockData';

const Hero = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentImageIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={image}
              alt="Hero background"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-[#021024]/90 via-[#052659]/85 to-[#021024]/90" />
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-32 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Main Headline */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
            Designing and building modern{' '}
            <span className="text-[#C1E8FF]">digital solutions</span>{' '}
            that move brands forward
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-[#7DA0CA] max-w-3xl mx-auto leading-relaxed">
            Rync Studio helps businesses stay in sync with modern technology through UI/UX design,
            web development, software solutions, and digital marketing.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
            <Button
              onClick={() => scrollToSection('#contact')}
              size="lg"
              className="bg-[#5483B3] hover:bg-[#7DA0CA] text-white px-8 py-6 text-lg group transition-all"
            >
              Start a Project
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              onClick={() => scrollToSection('#projects')}
              size="lg"
              variant="outline"
              className="border-2 border-[#7DA0CA] text-white hover:bg-[#7DA0CA]/20 px-8 py-6 text-lg group transition-all"
            >
              <Play className="mr-2 h-5 w-5" />
              View Our Work
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="animate-bounce">
          <div className="w-6 h-10 border-2 border-[#7DA0CA] rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-[#7DA0CA] rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;