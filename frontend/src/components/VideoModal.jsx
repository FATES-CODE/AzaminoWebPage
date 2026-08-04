import React from 'react';

/**
 * VideoModal - Vimeo 영상을 모달로 재생하는 컴포넌트 (Private 영상 지원)
 *
 * Props:
 *   videoUrl: 다음 중 하나를 전달할 수 있습니다:
 *     1) 백엔드 API가 반환한 embed URL (Private 영상 지원, privacy hash 포함)
 *        예: 'https://player.vimeo.com/video/123456789?h=abc123def'
 *     2) Vimeo 영상 ID (Public 영상 전용)
 *        예: '123456789'
 *     3) Vimeo 일반 URL
 *        예: 'https://vimeo.com/123456789'
 *   onClose: 모달 닫기 콜백
 */
function VideoModal({ videoUrl, onClose }) {
  if (!videoUrl) return null;

  let embedSrc;

  if (videoUrl.includes('player.vimeo.com')) {
    // 이미 embed URL (백엔드 API가 반환한 privacy hash 포함 URL)
    // autoplay 등 파라미터만 추가
    const separator = videoUrl.includes('?') ? '&' : '?';
    embedSrc = `${videoUrl}${separator}autoplay=1&title=0&byline=0&portrait=0`;
  } else if (videoUrl.includes('vimeo.com')) {
    // 일반 Vimeo URL → ID 추출 후 기본 embed URL 구성 (Public 영상만 가능)
    const match = videoUrl.match(/vimeo\.com\/(\d+)/);
    const vimeoId = match ? match[1] : videoUrl;
    embedSrc = `https://player.vimeo.com/video/${vimeoId}?autoplay=1&title=0&byline=0&portrait=0`;
  } else {
    // 순수 ID → 기본 embed URL 구성 (Public 영상만 가능)
    embedSrc = `https://player.vimeo.com/video/${videoUrl}?autoplay=1&title=0&byline=0&portrait=0`;
  }

  return (
    <div className="video-modal-overlay" onClick={onClose}>
      <div className="video-modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="video-modal-close" onClick={onClose}>
          &times;
        </button>
        <div className="video-modal-player-wrap">
          <iframe
            key={videoUrl}
            className="video-modal-player"
            src={embedSrc}
            frameBorder="0"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            title="Video Player"
          />
        </div>
      </div>
    </div>
  );
}

export default VideoModal;
