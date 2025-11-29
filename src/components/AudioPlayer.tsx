import { useState, useRef, useEffect } from 'react'
import { useLanguage } from '../contexts/LanguageContext'

interface AudioPlayerProps {
  src: string
  title: string
  artist: string
  className?: string
  projectId?: number
  currentPlayingId?: number | null
  setCurrentPlayingId?: (id: number | null) => void
}

const AudioPlayer = ({ src, title, artist, className = '', projectId, currentPlayingId, setCurrentPlayingId }: AudioPlayerProps) => {
  const { t } = useLanguage()
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)
  const audioRef = useRef<HTMLAudioElement>(null)

  // Pausar este audio si otro está reproduciéndose
  useEffect(() => {
    if (projectId && currentPlayingId !== null && currentPlayingId !== projectId && isPlaying) {
      const audio = audioRef.current
      if (audio) {
        audio.pause()
        setIsPlaying(false)
      }
    }
  }, [currentPlayingId, projectId, isPlaying])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const updateTime = () => setCurrentTime(audio.currentTime)
    const updateDuration = () => setDuration(audio.duration)
    const handleEnded = () => setIsPlaying(false)

    audio.addEventListener('timeupdate', updateTime)
    audio.addEventListener('loadedmetadata', updateDuration)
    audio.addEventListener('ended', handleEnded)

    return () => {
      audio.removeEventListener('timeupdate', updateTime)
      audio.removeEventListener('loadedmetadata', updateDuration)
      audio.removeEventListener('ended', handleEnded)
    }
  }, [])

  const togglePlayPause = (e: React.MouseEvent | React.TouchEvent) => {
    e.stopPropagation() // Evitar que el evento se propague al contenedor drag
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
      if (projectId && setCurrentPlayingId) {
        setCurrentPlayingId(null)
      }
    } else {
      audio.play().catch(err => {
        console.log('Error al reproducir:', err)
      })
      setIsPlaying(true)
      if (projectId && setCurrentPlayingId) {
        setCurrentPlayingId(projectId)
      }
    }
  }

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current
    if (!audio) return

    const newTime = parseFloat(e.target.value)
    audio.currentTime = newTime
    setCurrentTime(newTime)
  }

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current
    if (!audio) return

    const newVolume = parseFloat(e.target.value)
    audio.volume = newVolume
    setVolume(newVolume)
  }

  const formatTime = (time: number) => {
    if (isNaN(time)) return '0:00'
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  return (
    <>
      <div className={`bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl border border-gray-700 p-4 ${className}`}>
        <audio ref={audioRef} src={src} preload="metadata" />
      
      {/* Track Info */}
      <div className="mb-4">
        <h4 className="text-white font-semibold text-lg">{title}</h4>
        <p className="text-gray-400 text-sm">{artist}</p>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex items-center space-x-3 mb-3">
          <span className="text-xs text-gray-400 font-mono">{formatTime(currentTime)}</span>
          <div className="flex-1 relative">
            <input
              type="range"
              min="0"
              max={duration || 0}
              value={currentTime}
              onChange={handleSeek}
              aria-label={t('audio.progress.label')}
              aria-valuemin={0}
              aria-valuemax={duration || 0}
              aria-valuenow={currentTime}
              className="w-full h-3 bg-gray-700 rounded-lg appearance-none cursor-pointer slider focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50"
              style={{
                background: `linear-gradient(to right, #8b5cf6 0%, #3b82f6 100%)`
              }}
            />
          </div>
          <span className="text-xs text-gray-400 font-mono">{formatTime(duration)}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          {/* Play/Pause Button */}
          <button
            onClick={togglePlayPause}
            onTouchEnd={(e) => {
              e.preventDefault()
              togglePlayPause(e)
            }}
            aria-label={isPlaying ? t('audio.pause.label') : t('audio.play.label')}
            className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 rounded-full flex items-center justify-center transition-all transform hover:scale-105 touch-manipulation"
            style={{ touchAction: 'manipulation' }}
          >
            {isPlaying ? (
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/>
              </svg>
            ) : (
              <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z"/>
              </svg>
            )}
          </button>

          {/* Volume Control */}
          <div className="flex items-center space-x-2">
            <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
            </svg>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={volume}
              onChange={handleVolumeChange}
              aria-label={t('audio.volume.label')}
              aria-valuemin={0}
              aria-valuemax={1}
              aria-valuenow={volume}
              className="w-16 h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer"
            />
          </div>
        </div>
      </div>
      </div>
    </>
  )
}

export default AudioPlayer
