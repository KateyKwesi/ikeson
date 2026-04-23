'use client'

export function ServicesSection() {
  const services = [
    {
      id: 'cleaning',
      title: 'Professional Cleaning Services',
      subtitle: 'Precision, Care, Excellence',
      description: 'From residential to commercial spaces, we deliver spotless results. Our team specializes in deep cleaning, post-construction cleanup, and specialized sanitization that sets industry standards.',
      features: [
        'Home & Office Cleaning',
        'Post-Construction Clean-Up',
        'Deep Cleaning & Sanitization',
        'Move-In / Move-Out Services'
      ],
      accent: 'from-blue-500 to-blue-600'
    },
    {
      id: 'mobile-money',
      title: 'Mobile Money Solutions',
      subtitle: 'Financial Freedom, Simplified',
      description: 'Seamless mobile money transactions with reliable, fast service. We facilitate MTN Momo and Vodafone Cash transactions anytime, anywhere — because your business never stops.',
      features: [
        'MTN Momo Transfers',
        'Vodafone Cash Transactions',
        'Fast & Reliable Service',
        'Available 24/7'
      ],
      accent: 'from-emerald-500 to-emerald-600'
    },
    {
      id: 'steel-bending',
      title: 'Steel Bending & Works',
      subtitle: 'Engineering Precision',
      description: 'Expert fabrication and welding for industrial-grade steel products. We combine traditional craftsmanship with modern techniques to deliver durable structures built to last.',
      features: [
        'Steel Railings & Gates',
        'Custom Fabrication',
        'Professional Welding',
        'Industrial Standards'
      ],
      accent: 'from-slate-600 to-slate-700'
    },
    {
      id: 'car-dealership',
      title: 'Premium Car Dealership',
      subtitle: 'Quality, Variety, Trust',
      description: 'Curated selection of new and pre-owned vehicles with transparent pricing and hassle-free transactions. Find your perfect vehicle with expert guidance from our experienced team.',
      features: [
        'All Major Brands',
        'New & Pre-Owned Vehicles',
        'Transparent Pricing',
        'Quick Transactions'
      ],
      accent: 'from-amber-500 to-amber-600'
    }
  ]

  return (
    <section id="services" className="relative w-full bg-white">
      {services.map((service, index) => (
        <div
          key={service.id}
          className={`min-h-screen w-full flex items-center justify-center px-6 md:px-12 py-20 ${
            index % 2 === 0 ? 'bg-white' : 'bg-slate-50'
          }`}
        >
          <div className="max-w-6xl mx-auto w-full">
            <div
              className={`grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center ${
                index % 2 === 1 ? 'md:grid-flow-dense' : ''
              }`}
            >
              {/* Content */}
              <div className={index % 2 === 1 ? 'md:col-start-2' : ''}>
                <div className="mb-4">
                  <div className={`inline-block w-1 h-12 bg-gradient-to-b ${service.accent} rounded-full`} />
                </div>
                
                <h2 className="text-4xl md:text-5xl font-light tracking-tight text-slate-900 mb-3">
                  {service.title}
                </h2>
                
                <p className="text-lg text-blue-600 font-medium mb-6">
                  {service.subtitle}
                </p>
                
                <p className="text-lg text-slate-600 mb-8 font-light leading-relaxed">
                  {service.description}
                </p>

                <ul className="space-y-4 mb-12">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-4">
                      <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${service.accent} flex-shrink-0 mt-1 flex items-center justify-center`}>
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-slate-700 font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button className={`px-8 py-3 bg-gradient-to-r ${service.accent} text-white rounded-md font-medium hover:shadow-lg transition-all duration-300`}>
                  Learn More
                </button>
              </div>

              {/* Visual Element */}
              <div className={`relative h-96 md:h-full min-h-96 rounded-2xl overflow-hidden ${index % 2 === 1 ? 'md:col-start-1 md:row-start-1' : ''}`}>
                <div className={`absolute inset-0 bg-gradient-to-br ${service.accent} opacity-90`} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className={`text-7xl font-light text-white/20 mb-4`}>
                      {['🧹', '💰', '⚙️', '🚗'][index]}
                    </div>
                    <p className="text-white/60 text-lg font-light">{service.subtitle}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </section>
  )
}
