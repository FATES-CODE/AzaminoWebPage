import React from 'react';

function Network() {
  return (
    <section className="network-sec" id="network">
      <div className="section-container">
        <div className="network-header">
          <div className="card-tag">글로벌 네트워크</div>
            </div>

        <div className="network-stats-grid">
          <div className="stat-card">
            <div className="stat-number">15+</div>
            <div className="stat-label">글로벌 네트워크</div>
            <div className="stat-value">한국, 미국, 일본 이외 다양한 지점</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">05</div>
            <div className="stat-label">무역 서비스</div>
            <div className="stat-value">무역 서비스를 제공하는</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">2012</div>
            <div className="stat-label">설립됨</div>
            <div className= "start-value">아무거나 넣으면 되고.</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Network;
