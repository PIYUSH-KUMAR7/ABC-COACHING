'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Ravi Kumar',
    role: 'JEE Advanced Topper',
    text: 'ABC Institute transformed my preparation. The expert faculty and daily doubt sessions were game-changers. Highly recommended!',
    rating: 5
  },
  {
    name: 'Ananya Singh',
    role: 'NEET Achiever',
    text: 'The comprehensive study materials and mock tests helped me score 680/720. Best decision to join this institute.',
    rating: 5
  },
  {
    name: 'Vikram Patel',
    role: 'Board Exam Topper',
    text: 'Outstanding teaching methodology and personal attention. I improved my grades significantly in just one year.',
    rating: 5
  }
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)

  return (
    <section id="testimonials" className="py-20 bg-neutral-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Testimonials
          </h2>
          <div className="h-1 w-20 bg-gold mx-auto"></div>
        </div>

        <div className="relative max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-premium p-8 md:p-12 text-center">
            <div className="flex justify-center gap-1 mb-4">
              {[...Array(testimonials[current].rating)].map((_, i) => (
                <Star key={i} className="fill-gold text-gold" size={20} />
              ))}
            </div>
            <p className="text-lg text-foreground leading-relaxed mb-6 italic">
              "{testimonials[current].text}"
            </p>
            <h3 className="font-bold text-xl text-primary mb-1">
              {testimonials[current].name}
            </h3>
            <p className="text-gold font-semibold mb-8">
              {testimonials[current].role}
            </p>

            {/* Navigation */}
            <div className="flex justify-center gap-4">
              <button
                onClick={() => setCurrent((current - 1 + testimonials.length) % testimonials.length)}
                className="p-2 rounded-full bg-primary text-white hover:scale-110 transition"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={() => setCurrent((current + 1) % testimonials.length)}
                className="p-2 rounded-full bg-primary text-white hover:scale-110 transition"
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
