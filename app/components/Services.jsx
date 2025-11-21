'use client'
// components/Services.jsx
import { useState } from 'react'
import { Music, Headphones, Mic, Settings, Clock, Star, ArrowRight, Check } from 'lucide-react'

export default function Services() {
  const [selectedService, setSelectedService] = useState(null)

  const services = [
    {
      id: 'beat-production',
      icon: Music,
      img: '/beats.jpg',
      title: 'Beat Production',
      description: 'Custom beats tailored to your style and vision',
      price: 'From $150',
      features: [
        'Professional mixing and mastering',
        'Unlimited revisions',
        'High-quality WAV + MP3 files',
        'Trackout stems included',
        '48-hour delivery'
      ],
      popular: false
    },
    {
      id: 'mixing-mastering',
      icon: Settings,
      img: '/mixing.jpeg',
      title: 'Mixing & Mastering',
      description: 'Professional polish for your recordings',
      price: 'From $100',
      features: [
        'Industry-standard mixing',
        'Professional mastering',
        'Multiple format delivery',
        'Reference track matching',
        '72-hour turnaround'
      ],
      popular: true
    },
    {
      id: 'vocal-production',
      icon: Mic,
      img: '/vocals.jpg',
      title: 'Vocal Production',
      description: 'Complete vocal recording and production',
      price: 'From $200',
      features: [
        'Professional recording session',
        'Vocal tuning and editing',
        'Harmony arrangements',
        'Creative vocal effects',
        'Studio time included'
      ],
      popular: false
    },
   /*  {
      id: 'full-production',
      icon: Headphones,
      title: 'Full Song Production',
      description: 'Complete song creation from concept to finish',
      price: 'From $500',
      features: [
        'Concept development',
        'Full instrumental production',
        'Vocal recording & production',
        'Professional mixing & mastering',
        'Publishing consultation'
      ],
      popular: false
    } */
  ]


  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Professional <span className="text-blue-900">Services</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From concept to completion, I provide comprehensive music production services 
            to bring your artistic vision to life.
          </p>
        </div>
  
        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {services.map((service, index) => {
            return (
              <div
                key={service.id}
                className={`relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group cursor-pointer transform hover:-translate-y-2 ${
                  service.popular ? 'ring-2 ring-blue-900' : ''
                }`}
                onClick={() => setSelectedService(selectedService === service.id ? null : service.id)}
              >
                {service.popular && (
                  <div className="absolute top-0 left-0 right-0 bg-blue-900 text-white text-center py-2 text-sm font-semibold z-10">
                    Most Popular
                  </div>
                )}
                
                {/* Service Image */}
                <div className={`relative h-48 overflow-hidden ${service.popular ? 'mt-10' : ''}`}>
                  <img 
                    src={service.img} 
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
                
                <div className="p-8">
                  {/* Content */}
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-900 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                    {service.description}
                  </p>
                  
                  {/* Price */}
                  <div className="text-2xl font-bold text-blue-900 mb-6">
                    {service.price}
                  </div>
  
                  {/* Features (collapsed by default) */}
                  <div className={`transition-all duration-300 overflow-hidden ${
                    selectedService === service.id ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}>
                    <ul className="space-y-3 mb-6">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-700">
                          <Check className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}