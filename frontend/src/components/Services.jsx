import React from 'react';
import { Code2, Globe, Palette, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { services } from '../mockData';

const iconMap = {
  Code2,
  Globe,
  Palette,
  TrendingUp
};

const Services = () => {
  return (
    <section id="services" className="py-20 bg-[#C1E8FF]/20 dark:bg-[#052659]/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#021024] dark:text-[#C1E8FF] mb-4">
            Our Services
          </h2>
          <p className="text-lg text-[#052659] dark:text-[#7DA0CA]">
            Comprehensive digital solutions tailored to your business needs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <Card
                key={service.id}
                className="group border-none shadow-lg hover:shadow-2xl transition-all duration-300 bg-white dark:bg-[#021024]"
              >
                <CardHeader>
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-[#5483B3]/10 dark:bg-[#5483B3]/20 mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="h-7 w-7 text-[#5483B3]" />
                  </div>
                  <CardTitle className="text-2xl text-[#021024] dark:text-[#C1E8FF]">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-[#052659] dark:text-[#7DA0CA]">
                    {service.description}
                  </p>
                  <CardDescription className="text-[#5483B3] dark:text-[#7DA0CA] font-semibold">
                    Result: {service.result}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;