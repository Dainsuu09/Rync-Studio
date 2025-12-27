import React from 'react';
import { Star } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { testimonials } from '../mockData';

const Testimonials = () => {
  return (
    <section className="py-20 bg-white dark:bg-[#021024]">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#021024] dark:text-[#C1E8FF] mb-4">
            Client Testimonials
          </h2>
          <p className="text-lg text-[#052659] dark:text-[#7DA0CA]">
            Hear what our clients say about working with us.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial) => (
            <Card
              key={testimonial.id}
              className="border-none shadow-lg hover:shadow-2xl transition-all duration-300 bg-white dark:bg-[#052659]"
            >
              <CardContent className="pt-6">
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, index) => (
                    <Star key={index} className="h-5 w-5 fill-[#5483B3] text-[#5483B3]" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-[#052659] dark:text-[#7DA0CA] mb-6 italic">
                  "{testimonial.content}"
                </p>

                {/* Client Info */}
                <div className="border-t border-[#7DA0CA]/20 pt-4">
                  <p className="font-semibold text-[#021024] dark:text-[#C1E8FF]">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-[#5483B3] dark:text-[#7DA0CA]">
                    {testimonial.role}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;