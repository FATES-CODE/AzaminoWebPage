import React from 'react';

function Location() {
  return (
    <div className="subpage-layout">
      <div className="subpage-banner">
        <div className="banner-content">
          <h1>NEWS &amp; SUPPORT</h1>
        </div>
      </div>
      
      <div className="subpage-body">
        <aside className="subpage-sidebar">
          <h3>NEWS</h3>
          <ul>
            <li><a href="#/news/inquiry">문의사항</a></li>
            <li><a href="#/news/location" className="active">오시는 길</a></li>
          </ul>
        </aside>
        
        <main className="subpage-main">
          <div className="subpage-breadcrumb">
            <span>HOME</span> &gt; <span>NEWS</span> &gt; <span className="current">오시는 길</span>
          </div>
          
          <h2 className="subpage-title">오시는 길</h2>
          
          <div className="location-content">
            <p className="location-intro">
              일본 아자미노 본사 위치를 안내해드립니다.
            </p>
            
            <div className="map-view-box">
              <iframe
                src="https://maps.google.com/maps?q=%E3%80%92153-0065%20%E6%9D%B1%E4%BA%AC%E9%83%BD%E7%9B%AE%E9%BB%92%E5%8C%BA%E4%B8%AD%E7%94%BA2-47-5&t=&z=16&ie=UTF8&iwloc=&output=embed"
              width="100%"
                height="450"
                style={{ border: 0, display: 'block' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="주식회사 아자미노 일본 본사 지도"
              ></iframe>
            </div>

            <div className="location-info-card" style={{
              background: 'var(--color-bg-card)',
              border: '1px solid var(--color-border)',
              borderRadius: '8px',
              padding: '2rem',
              marginBottom: '3rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem'
            }}>
              <h3 style={{ color: 'var(--color-accent)', fontSize: '1.3rem', margin: 0 }}>
                아자미노
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.95rem', lineHeight: '1.6' }}>
                <div>
                  <strong style={{ color: 'var(--color-accent)', marginRight: '0.5rem' }}>주소:</strong>
                  〒153-0065 東京都目黒区中町2-47-5 323号室
                </div>
                <div>
                  <strong style={{ color: 'var(--color-accent)', marginRight: '0.5rem' }}>연락처:</strong>
                  03-5542-0382
                </div>
                <div>
                  <strong style={{ color: 'var(--color-accent)', marginRight: '0.5rem' }}>이메일:</strong>
                  azamino.ltd@gmail.com
                </div>
              </div>
            </div>

            <div className="transit-info-grid">
              <div className="transit-card">
                <div className="transit-icon subway"><i className="fa-solid fa-train-subway"></i></div>
                <div className="transit-text">
                  <h4>지하철 이용 안내</h4>
                  <p>도큐 도요코선(東急東横線) <strong>유텐지역(祐天寺駅)</strong> 동쪽 출구에서 도보 약 7~8분</p>
                  <p style={{ marginTop: '0.4rem', fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                    도큐 도요코선/도쿄 메트로 히비야선 <strong>나카메구로역(中目黒駅)</strong> 도보 약 19분
                  </p>
                </div>
              </div>
              
              <div className="transit-card">
                <div className="transit-icon bus"><i className="fa-solid fa-bus"></i></div>
                <div className="transit-text">
                  <h4>버스 이용 안내</h4>
                  <p><strong>메구로 영업소 앞(水道局目黒営業所前)</strong> 정류장 도보 약 2분</p>
                  <p style={{ marginTop: '0.4rem', fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                    시부야역 또는 메구로역에서 도큐 버스 승차 후 하차
                  </p>
                </div>
              </div>
              
              <div className="transit-card">
                <div className="transit-icon car"><i className="fa-solid fa-car"></i></div>
                <div className="transit-text">
                  <h4>방문 안내</h4>
                  <p>본사 방문시 사전 전화 또는 예약 메일 부탁드리겠습니다.</p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Location;
