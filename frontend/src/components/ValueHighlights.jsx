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
    <section className="py-20 bg-gradient-to-b from-white to-[#C1E8FF]/30 dark:from-[#021024] dark:to-[#052659]/50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {valueHighlights.map((item) => {
            const Icon = iconMap[item.icon];
            return (
              <div
                key={item.id}
                className="group text-center p-8 rounded-2xl bg-white dark:bg-[#052659]/50 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-transparent hover:border-[#5483B3]/30"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-[#5483B3]/20 to-[#7DA0CA]/20 dark:from-[#5483B3]/30 dark:to-[#7DA0CA]/30 mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-md">
                  <Icon className="h-8 w-8 text-[#5483B3] dark:text-[#C1E8FF]" />
                </div>
                <h3 className="text-xl font-bold text-[#021024] dark:text-[#C1E8FF] mb-3 transition-colors">
                  {item.title}
                </h3>
                <p className="text-[#052659] dark:text-[#7DA0CA] transition-colors">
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