'use client'
// components/Bio.jsx
import { useState } from 'react'
import { Award, Users, Calendar, TrendingUp } from 'lucide-react'

export default function Bio() {
  const [activeTab, setActiveTab] = useState('story')

  const socialLinks = [
    { icon: Award, href: '#', label: 'Instagram' },
    { icon: Award, href: '#', label: 'Twitter' },
    { icon: Award, href: '#', label: 'YouTube' }
  ]

  const tabs = [
    { id: 'story', label: 'My Story' },
    { id: 'journey', label: 'Musical Journey' },
    { id: 'philosophy', label: 'Philosophy' },
  ]

  const content = {
    story: {
      title: "The Sound Behind the Music",
      text: "Music has been my language since childhood. What started as bedroom beats and late-night studio sessions has evolved into a passion for creating sounds that move souls. I believe every track tells a story, and every beat carries emotion that connects us all.",
      highlight: "Creating music isn't just about the sound—it's about the feeling it evokes and the memories it creates."
    },
    journey: {
      title: "From Passion to Profession",
      text: "My journey began with a simple dream: to create music that resonates. Over the years, I've worked with artists across genres, from underground hip-hop to mainstream pop, always pushing the boundaries of what's possible in sound design and production.",
      highlight: "Every collaboration teaches me something new, and every project is an opportunity to innovate."
    },
    philosophy: {
      title: "The Art of Sonic Innovation",
      text: "I believe in the power of authentic sound. In a world of digital perfection, I strive to maintain the human element—the imperfections that make music real, the emotions that make it meaningful, and the creativity that makes it unforgettable.",
      highlight: "Great music isn't just heard; it's felt in your bones and remembered in your heart."
    }
  }

  return (
    <section id="bio" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Image and Stats */}
          <div className="space-y-8">
            {/* Profile Image */}
            <div className="relative">
              <div className="aspect-square max-w-md mx-auto lg:mx-0 relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-100 to-blue-50">
                <img 
                  src="./hero.jpg"
                  alt="Artist in studio"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent"></div>
              </div>
              
              {/* Floating Audio Wave */}
              <div className="absolute -right-4 top-1/2 transform -translate-y-1/2 bg-white rounded-2xl shadow-xl p-4 hidden lg:block">
                <div className="flex items-center space-x-1">
                  {[...Array(12)].map((_, i) => (
                    <div
                      key={i}
                      className="bg-gradient-to-t from-blue-900 to-blue-600 rounded-full animate-pulse"
                      style={{
                        width: '3px',
                        height: `${Math.random() * 30 + 10}px`,
                        animationDelay: `${i * 100}ms`
                      }}
                    ></div>
                  ))}
                </div>
              </div>
            </div>


            {/* Social Links */}
            <div className="flex justify-center lg:justify-start space-x-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon
                return (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="bg-gray-100 p-3 rounded-xl text-gray-600 hover:bg-blue-900 hover:text-white transition-all duration-200 hover:scale-110"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                )
              })}
            </div> 
          </div>

          {/* Right Column - Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Meet <span className="text-blue-900">Nonnac</span>
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                Passionate music producer and sound designer dedicated to creating extraordinary auditory experiences.
              </p>
            </div>

            {/* Tab Navigation */}
            <div className="flex flex-wrap gap-2 border-b border-gray-200">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 font-medium text-sm rounded-t-lg transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'text-blue-900 bg-blue-50 border-b-2 border-blue-900'
                      : 'text-gray-600 hover:text-blue-900 hover:bg-gray-50'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-900">
                {content[activeTab].title}
              </h3>
              
              <p className="text-lg text-gray-700 leading-relaxed">
                {content[activeTab].text}
              </p>

              {/* Highlight Quote */}
              <div className="bg-gradient-to-r from-blue-50 to-blue-100 border-l-4 border-blue-900 p-6 rounded-r-lg">
                <p className="text-blue-900 font-medium italic text-lg">
                  "{content[activeTab].highlight}"
                </p>
              </div>

              {/* CTA */}
              <div className="pt-4">
                <a
                  href="#contact"
                  className="inline-flex items-center bg-blue-900 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-800 transition-colors duration-200 hover:scale-105 transform"
                >
                  Let's Create Together
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}