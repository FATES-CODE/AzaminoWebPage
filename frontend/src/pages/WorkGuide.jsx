import React from 'react';

function WorkGuide() {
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
            <li><a href="#/community/guide" className="active">업무가이드</a></li>
            <li><a href="#/community/shortcut">바로가기</a></li>
            <li><a href="#/community/partners">협력사</a></li>
          </ul>
        </aside>
        
        <main className="subpage-main">
          <div className="subpage-breadcrumb">
            <span>HOME</span> &gt; <span>COMMUNITY</span> &gt; <span className="current">업무가이드</span>
          </div>
          
          <h2 className="subpage-title">업무가이드 (Work Flow Guide)</h2>
          
          <div className="guide-content">
            <p className="guide-intro">
              아자미노의 전문적인 맞춤형 연화 식단을 설계하고 제공받으시는 상담·체험·정기 관리 단계별 매뉴얼입니다.
            </p>
            
            <div className="guide-timeline">
              <div className="timeline-step">
                <div className="step-num">01</div>
                <div className="step-info">
                  <h4>1단계: 서비스 신청 및 기본 상담</h4>
                  <p>온라인 매칭 폼 또는 전화를 통해 식단을 드실 고령자의 연령, 질환 유무, 식사 가능 형태(저작 및 삼킴 곤란의 척도) 등 기본적인 섭취 가능 데이터를 수집하고 1차 전화 상담을 배정합니다.</p>
                </div>
              </div>

              <div className="timeline-step">
                <div className="step-num">02</div>
                <div className="step-info">
                  <h4>2단계: 정밀 삼킴 평가 및 컨설팅</h4>
                  <p>제공된 섭취 조건 데이터를 기반으로 아자미노의 임상영양사 팀이 UDF 단계(1~4단계)를 임시 진단하여 안전한 식습관 및 점도 조절 강도를 과학적으로 설정합니다.</p>
                </div>
              </div>

              <div className="timeline-step">
                <div className="step-num">03</div>
                <div className="step-info">
                  <h4>3단계: 개인 맞춤형 식단 설계</h4>
                  <p>하루 권장 칼로리, 단백질 요구량, 평소 싫어하시는 식재료 등을 고려해 질감이 부드럽고 균형 잡힌 주간/월간 맞춤 연화식 패키지 식단을 빌드합니다.</p>
                </div>
              </div>

              <div className="timeline-step">
                <div className="step-num">04</div>
                <div className="step-info">
                  <h4>4단계: 안전 신선 냉동 배송</h4>
                  <p>자체 냉동 물류 센터에서 콜드체인을 통해 집 앞 또는 시설 배식구까지 안전하게 직송해 드리며, 식사 시간 전에 즉석 해동하여 부드럽고 영양이 살아있게 준비하실 수 있습니다.</p>
                </div>
              </div>

              <div className="timeline-step">
                <div className="step-num">05</div>
                <div className="step-info">
                  <h4>5단계: 주기적 건강 모니터링</h4>
                  <p>이용 2주 차 및 1달 차에 해피콜을 운영하여 섭취 후의 삼킴 반응, 소화 문제, 식사 기호 변화를 확인하고 단계적 식단을 업그레이드하거나 조절합니다.</p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default WorkGuide;
