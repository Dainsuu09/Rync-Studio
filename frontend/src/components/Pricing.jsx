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
    <section id="pricing" className="py-20 bg-[#C1E8FF]/20 dark:bg-[#052659]/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#021024] dark:text-[#C1E8FF] mb-4">
            Pricing Plans
          </h2>
          <p className="text-lg text-[#052659] dark:text-[#7DA0CA] mb-6">
            Transparent pricing for your digital transformation.
          </p>

          {/* Currency Toggle */}
          <div className="inline-flex items-center gap-4 bg-white dark:bg-[#021024] p-2 rounded-lg shadow-md">
            <Button
              onClick={() => setCurrency('USD')}
              variant={currency === 'USD' ? 'default' : 'ghost'}
              className={currency === 'USD' ? 'bg-[#5483B3]' : ''}
            >
              USD ($)
            </Button>
            <Button
              onClick={() => setCurrency('PHP')}
              variant={currency === 'PHP' ? 'default' : 'ghost'}
              className={currency === 'PHP' ? 'bg-[#5483B3]' : ''}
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
              className={`relative overflow-hidden border-2 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 ${
                plan.featured
                  ? 'border-[#5483B3] shadow-xl scale-105'
                  : 'border-transparent shadow-lg bg-white dark:bg-[#021024]'
              }`}
            >
              {plan.featured && (
                <div className="absolute top-0 right-0 bg-[#5483B3] text-white px-4 py-1 text-sm font-semibold">
                  Popular
                </div>
              )}

              <CardHeader className="text-center pb-8">
                <CardTitle className="text-3xl text-[#021024] dark:text-[#C1E8FF] mb-2">
                  {plan.name}
                </CardTitle>
                <CardDescription className="text-[#052659] dark:text-[#7DA0CA]">
                  {plan.description}
                </CardDescription>
                <div className="mt-6">
                  <span className="text-4xl font-bold text-[#5483B3]">
                    {formatPrice(plan)}
                  </span>
                  {plan.priceUSD !== null && (
                    <span className="text-[#052659] dark:text-[#7DA0CA] ml-2">/ project</span>
                  )}
                </div>
              </CardHeader>

              <CardContent>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-[#5483B3] flex-shrink-0 mt-0.5" />
                      <span className="text-[#052659] dark:text-[#7DA0CA]">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  onClick={scrollToContact}
                  className={`w-full ${
                    plan.featured
                      ? 'bg-[#5483B3] hover:bg-[#7DA0CA]'
                      : 'bg-[#052659] hover:bg-[#5483B3]'
                  } text-white transition-colors`}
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