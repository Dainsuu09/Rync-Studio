import React, { useState } from 'react';
import { Mail, Loader2 } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { useToast } from '../hooks/use-toast';

const Newsletter = () => {
  const { toast } = useToast();
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Mock submission - will be replaced with real API call
    setTimeout(() => {
      console.log('Newsletter subscription:', email);
      toast({
        title: "Subscribed!",
        description: "Thank you for subscribing to our newsletter.",
      });
      setEmail('');
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <section className="py-20 bg-[#021024] dark:bg-[#052659]">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#5483B3]/20 mb-6">
            <Mail className="h-8 w-8 text-[#C1E8FF]" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#C1E8FF] mb-4">
            Stay Updated
          </h2>
          <p className="text-[#7DA0CA] mb-8">
            Subscribe to our newsletter for insights, updates, and digital trends.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="flex-1 bg-white dark:bg-[#021024] border-[#7DA0CA]/30"
            />
            <Button
              type="submit"
              disabled={isSubmitting}
              className="bg-[#5483B3] hover:bg-[#7DA0CA] text-white transition-colors"
            >
              {isSubmitting ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                'Subscribe'
              )}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;