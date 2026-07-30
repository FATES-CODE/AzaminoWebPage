import React from 'react';
import UdfMatch from "../components/UdfMatch.jsx";

function CareFood() {
  return (
    <div className="subpage-layout">
      <div className="subpage-banner">
        <div className="banner-content">
          <h1>BRAND</h1>
        </div>
      </div>
      
      <div className="subpage-body">
        <aside className="subpage-sidebar">
          <h3>BRAND</h3>
          <ul>
            <li><a href="#/brand/carefood" className="active">개호식</a></li>
            <li><a href="#/brand/product1">다른 제품1</a></li>
            <li><a href="#/brand/product2">다른 제품2</a></li>
          </ul>
        </aside>
        
        <main className="subpage-main">
          <div className="subpage-breadcrumb">
            <span>HOME</span> &gt; <span>BRAND</span> &gt; <span className="current">개호식</span>
          </div>
          
          <h2 className="subpage-title">개호식</h2>
          
          <div className="brand-content">
            <div className="brand-intro-card">
              <div className="intro-badge">Universal Design Food</div>
              <h3>아자미노 개호식은 고객을 위한 것입니다.</h3>
              <p>
                개호식(介護食)이란 남녀노소 음식을 씹거나 삼키는 데 곤란을 겪는 고령자나 환자를 위한 전문 식단입니다.
              </p>
                아자미노는 영양소등을 완벽학게 유지하면서
                누구나 목넘김이 편하도록 제조해 나가고 있습니다.
            </div>

            <div className="udf-standards">
              <h3>UDF란?</h3>
              <h2>UDF 규격</h2>
              <p className="udf-sub">일본 간호식 협회의 표준 UDF 기준에 맞춘 단계별 연화 단계 가이드라인입니다.</p>
              
              <div className="udf-grid">
                <div className="udf-card">
                  <div className="udf-level-badge level-1">1단계</div>
                  <h4>쉽게 씹을 수 있는 식품</h4>
                  <p className="description">일반 음식에 비해 다소 연하며 딱딱한 재료를 씹기 어려운 분들에게 적합한 질감입니다.</p>
                </div>
                
                <div className="udf-card">
                  <div className="udf-level-badge level-2">2단계</div>
                  <h4>잇몸으로 으깰 수 있는 식품</h4>
                  <p className="description">이가 약하시거나 틀니를 사용하셔도 잇몸만으로 으깨어 먹을 수 있는 부드러움입니다.</p>
                </div>
                
                <div className="udf-card">
                  <div className="udf-level-badge level-3">3단계</div>
                  <h4>혀로 으깰 수 있는 식품</h4>
                  <p className="description">씹는 것이 극도로 어려워 혀로 가볍게 밀어서 으깨고 편안하게 삼킬 수 있는 단계입니다.</p>
                </div>
                
                <div className="udf-card">
                  <div className="udf-level-badge level-4">4단계</div>
                  <h4>씹지 않고 삼킬 수 있는 식품</h4>
                  <p className="description">씹는 기능이 거의 불가하고 음식물이 기도로 들어갈 위험이 커, 균일한 흐름으로 부드럽게 설계된 액상/푸딩 형태입니다.</p>
                </div>
              </div>
            </div>
            <UdfMatch />
          </div>
        </main>
      </div>
    </div>
  );
}

export default CareFood;
