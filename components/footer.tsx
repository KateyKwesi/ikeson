'use client'

import Link from 'next/link'
import { Phone, Mail, MapPin, Facebook, Linkedin } from 'lucide-react'

export function Footer() {
  return (
    <footer id="contact" className="relative bg-slate-900 text-white">
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-20">
        {/* CTA Section */}
        <div className="mb-20 pb-20 border-b border-slate-700">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-6">Ready to Partner With Us?</h2>
            <p className="text-xl text-slate-300 font-light max-w-2xl mx-auto">
              Join hundreds of satisfied clients who trust Ikeson25 for their business solutions.
            </p>
          </div>
          
          <div className="flex gap-4 justify-center flex-wrap">
            <a href="tel:+233245595556" className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-medium transition-all">
              Call Now
            </a>
            <a href="mailto:ikeson25enterprise@gmail.com" className="px-8 py-3 border border-white/20 hover:border-white text-white rounded-md font-medium transition-all">
              Send Email
            </a>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Company */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Ikeson25</h3>
            <p className="text-slate-400 font-light leading-relaxed">
              Excellence across enterprise solutions. From cleaning to automotive, we deliver premium services with dedication.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-6">Services</h4>
            <ul className="space-y-3">
              {['Cleaning Services', 'Mobile Money', 'Steel Works', 'Car Dealership'].map(service => (
                <li key={service}>
                  <a href="#" className="text-slate-400 hover:text-white font-light transition-colors">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold mb-6">Company</h4>
            <ul className="space-y-3">
              {['About Us', 'Contact', 'Support', 'Careers'].map(link => (
                <li key={link}>
                  <a href="#" className="text-slate-400 hover:text-white font-light transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-6">Get in Touch</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <a href="tel:+233245595556" className="text-slate-400 hover:text-white font-light transition-colors">
                  0245 595 556
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <a href="mailto:ikeson25enterprise@gmail.com" className="text-slate-400 hover:text-white font-light transition-colors">
                  ikeson25enterprise@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <span className="text-slate-400 font-light">
                  Spintex Road, Accra
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="pt-8 border-t border-slate-700 flex flex-col md:flex-row justify-between items-center">
          <p className="text-slate-400 font-light mb-4 md:mb-0">
            © 2026 Ikeson25 Express Enterprise. All rights reserved.
          </p>
          
          <div className="flex gap-6">
            <a href="#" className="text-slate-400 hover:text-white transition-colors">
              <span className="sr-only">Facebook</span>
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors">
              <span className="sr-only">LinkedIn</span>
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
