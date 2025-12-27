import React, { useState, useEffect } from 'react';
import { Check } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { pricingPlans } from '../mockData';

const Pricing = () => {
  const [currency, setCurrency] = useState('USD');
  const [userLocation, setUserLocation] = useState(null);

  useEffect(() => {
    // Detect user location (mock implementation - in real app use geolocation API)
    // For demo, we'll check browser timezone
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (timezone.includes('Asia/Manila')) {
      setCurrency('PHP');
      setUserLocation('Philippines');
    } else {
      setCurrency('USD');
      setUserLocation('International');
    }
  }, []);

  const formatPrice = (plan) => {
    if (plan.priceUSD === null) return 'Let\'s talk';
    const price = currency === 'USD' ? plan.priceUSD : plan.pricePHP;
    const symbol = currency === 'USD' ? '$' : '₱';
    return `${symbol}${price.toLocaleString()}`;
  };

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="pricing" className="py-20 bg-gradient-to-b from-[#C1E8FF]/20 to-white dark:from-[#052659]/30 dark:to-[#021024]">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-[#021024] dark:text-[#C1E8FF] mb-4 transition-colors">
            Pricing Plans
          </h2>
          <p className="text-lg text-[#052659] dark:text-[#7DA0CA] mb-6 transition-colors">
            Transparent pricing for your digital transformation.
          </p>

          {/* Currency Toggle */}
          <div className="inline-flex items-center gap-4 bg-white/80 dark:bg-[#052659]/60 backdrop-blur-sm p-2 rounded-xl shadow-lg border border-[#5483B3]/20">
            <Button
              onClick={() => setCurrency('USD')}
              variant={currency === 'USD' ? 'default' : 'ghost'}
              className={`transition-all duration-300 ${currency === 'USD' ? 'bg-[#5483B3] hover:bg-[#7DA0CA] shadow-md' : 'hover:bg-[#5483B3]/10'}`}
            >
              USD ($)
            </Button>
            <Button
              onClick={() => setCurrency('PHP')}
              variant={currency === 'PHP' ? 'default' : 'ghost'}
              className={`transition-all duration-300 ${currency === 'PHP' ? 'bg-[#5483B3] hover:bg-[#7DA0CA] shadow-md' : 'hover:bg-[#5483B3]/10'}`}
            >
              PHP (₱)
            </Button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingPlans.map((plan) => (
            <Card
              key={plan.id}
              className={`relative overflow-hidden border-2 transition-all duration-500 hover:shadow-2xl hover:-translate-y-3 ${
                plan.featured
                  ? 'border-[#5483B3] shadow-2xl scale-105 bg-gradient-to-br from-white to-[#C1E8FF]/30 dark:from-[#052659]/80 dark:to-[#021024]'
                  : 'border-[#7DA0CA]/30 shadow-lg bg-white dark:bg-[#052659]/50'
              } backdrop-blur-sm`}
            >
              {plan.featured && (
                <div className="absolute top-0 right-0 bg-gradient-to-r from-[#5483B3] to-[#7DA0CA] text-white px-4 py-1 text-sm font-semibold shadow-lg">
                  Popular
                </div>
              )}

              <CardHeader className="text-center pb-8">
                <CardTitle className="text-3xl text-[#021024] dark:text-[#C1E8FF] mb-2 transition-colors">
                  {plan.name}
                </CardTitle>
                <CardDescription className="text-[#052659] dark:text-[#7DA0CA] transition-colors">
                  {plan.description}
                </CardDescription>
                <div className="mt-6">
                  <span className="text-4xl font-bold text-[#5483B3] dark:text-[#7DA0CA] transition-colors">
                    {formatPrice(plan)}
                  </span>
                  {plan.priceUSD !== null && (
                    <span className="text-[#052659] dark:text-[#7DA0CA] ml-2 transition-colors">/ project</span>
                  )}
                </div>
              </CardHeader>

              <CardContent>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-[#5483B3] dark:text-[#7DA0CA] flex-shrink-0 mt-0.5 transition-colors" />
                      <span className="text-[#052659] dark:text-[#7DA0CA] transition-colors">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  onClick={scrollToContact}
                  className={`w-full transition-all duration-300 shadow-lg hover:shadow-xl ${
                    plan.featured
                      ? 'bg-[#5483B3] hover:bg-[#7DA0CA]'
                      : 'bg-[#052659] hover:bg-[#5483B3]'
                  } text-white`}
                >
                  {plan.priceUSD === null ? 'Contact Us' : 'Get Started'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;