'use client'
// app/onlyadmin/dashboard/page.jsx
import { useState, useEffect } from 'react'
import { Upload, Music, Headphones, Package, Trash2, Edit, Eye, BarChart3, Users, Download, Play } from 'lucide-react'

const UploadForm = ({ onUploadSuccess }) => {
  const [formData, setFormData] = useState({
    title: '',
    artist: '',
    category: '',
  })
  const [audioFile, setAudioFile] = useState(null)
  const [coverImage, setCoverImage] = useState(null)
  const [isUploading, setIsUploading] = useState(false)
  const [uploadStatus, setUploadStatus] = useState(null)

  const categories = [
    { value: 'beats', label: 'Beats' },
    { value: 'songs', label: 'Songs' },
    { value: 'sample_packs', label: 'Sample Packs' }
  ]

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!audioFile) {
      setUploadStatus({ type: 'error', message: 'Please select an audio file' })
      return
    }

    setIsUploading(true)
    setUploadStatus(null)

    try {
      const uploadFormData = new FormData()
      uploadFormData.append('title', formData.title)
      uploadFormData.append('artist', formData.artist)
      uploadFormData.append('category', formData.category)
      uploadFormData.append('audioFile', audioFile)
      if (coverImage) {
        uploadFormData.append('coverImage', coverImage)
      }

      const response = await fetch('/api/admin/upload', {
        method: 'POST',
        body: uploadFormData
      })

      const result = await response.json()

      if (response.ok) {
        setUploadStatus({ type: 'success', message: 'Track uploaded successfully!' })
        setFormData({ title: '', artist: '', category: '' })
        setAudioFile(null)
        setCoverImage(null)
        onUploadSuccess()
      } else {
        setUploadStatus({ type: 'error', message: result.error || 'Upload failed' })
      }
    } catch (error) {
      console.error('Upload error:', error)
      setUploadStatus({ type: 'error', message: 'Upload failed. Please try again.' })
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      <div className="flex items-center mb-6">
        <Upload className="h-6 w-6 text-blue-900 mr-3" />
        <h2 className="text-2xl font-bold text-gray-900">Upload New Track</h2>
      </div>

      {uploadStatus && (
        <div className={`mb-6 p-4 rounded-lg ${
          uploadStatus.type === 'success' 
            ? 'bg-green-50 border border-green-200 text-green-700' 
            : 'bg-red-50 border border-red-200 text-red-700'
        }`}>
          {uploadStatus.message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Track Title *
            </label>
            <input
              type="text"
              name="title"
              required
              value={formData.title}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg text-black"
              placeholder="Enter track title"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Artist Name *
            </label>
            <input
              type="text"
              name="artist"
              required
              value={formData.artist}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg text-black"
              placeholder="Enter artist name"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Category *
          </label>
          <select
            name="category"
            required
            value={formData.category}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg text-black"
          >
            <option value="">Select category</option>
            {categories.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        <div className="grid md:grid-cols-1 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Audio File *
            </label>
            <input
              type="file"
              accept="audio/*"
              onChange={(e) => setAudioFile(e.target.files[0])}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg"
              required
            />
            {audioFile && (
              <p className="text-sm text-gray-600 mt-2">
                Selected: {audioFile.name}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Cover Image (Optional)
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setCoverImage(e.target.files[0])}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg"
            />
            {coverImage && (
              <p className="text-sm text-gray-600 mt-2">
                Selected: {coverImage.name}
              </p>
            )}
          </div>
        </div>

        <button
          type="submit"
          disabled={isUploading}
          className="w-full bg-blue-900 text-white py-4 rounded-lg font-semibold text-lg hover:bg-blue-800 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {isUploading ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Uploading...
            </>
          ) : (
            <>
              <Upload className="mr-2 h-5 w-5" />
              Upload Track
            </>
          )}
        </button>
      </form>
    </div>
  )
}

const TrackManager = ({ tracks, onDeleteTrack }) => {
  const getCategoryIcon = (category) => {
    switch (category) {
      case 'beats': return Music
      case 'songs': return Headphones
      case 'sample_packs': return Package
      default: return Music
    }
  }

  const formatFileSize = (bytes) => {
    if (!bytes) return 'Unknown'
    const mb = bytes / (1024 * 1024)
    return `${mb.toFixed(2)} MB`
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <BarChart3 className="h-6 w-6 text-blue-900 mr-3" />
          <h2 className="text-2xl font-bold text-gray-900">Track Management</h2>
        </div>
        <span className="text-sm text-gray-600">{tracks.length} tracks total</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Track</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Category</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Stats</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Size</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tracks.map((track) => {
              const CategoryIcon = getCategoryIcon(track.category)
              return (
                <tr key={track.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-4">
                    <div className="flex items-center">
                      {track.cover_image_path ? (
                        <img 
                          src={track.cover_image_path} 
                          alt={track.title}
                          className="w-12 h-12 rounded-lg object-cover mr-3"
                        />
                      ) : (
                        <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center mr-3">
                          <CategoryIcon className="h-6 w-6 text-gray-400" />
                        </div>
                      )}
                      <div>
                        <p className="font-medium text-gray-900">{track.title}</p>
                        <p className="text-sm text-gray-600">{track.artist}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      <CategoryIcon className="h-3 w-3 mr-1" />
                      {track.category.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="text-sm text-gray-600">
                      <div className="flex items-center mb-1">
                        <Play className="h-3 w-3 mr-1" />
                        {track.play_count || 0} plays
                      </div>
                      <div className="flex items-center">
                        <Download className="h-3 w-3 mr-1" />
                        {track.download_count || 0} downloads
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-sm text-gray-600">
                    {formatFileSize(track.file_size)}
                  </td>
                  <td className="py-4 px-4 text-sm text-gray-600">
                    {formatDate(track.created_at)}
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-2">
                      <button className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                        <Edit className="h-4 w-4" />
                      </button>
                      <button 
                        onClick={() => onDeleteTrack(track.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default function AdminDashboard() {
  const [tracks, setTracks] = useState([])
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({
    totalTracks: 0,
    totalPlays: 0,
    totalDownloads: 0,
    categories: {}
  })

  useEffect(() => {
    fetchTracks()
  }, [])

  useEffect(() => {
    calculateStats()
  }, [tracks])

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

  const calculateStats = () => {
    const totalTracks = tracks.length
    const totalPlays = tracks.reduce((sum, track) => sum + (track.play_count || 0), 0)
    const totalDownloads = tracks.reduce((sum, track) => sum + (track.download_count || 0), 0)
    
    const categories = tracks.reduce((acc, track) => {
      acc[track.category] = (acc[track.category] || 0) + 1
      return acc
    }, {})

    setStats({ totalTracks, totalPlays, totalDownloads, categories })
  }

  const handleUploadSuccess = () => {
    fetchTracks()
  }

  const handleDeleteTrack = async (trackId) => {
    if (!confirm('Are you sure you want to delete this track?')) return

    try {
      const response = await fetch(`/api/admin/tracks/${trackId}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        setTracks(tracks.filter(track => track.id !== trackId))
      } else {
        alert('Failed to delete track')
      }
    } catch (error) {
      console.error('Error deleting track:', error)
      alert('Failed to delete track')
    }
  }

  const statCards = [
    { label: 'Total Tracks', value: stats.totalTracks, icon: Music, color: 'bg-blue-500' },
    { label: 'Total Plays', value: stats.totalPlays, icon: Play, color: 'bg-green-500' },
    { label: 'Total Downloads', value: stats.totalDownloads, icon: Download, color: 'bg-purple-500' },
    { label: 'Categories', value: Object.keys(stats.categories).length, icon: Package, color: 'bg-orange-500' }
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-900 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center">
                  <div className={`${stat.color} p-3 rounded-lg`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Upload Form */}
          <div className="lg:col-span-1">
            <UploadForm onUploadSuccess={handleUploadSuccess} />
          </div>

          {/* Track Management */}
          <div className="lg:col-span-2">
            <TrackManager tracks={tracks} onDeleteTrack={handleDeleteTrack} />
          </div>
        </div>
      </div>
    </div>
  )
}