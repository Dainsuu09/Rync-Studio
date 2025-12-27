import React from 'react';
import { Target, Users, TrendingUp, CheckCircle } from 'lucide-react';
import { valueHighlights } from '../mockData';

const iconMap = {
  Target,
  Users,
  TrendingUp,
  CheckCircle
};

const ValueHighlights = () => {
  return (
    <section className="py-20 bg-[#C1E8FF]/20 dark:bg-[#052659]/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {valueHighlights.map((item) => {
            const Icon = iconMap[item.icon];
            return (
              <div
                key={item.id}
                className="group text-center p-8 rounded-2xl bg-white dark:bg-[#021024] shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#5483B3]/10 dark:bg-[#5483B3]/20 mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="h-8 w-8 text-[#5483B3]" />
                </div>
                <h3 className="text-xl font-bold text-[#021024] dark:text-[#C1E8FF] mb-3">
                  {item.title}
                </h3>
                <p className="text-[#052659] dark:text-[#7DA0CA]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ValueHighlights;