'use client'
// components/Sounds.jsx
import { useState, useEffect, useRef } from 'react'
import { Play, Pause, Download, Music, Headphones, Package } from 'lucide-react'

const AudioCard = ({ track, isPlaying, onPlay, onDownload }) => {
  const audioRef = useRef(null)
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const updateProgress = () => {
      const progress = (audio.currentTime / audio.duration) * 100
      setProgress(progress)
    }

    const setAudioDuration = () => {
      setDuration(audio.duration)
    }

    audio.addEventListener('timeupdate', updateProgress)
    audio.addEventListener('loadedmetadata', setAudioDuration)

    return () => {
      audio.removeEventListener('timeupdate', updateProgress)
      audio.removeEventListener('loadedmetadata', setAudioDuration)
    }
  }, [])

  const handlePlay = () => {
    onPlay(track.id, audioRef.current)
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'beats': return Music
      case 'songs': return Headphones
      case 'sample_packs': return Package
      default: return Music
    }
  }

  const CategoryIcon = getCategoryIcon(track.category)

  return (
    <div className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-blue-200 p-4">
      <audio ref={audioRef} src={track.file_path} preload="metadata" />
      
      <div className="flex items-center gap-4">
        {/* Cover Image */}
        <div className="relative w-20 h-20 bg-gradient-to-br from-blue-100 to-blue-50 overflow-hidden rounded-xl flex-shrink-0">
          {track.cover_image_path ? (
            <img 
              src={track.cover_image_path} 
              alt={track.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <CategoryIcon className="h-8 w-8 text-blue-300" />
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-2">
            <div className="min-w-0 flex-1">
              <h3 className="font-bold text-lg text-gray-900 group-hover:text-blue-900 transition-colors truncate">
                {track.title}
              </h3>
              <p className="text-gray-600 text-sm truncate">by {track.artist}</p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-2 bg-gray-200 rounded-full mb-3 overflow-hidden">
            <div 
              className="h-full bg-blue-600 transition-all duration-100 rounded-full"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            onClick={handlePlay}
            className="bg-blue-600 text-white p-3 rounded-full hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center"
          >
            {isPlaying ? (
              <Pause className="h-5 w-5" />
            ) : (
              <Play className="h-5 w-5" />
            )}
          </button>
          
          <button
            onClick={() => onDownload(track)}
            className="bg-gray-100 text-gray-700 p-3 rounded-full hover:bg-gray-200 transition-colors duration-200 flex items-center justify-center"
          >
            <Download className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default function Sounds() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [tracks, setTracks] = useState([])
  const [loading, setLoading] = useState(true)
  const [currentPlaying, setCurrentPlaying] = useState(null)
  const [currentAudio, setCurrentAudio] = useState(null)

  const categories = [
    { id: 'all', label: 'All Sounds', icon: Music },
    { id: 'beats', label: 'Beats', icon: Music },
    { id: 'songs', label: 'Songs', icon: Headphones },
    { id: 'sample_packs', label: 'Sample Packs', icon: Package },
  ]

  useEffect(() => {
    fetchTracks()
  }, [])

  const fetchTracks = async () => {
    try {
      const response = await fetch('/api/tracks')
      const data = await response.json()
      setTracks(data)
    } catch (error) {
      console.error('Error fetching tracks:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredTracks = activeCategory === 'all' 
    ? tracks 
    : tracks.filter(track => track.category === activeCategory)

  const handlePlay = (trackId, audioElement) => {
    if (currentAudio && currentAudio !== audioElement) {
      currentAudio.pause()
      currentAudio.currentTime = 0
    }

    if (currentPlaying === trackId) {
      audioElement.pause()
      setCurrentPlaying(null)
      setCurrentAudio(null)
    } else {
      audioElement.play()
      setCurrentPlaying(trackId)
      setCurrentAudio(audioElement)
    }
  }

  const handleDownload = async (track) => {
    try {
      const response = await fetch(`/api/download/${track.id}`)
      const blob = await response.blob()
      
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${track.artist} - ${track.title}.mp3`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      window.URL.revokeObjectURL(url)
    } catch (error) {
      console.error('Error downloading track:', error)
    }
  }

  return (
    <section id="sounds" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Premium <span className="text-blue-900">Sounds</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover my collection of high-quality beats, original songs, and exclusive sample packs
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                  activeCategory === category.id
                    ? 'bg-blue-900 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-blue-50 hover:text-blue-900'
                }`}
              >
                <Icon className="h-4 w-4" />
                {category.label}
              </button>
            )
          })}
        </div>

        {/* Tracks Grid */}
        {loading ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-lg p-4 animate-pulse">
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 bg-gray-200 rounded-xl flex-shrink-0"></div>
                  <div className="flex-1">
                    <div className="h-6 bg-gray-200 rounded mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded mb-3"></div>
                    <div className="h-2 bg-gray-200 rounded-full"></div>
                  </div>
                  <div className="flex gap-2">
                    <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
                    <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : filteredTracks.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredTracks.map((track) => (
              <AudioCard
                key={track.id}
                track={track}
                isPlaying={currentPlaying === track.id}
                onPlay={handlePlay}
                onDownload={handleDownload}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Music className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <p className="text-xl text-gray-500">No tracks found in this category</p>
          </div>
        )}
      </div>
    </section>
  )
}