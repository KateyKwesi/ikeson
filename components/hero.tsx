'use client'

import Link from 'next/link'

export function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-white flex items-center justify-center pt-20">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-bl from-blue-50 via-white to-transparent rounded-full blur-3xl opacity-40" />
        <div className="absolute -bottom-1/4 -left-1/4 w-96 h-96 bg-blue-100/20 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 text-center py-20">
        <div className="mb-8">
          <span className="inline-block text-sm font-medium tracking-widest text-blue-600 uppercase">Excellence in Enterprise Solutions</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-light tracking-tight text-slate-900 mb-8 leading-tight">
          Ikeson25 Express Enterprise
        </h1>
        
        <p className="text-xl md:text-2xl text-slate-600 mb-6 font-light">
          One integrated platform for all your business needs
        </p>
        
        <p className="text-lg text-slate-500 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
          From professional cleaning solutions to innovative financial services, steel engineering excellence, and premium automotive dealership — we deliver quality and reliability across every service line.
        </p>
        
        <div className="flex gap-4 justify-center flex-wrap">
          <Link
            href="#services"
            className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-medium transition-all duration-300 hover:shadow-lg"
          >
            Discover Our Services
          </Link>
          <Link
            href="#contact"
            className="px-8 py-3 border border-slate-300 hover:border-slate-400 text-slate-900 rounded-md font-medium transition-all duration-300 hover:bg-slate-50"
          >
            Contact Us
          </Link>
        </div>

        <div className="mt-20 pt-12 border-t border-slate-100">
          <p className="text-sm text-slate-500">Trusted by businesses across Ghana</p>
        </div>
      </div>
    </section>
  )
}
