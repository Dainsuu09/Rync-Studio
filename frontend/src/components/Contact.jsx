import React, { useState } from 'react';
import { Mail, Phone, Send, Loader2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { useToast } from '../hooks/use-toast';
import { companyEmail } from '../mockData';

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    budget: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Mock submission - will be replaced with real API call
    setTimeout(() => {
      console.log('Form submitted:', formData);
      toast({
        title: "Message Sent!",
        description: "We'll get back to you within 24 hours.",
      });
      setFormData({
        name: '',
        email: '',
        phone: '',
        projectType: '',
        budget: '',
        message: ''
      });
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 bg-white dark:bg-[#021024]">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#021024] dark:text-[#C1E8FF] mb-4">
              Start a Project
            </h2>
            <p className="text-lg text-[#052659] dark:text-[#7DA0CA]">
              Ready to build something modern and meaningful? Let's talk.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Info */}
            <div className="space-y-6">
              <Card className="border-none shadow-lg bg-[#C1E8FF]/20 dark:bg-[#052659]">
                <CardHeader>
                  <CardTitle className="text-[#021024] dark:text-[#C1E8FF]">
                    Get in Touch
                  </CardTitle>
                  <CardDescription className="text-[#052659] dark:text-[#7DA0CA]">
                    We're here to help bring your vision to life.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#5483B3]/10 dark:bg-[#5483B3]/20 flex items-center justify-center">
                      <Mail className="h-5 w-5 text-[#5483B3]" />
                    </div>
                    <div>
                      <p className="text-sm text-[#052659] dark:text-[#7DA0CA]">Email</p>
                      <a
                        href={`mailto:${companyEmail}`}
                        className="text-[#5483B3] hover:underline font-medium"
                      >
                        {companyEmail}
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="p-6 rounded-2xl bg-[#5483B3]/10 dark:bg-[#5483B3]/20">
                <h3 className="font-semibold text-[#021024] dark:text-[#C1E8FF] mb-3">
                  Why Choose Rync Studio?
                </h3>
                <ul className="space-y-2 text-sm text-[#052659] dark:text-[#7DA0CA]">
                  <li>• Client-first mindset</li>
                  <li>• Clear communication</li>
                  <li>• Modern design meets functionality</li>
                  <li>• Quality-focused execution</li>
                </ul>
              </div>
            </div>

            {/* Contact Form */}
            <Card className="lg:col-span-2 border-none shadow-xl bg-white dark:bg-[#052659]">
              <CardContent className="pt-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-[#021024] dark:text-[#C1E8FF]">
                        Name *
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="border-[#7DA0CA]/30 focus:border-[#5483B3]"
                        placeholder="Your name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-[#021024] dark:text-[#C1E8FF]">
                        Email *
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="border-[#7DA0CA]/30 focus:border-[#5483B3]"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-[#021024] dark:text-[#C1E8FF]">
                      Phone
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      className="border-[#7DA0CA]/30 focus:border-[#5483B3]"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="projectType" className="text-[#021024] dark:text-[#C1E8FF]">
                        Project Type *
                      </Label>
                      <Select
                        value={formData.projectType}
                        onValueChange={(value) => handleSelectChange('projectType', value)}
                        required
                      >
                        <SelectTrigger className="border-[#7DA0CA]/30 focus:border-[#5483B3]">
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="web-development">Web Development</SelectItem>
                          <SelectItem value="software-development">Software Development</SelectItem>
                          <SelectItem value="ui-ux-design">UI/UX Design</SelectItem>
                          <SelectItem value="digital-marketing">Digital Marketing</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="budget" className="text-[#021024] dark:text-[#C1E8FF]">
                        Budget Range
                      </Label>
                      <Select
                        value={formData.budget}
                        onValueChange={(value) => handleSelectChange('budget', value)}
                      >
                        <SelectTrigger className="border-[#7DA0CA]/30 focus:border-[#5483B3]">
                          <SelectValue placeholder="Select range" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="under-5k">Under $5,000</SelectItem>
                          <SelectItem value="5k-15k">$5,000 - $15,000</SelectItem>
                          <SelectItem value="15k-30k">$15,000 - $30,000</SelectItem>
                          <SelectItem value="30k-plus">$30,000+</SelectItem>
                          <SelectItem value="not-sure">Not Sure</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-[#021024] dark:text-[#C1E8FF]">
                      Project Details *
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="border-[#7DA0CA]/30 focus:border-[#5483B3] resize-none"
                      placeholder="Tell us about your project..."
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#5483B3] hover:bg-[#7DA0CA] text-white py-6 text-lg transition-colors"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-5 w-5" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;