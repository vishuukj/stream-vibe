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
        </div>

        <div className="hero__player-wrapper">
          <div className="hero__player-glow" aria-hidden="true" />
          <video
            className="hero__video"
            controls
            preload="metadata"
            poster={posterSrc}
            src={videoSrc}
          >
            Your browser does not support the HTML5 video tag.
          </video>
          <p className="hero__video-caption">
            Featured Preview · Use native controls to play, scrub, or enter fullscreen
          </p>
        </div>
      </div>
    </section>
  )
}

export default Hero
