import React, { useState } from 'react';

const HERO_BG_VIDEOS = [
  'https://storage.googleapis.com/azamino_test/03%20(1).mp4',
  'https://storage.googleapis.com/azamino_test/02%20(1).mp4',
  'https://storage.googleapis.com/azamino_test/04%20(1).mp4'
];

function Hero() {
  const [heroVideoIndex, setHeroVideoIndex] = useState(0);

  const handleHeroVideoEnd = () => {
    setHeroVideoIndex((prevIndex) => (prevIndex + 1) % HERO_BG_VIDEOS.length);
  };

  return (
    <section className="hero" id="hero">
      <div className="hero-video-container">
        <video
          key={HERO_BG_VIDEOS[heroVideoIndex]}
          className="hero-video-bg"
          autoPlay
          muted
          playsInline
          onEnded={handleHeroVideoEnd}
        >
          <source src={HERO_BG_VIDEOS[heroVideoIndex]} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="hero-video-overlay"></div>
      </div>

      <div className="scroll-indicator">
        <span>Scroll Down</span>
        <div className="mouse"></div>
      </div>
    </section>
  );
}

export default Hero;
