import React from 'react';

function Product2() {
  return (
    <div className="subpage-layout">
      <div className="subpage-banner">
        <div className="banner-content">
          <h1>BRAND</h1>
          <p>아자미노의 기술이 담긴 대표 브랜드를 소개합니다</p>
        </div>
      </div>
      
      <div className="subpage-body">
        <aside className="subpage-sidebar">
          <h3>BRAND</h3>
          <ul>
            <li><a href="#/brand/carefood">개호식</a></li>
            <li><a href="#/brand/product1">다른 제품1</a></li>
            <li><a href="#/brand/product2" className="active">다른 제품2</a></li>
          </ul>
        </aside>
        
        <main className="subpage-main">
          <div className="subpage-breadcrumb">
            <span>HOME</span> &gt; <span>BRAND</span> &gt; <span className="current">다른 제품2</span>
          </div>
          
          <h2 className="subpage-title">단체/시설용 대용량 벌크 솔루션 (Institutional Food Service)</h2>
          
          <div className="product-content">
            <p className="product-intro">
              요양원, 실버타운, 요양병원 및 노인 복지관 등 대규모 단체 급식소에서 안정적으로 활용할 수 있도록 설계된 B2B 전용 식자재 패키지 솔루션입니다.
            </p>
            
            <div className="product-grid">
              <div className="product-card">
                <div className="product-badge">B2B Core</div>
                <h4>급식용 냉동 이지셰프(Easy Chef) 블록</h4>
                <p>생선살, 우육, 계육 등 씹기 힘든 주요 단백질 공급원을 조리 가능한 대형 사각 블록 형태로 연화 및 성형 가공했습니다. 해동 후 즉시 잘라 소스를 얹거나 살짝 쪄서 빠르게 배식할 수 있습니다.</p>
                <div className="product-specs">
                  <span>용량: 1kg 대용량 벌크 포장</span>
                  <span>보관방법: 영하 18도 이하 냉동보관</span>
                </div>
              </div>
              
              <div className="product-card">
                <div className="product-badge">B2B Best</div>
                <h4>연하보조 점도 증진제 (Toromi Powder)</h4>
                <p>국과 차, 주스 등 액상 음식에 가루를 소량 혼합하는 것만으로 기도로 흘러 들어가지 않도록 균일한 점도를 간편하게 형성해 주는 특수 점도 조절제 파우더입니다. 음식 본연의 맛을 저해하지 않습니다.</p>
                <div className="product-specs">
                  <span>용량: 800g 캐니스터형 / 3g 개별 스틱형</span>
                  <span>특징: 무미, 무취, 우수한 용해성</span>
                </div>
              </div>
              
              <div className="product-card">
                <div className="product-badge">Consulting</div>
                <h4>식단 영양 컨설팅 및 급식 소프트웨어</h4>
                <p>아자미노 소속 전문 임상영양사 팀이 각 요양기관 환자 구성원의 건강 상태 데이터에 맞게 계절별 연화 식단을 설계하고 영양 성분 매치 레포트를 실시간 출력 가능한 웹 관리 솔루션을 무상 지원합니다.</p>
                <div className="product-specs">
                  <span>제공 대상: 아자미노 벌크 식자재 파트너 기관</span>
                  <span>제공 형태: 웹 소프트웨어 라이선스 & 오프라인 정기 교육</span>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Product2;
