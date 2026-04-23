'use client';

import { Droplet, Smartphone, Wrench, Car } from 'lucide-react';

const services = [
  {
    id: 'cleaning',
    icon: Droplet,
    title: 'Cleaning Services',
    description: 'Professional home & office cleaning, post-construction cleanup, deep cleaning services',
    color: 'from-blue-500 to-blue-600',
  },
  {
    id: 'mobile-money',
    icon: Smartphone,
    title: 'Mobile Money Services',
    description: 'MTN Momo, Vodafone Cash - Fast & reliable transactions available anytime, anywhere',
    color: 'from-green-500 to-green-600',
  },
  {
    id: 'steel',
    icon: Wrench,
    title: 'Steel Bending Works',
    description: 'Steel railings, gates, fabrication & welding, professional metal work solutions',
    color: 'from-gray-500 to-gray-600',
  },
  {
    id: 'cars',
    icon: Car,
    title: 'Car Dealership',
    description: 'Buy & sell all brands, new & pre-owned vehicles, quick and easy transactions',
    color: 'from-amber-500 to-amber-600',
  },
];

export function ServicesOverview() {
  return (
    <section id="services" className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
          We Offer A Range Of <span className="text-blue-600">Quality Services</span>
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Choose from our comprehensive selection of professional services designed to meet all your business needs
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div key={service.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
                <div className={`bg-gradient-to-r ${service.color} p-6 text-white h-24 flex items-center justify-center`}>
                  <Icon size={48} />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                  <p className="text-gray-600 text-sm">{service.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
