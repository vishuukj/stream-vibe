import { useRef, useState } from 'react'
import { Scene } from './Scene'

function Hero({
  title,
  tagline,
  year,
  rating,
  duration,
  description,
  videoSrc,
  posterSrc,
}) {
  const videoRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)

  const handlePlay = () => {
    const video = videoRef.current
    if (!video) return
    const playPromise = video.play()
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {})
    }
  }

  const handlePause = () => {
    videoRef.current?.pause()
  }

  const handleToggleMute = () => {
    const video = videoRef.current
    if (!video) return
    video.muted = !video.muted
    setIsMuted(video.muted)
  }

  return (
    <section className="hero" id="top">
      <div className="hero__backdrop" aria-hidden="true" />
      <div className="hero__vignette" aria-hidden="true" />

      <div className="hero__inner">
        <div className="hero__content">
          {tagline && <span className="hero__tagline">{tagline}</span>}
          <h1 className="hero__title">{title}</h1>

          <div className="hero__meta">
            <span className="hero__rating">★ {rating}</span>
            <span className="hero__dot">•</span>
            <span>{year}</span>
            {duration && (
              <>
                <span className="hero__dot">•</span>
                <span>{duration}</span>
              </>
            )}
          </div>

          <p className="hero__description">{description}</p>

          <div className="hero__upload-dock">
            <Scene />
            <div className="hero__upload-copy">
              <span className="hero__upload-eyebrow">Creator Studio</span>
              <p className="hero__upload-text">
                Upload your trailer or indie short directly to the StreamVibe catalogue.
              </p>
            </div>
          </div>
        </div>

        <div className="hero__player-wrapper">
          <div className="hero__player-glow" aria-hidden="true" />
          <video
            ref={videoRef}
            className="hero__video"
            controls
            preload="metadata"
            poster={posterSrc}
            src={videoSrc}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={() => setIsPlaying(false)}
            onVolumeChange={() => setIsMuted(Boolean(videoRef.current?.muted))}
          >
            Your browser does not support the HTML5 video tag.
          </video>

          <div
            className="hero__custom-controls"
            role="group"
            aria-label="Custom hero video controls"
          >
            <div className="hero__control-buttons">
              <button
                type="button"
                className={`hero__ctrl-btn${isPlaying ? ' is-active' : ''}`}
                onClick={handlePlay}
                disabled={isPlaying}
              >
                ▶ Play
              </button>
              <button
                type="button"
                className={`hero__ctrl-btn${!isPlaying ? ' is-active' : ''}`}
                onClick={handlePause}
                disabled={!isPlaying}
              >
                ⏸ Pause
              </button>
              <button
                type="button"
                className={`hero__ctrl-btn${isMuted ? ' is-muted' : ''}`}
                aria-pressed={isMuted}
                onClick={handleToggleMute}
              >
                {isMuted ? '🔇 Unmute' : '🔊 Mute'}
              </button>
            </div>
            <span className="hero__video-caption">Featured Preview</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
