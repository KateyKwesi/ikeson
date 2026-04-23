'use client';

import { useState } from 'react';
import { Droplet, Smartphone, Wrench, Car } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const serviceDetails = [
  {
    id: 'cleaning',
    icon: Droplet,
    title: 'Cleaning Services',
    color: 'from-blue-500 to-blue-600',
    highlights: [
      'Home & Office Cleaning',
      'Post-Construction Clean-Up',
      'Deep Cleaning',
      'Move-In / Move-Out Cleaning',
    ],
    description: 'Professional cleaning services for all your needs.',
  },
  {
    id: 'mobile-money',
    icon: Smartphone,
    title: 'Mobile Money Services',
    color: 'from-green-500 to-green-600',
    highlights: ['MTN Momo', 'Vodafone Cash', 'Fast & Reliable Transactions', 'Available Anytime & Anywhere'],
    description: 'Convenient mobile money transfer services.',
  },
  {
    id: 'steel',
    icon: Wrench,
    title: 'Steel Bending Works',
    color: 'from-gray-500 to-gray-600',
    highlights: ['Steel Railings & Gates', 'Fabrication & Welding', 'Steel Bending & Repairs', 'Custom Designs'],
    description: 'Professional steel work and metal fabrication.',
  },
  {
    id: 'cars',
    icon: Car,
    title: 'Car Dealership',
    color: 'from-amber-500 to-amber-600',
    highlights: ['Buy & Sell All Brands', 'New & Pre-Owned Vehicles', 'Quick & Easy Transactions', 'Expert Consultation'],
    description: 'Quality vehicles at competitive prices.',
  },
];

interface FormState {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export function ServiceDetails() {
  const [formStates, setFormStates] = useState<Record<string, FormState>>({
    cleaning: { name: '', email: '', phone: '', message: '' },
    'mobile-money': { name: '', email: '', phone: '', message: '' },
    steel: { name: '', email: '', phone: '', message: '' },
    cars: { name: '', email: '', phone: '', message: '' },
  });

  const [loading, setLoading] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState<Record<string, boolean>>({});

  const handleChange = (serviceId: string, field: string, value: string) => {
    setFormStates((prev) => ({
      ...prev,
      [serviceId]: { ...prev[serviceId], [field]: value },
    }));
  };

  const handleSubmit = async (serviceId: string, e: React.FormEvent) => {
    e.preventDefault();
    setLoading((prev) => ({ ...prev, [serviceId]: true }));

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_type: serviceId,
          ...formStates[serviceId],
        }),
      });

      if (response.ok) {
        setSubmitted((prev) => ({ ...prev, [serviceId]: true }));
        setFormStates((prev) => ({
          ...prev,
          [serviceId]: { name: '', email: '', phone: '', message: '' },
        }));
        setTimeout(() => {
          setSubmitted((prev) => ({ ...prev, [serviceId]: false }));
        }, 3000);
      }
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setLoading((prev) => ({ ...prev, [serviceId]: false }));
    }
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {serviceDetails.map((service) => {
            const Icon = service.icon;
            return (
              <div key={service.id} className="bg-gray-50 rounded-lg overflow-hidden">
                <div className={`bg-gradient-to-r ${service.color} p-8 text-white`}>
                  <div className="flex items-center gap-4 mb-4">
                    <Icon size={40} />
                    <h3 className="text-2xl font-bold">{service.title}</h3>
                  </div>
                  <p className="text-blue-100">{service.description}</p>
                </div>

                <div className="p-8">
                  <div className="mb-8">
                    <h4 className="font-bold text-gray-900 mb-4">What We Offer:</h4>
                    <ul className="space-y-2">
                      {service.highlights.map((highlight, i) => (
                        <li key={i} className="flex items-center gap-3 text-gray-700">
                          <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <form onSubmit={(e) => handleSubmit(service.id, e)} className="space-y-4">
                    <Input
                      placeholder="Your Name"
                      value={formStates[service.id].name}
                      onChange={(e) => handleChange(service.id, 'name', e.target.value)}
                      required
                      className="bg-white"
                    />
                    <Input
                      type="email"
                      placeholder="Email Address"
                      value={formStates[service.id].email}
                      onChange={(e) => handleChange(service.id, 'email', e.target.value)}
                      required
                      className="bg-white"
                    />
                    <Input
                      type="tel"
                      placeholder="Phone Number"
                      value={formStates[service.id].phone}
                      onChange={(e) => handleChange(service.id, 'phone', e.target.value)}
                      required
                      className="bg-white"
                    />
                    <Textarea
                      placeholder="Tell us about your inquiry..."
                      value={formStates[service.id].message}
                      onChange={(e) => handleChange(service.id, 'message', e.target.value)}
                      className="bg-white min-h-24"
                    />
                    <Button
                      type="submit"
                      disabled={loading[service.id]}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2"
                    >
                      {loading[service.id] ? 'Sending...' : 'Send Inquiry'}
                    </Button>
                    {submitted[service.id] && (
                      <p className="text-green-600 text-sm font-medium">✓ Inquiry sent successfully!</p>
                    )}
                  </form>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
