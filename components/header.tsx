'use client'

import { Phone, Mail, MapPin } from 'lucide-react'

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-6 text-sm">
            <a href="tel:+233245595556" className="flex items-center gap-2 text-slate-700 hover:text-blue-600 transition font-medium">
              <Phone size={16} />
              <span>0245 595 556</span>
            </a>
            <a href="mailto:ikeson25enterprise@gmail.com" className="flex items-center gap-2 text-slate-700 hover:text-blue-600 transition font-medium">
              <Mail size={16} />
              <span>ikeson25enterprise@gmail.com</span>
            </a>
          </div>
          <div className="flex items-center gap-2 text-slate-600">
            <MapPin size={16} />
            <span className="font-medium">Spintex Road, Accra</span>
          </div>
        </div>
      </div>
    </header>
  )
}
