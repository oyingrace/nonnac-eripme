'use client'
// components/Hero.jsx
import { useState } from 'react'
import { Play, Pause, Volume2 } from 'lucide-react'

export default function Hero() {
  const [isPlaying, setIsPlaying] = useState(false)

  const togglePlay = () => {
    setIsPlaying(!isPlaying)
  }

  return (
    <section id="home" className="bg-white min-h-screen flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto w-full">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-14">
          
          {/* Left Content - Text */}
          <div className="flex-1 text-center lg:text-left">
            
            <p className="text-lg sm:text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Discover premium beats, original songs, and exclusive sample packs crafted with passion and precision.
            </p>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 leading-tight">
              NONNAC ERIPME
            </h1>
           
          </div>

          {/* Right Content - Image Card */}
          <div className="flex-1 w-full max-w-2xl">
            <div className="relative bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
              {/* Hero Image */}
              <div 
                className="aspect-[4/3] bg-cover bg-center bg-no-repeat relative"
                style={{
                  backgroundImage: "url(/hero.jpg)"
                }}
              >
               
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}