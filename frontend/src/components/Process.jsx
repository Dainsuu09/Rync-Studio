import React from 'react';
import { workProcess } from '../mockData';

const Process = () => {
  return (
    <section id="process" className="py-20 bg-white dark:bg-[#021024]">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#021024] dark:text-[#C1E8FF] mb-4">
            How We Work
          </h2>
          <p className="text-lg text-[#052659] dark:text-[#7DA0CA]">
            Our streamlined process ensures quality delivery from concept to launch.
          </p>
        </div>

        {/* Process Steps */}
        <div className="max-w-4xl mx-auto">
          {workProcess.map((step, index) => (
            <div key={step.step} className="relative">
              {/* Connection Line */}
              {index < workProcess.length - 1 && (
                <div className="absolute left-8 top-20 bottom-0 w-0.5 bg-[#5483B3]/30 dark:bg-[#7DA0CA]/30" />
              )}

              {/* Step Card */}
              <div className="flex items-start gap-6 mb-8 group">
                {/* Step Number */}
                <div className="relative z-10 flex-shrink-0 w-16 h-16 rounded-full bg-[#5483B3] dark:bg-[#5483B3] flex items-center justify-center text-white text-xl font-bold shadow-lg group-hover:scale-110 transition-transform">
                  {step.step}
                </div>

                {/* Step Content */}
                <div className="flex-1 pt-2">
                  <h3 className="text-2xl font-bold text-[#021024] dark:text-[#C1E8FF] mb-2 group-hover:text-[#5483B3] dark:group-hover:text-[#7DA0CA] transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-[#052659] dark:text-[#7DA0CA] text-lg">
                    {step.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;