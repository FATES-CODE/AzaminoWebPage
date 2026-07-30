import React from 'react';

function Partners() {
  return (
    <div className="subpage-layout">
      <div className="subpage-banner">
        <div className="banner-content">
          <h1>COMMUNITY &amp; RESOURCES</h1>
          <p>고객과 함께 소통하고 성장하는 공간</p>
        </div>
      </div>
      
      <div className="subpage-body">
        <aside className="subpage-sidebar">
          <h3>COMMUNITY</h3>
          <ul>
            <li><a href="#/community/guide">업무가이드</a></li>
            <li><a href="#/community/shortcut">바로가기</a></li>
            <li><a href="#/community/partners" className="active">협력사</a></li>
          </ul>
        </aside>
        
        <main className="subpage-main">
          <div className="subpage-breadcrumb">
            <span>HOME</span> &gt; <span>COMMUNITY</span> &gt; <span className="current">협력사</span>
          </div>
          
          <h2 className="subpage-title">협력사 (Partners)</h2>
          
          <div className="partners-content">
            <p className="partners-intro">
              아자미노는 의료기관, 고령 친화 연구계, 임상 영양 협회와 긴밀히 협력하여 과학적으로 입증된 케어푸드를 실현합니다.
            </p>
            
            <div className="partners-grid">
              <div className="partner-item">
                <div className="partner-logo-stub">SMC</div>
                <div className="partner-desc">
                  <h4>서울실버의료재단</h4>
                  <p>임상 영양 설계 검증 및 장기요양 시설 배식 적합성 공동 임상 연구 파트너십 체결</p>
                </div>
              </div>
              
              <div className="partner-item">
                <div className="partner-logo-stub">KDA</div>
                <div className="partner-desc">
                  <h4>한국임상영양학회</h4>
                  <p>UDF 표준 섭취 가이드라인 학술 고문단 구성 및 연화 상태별 영양 흡수 시뮬레이션 공동 진행</p>
                </div>
              </div>
              
              <div className="partner-item">
                <div className="partner-logo-stub">AIST</div>
                <div className="partner-desc">
                  <h4>아시아시니어푸드테크연구소</h4>
                  <p>초고령 사회 대비 식자재 성형 가공 압축 특허 기술 교류 및 연식 조리 기기 공동 개발</p>
                </div>
              </div>
              
              <div className="partner-item">
                <div className="partner-logo-stub">H-CARE</div>
                <div className="partner-desc">
                  <h4>행복한요양원 연합회</h4>
                  <p>전국 24개 직영 지점에 아자미노 대용량 벌크 연화 반찬 및 급식 컨설팅 소프트웨어 단독 공급</p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Partners;
