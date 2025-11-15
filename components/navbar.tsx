'use client'

import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const menuItems = [
    'Home', 'About Us', 'Courses', 'Why Choose Us', 
    'Gallery', 'Results', 'Testimonials', 'Contact'
  ]

  return (
    <nav className={`fixed w-full top-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-lg' : 'bg-white shadow-premium'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Desktop View */}
        <div className="hidden md:flex justify-between items-center h-20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg gradient-blue flex items-center justify-center">
              <span className="text-white font-bold text-lg">ABC</span>
            </div>
            <span className="font-bold text-xl text-primary">ABC Institute</span>
          </div>

          {/* Desktop Menu */}
          <div className="flex items-center gap-8">
            {menuItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g, '')}`}
                className="text-foreground hover:text-primary transition-colors font-medium text-sm"
              >
                {item}
              </a>
            ))}
          </div>

          <button className="px-6 py-2 bg-primary text-white rounded-full font-medium hover:shadow-lg hover:scale-105 transition-all">
            Enroll Now
          </button>
        </div>

        {/* Mobile View */}
        <div className="md:hidden flex justify-between items-center h-20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg gradient-blue flex items-center justify-center">
              <span className="text-white font-bold text-lg">ABC</span>
            </div>
            <span className="font-bold text-lg text-primary">ABC Institute</span>
          </div>

          <button
            className="p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu - Full Screen Overlay */}
        {isOpen && (
          <div className="md:hidden fixed left-0 right-0 top-20 bg-white border-t border-neutral-light max-h-[calc(100vh-80px)] overflow-y-auto animate-fade-in">
            <div className="px-4 py-4 border-b border-neutral-light">
              <span className="font-bold text-primary">ABC Institute</span>
            </div>

            <div className="px-4 py-2">
              {menuItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(/\s+/g, '')}`}
                  className="block px-3 py-3 text-foreground hover:text-primary hover:bg-neutral-light rounded transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {item}
                </a>
              ))}
              <button className="w-full mt-4 px-4 py-3 bg-primary text-white rounded-full font-medium hover:shadow-lg transition-all">
                Enroll Now
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
