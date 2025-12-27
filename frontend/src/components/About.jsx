import React from 'react';
import { whyChooseUs } from '../mockData';
import { CheckCircle } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-[#C1E8FF]/20 dark:bg-[#052659]/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#021024] dark:text-[#C1E8FF] mb-4">
              About Rync Studio
            </h2>
            <p className="text-lg text-[#052659] dark:text-[#7DA0CA] leading-relaxed">
              Rync Studio is a modern digital studio focused on thoughtful design and reliable technology.
              We help brands stay in sync with innovation, clarity, and growth.
            </p>
          </div>

          {/* Who We Help */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-[#021024] dark:text-[#C1E8FF] mb-6">
              Who We Help
            </h3>
            <p className="text-[#052659] dark:text-[#7DA0CA] mb-6">
              We partner with startups, small businesses, and growing brands looking for modern,
              reliable, and well-designed digital solutions.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                'Startups launching products',
                'Businesses upgrading outdated systems',
                'Brands improving digital experience',
                'Teams needing long-term support'
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3 p-4 rounded-lg bg-white dark:bg-[#021024] shadow-sm">
                  <CheckCircle className="h-5 w-5 text-[#5483B3] flex-shrink-0 mt-0.5" />
                  <span className="text-[#052659] dark:text-[#7DA0CA]">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Why Choose Us */}
          <div>
            <h3 className="text-2xl font-bold text-[#021024] dark:text-[#C1E8FF] mb-6">
              Why Rync Studio
            </h3>
            <div className="bg-white dark:bg-[#021024] p-8 rounded-2xl shadow-lg">
              <p className="text-[#052659] dark:text-[#7DA0CA] mb-6">
                We build modern digital solutions that align with real business goals.
              </p>
              <ul className="space-y-3">
                {whyChooseUs.map((reason, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-[#5483B3] flex-shrink-0 mt-0.5" />
                    <span className="text-[#052659] dark:text-[#7DA0CA]">{reason}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;