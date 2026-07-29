import React from 'react';

function VideoModal({ videoUrl, onClose }) {
  if (!videoUrl) return null;

  return (
    <div className="video-modal-overlay" onClick={onClose}>
      <div className="video-modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="video-modal-close" onClick={onClose}>
          &times;
        </button>
        <div className="video-modal-player-wrap">
          <video
            key={videoUrl}
            className="video-modal-player"
            controls
            autoPlay
            playsInline
          >
            <source src={videoUrl} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </div>
  );
}

export default VideoModal;
