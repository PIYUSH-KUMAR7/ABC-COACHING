'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Star, MapPin, Phone, Mail } from 'lucide-react'
import Navbar from '@/components/navbar'
import Hero from '@/components/hero'
import About from '@/components/about'
import Courses from '@/components/courses'
import WhyChooseUs from '@/components/why-choose-us'
import Results from '@/components/results'
import Gallery from '@/components/gallery'
import Testimonials from '@/components/testimonials'
import Contact from '@/components/contact'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <main className="w-full overflow-hidden">
      <Navbar />
      <Hero />
      <About />
      <Courses />
      <WhyChooseUs />
      <Results />
      <Gallery />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  )
}
