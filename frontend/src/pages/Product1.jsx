import React from 'react';

function Product1() {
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
            <li><a href="#/brand/carefood">개호식</a></li>
            <li><a href="#/brand/product1" className="active">다른 제품1</a></li>
            <li><a href="#/brand/product2">다른 제품2</a></li>
          </ul>
        </aside>
        
        <main className="subpage-main">
          <div className="subpage-breadcrumb">
            <span>HOME</span> &gt; <span>BRAND</span> &gt; <span className="current">다른 제품1</span>
          </div>
          
          <h2 className="subpage-title">개별 맞춤형 케어 밀키트 (Care Meal Kits)</h2>
          
          <div className="product-content">
            나중 채울 예정
            
            <div className="product-grid">
              <div className="product-card">
                <div className="product-badge">Best</div>
                <h4>채울 예정</h4>
                <p>채울 예정</p>
                <div className="product-specs">
                  <span>질감 레벨: UDF 2단계 (잇몸으로 으깨짐)</span>
                  <span>포장단위: 1팩 (주찬 1 + 부찬 2)</span>
                </div>
              </div>
              
              <div className="product-card">
                <div className="product-badge">New</div>
                <h4>채울 예정</h4>
                <p>채울 예정</p>
                <div className="product-specs">
                  <span>질감 레벨: UDF 3단계 (혀로 으깨짐)</span>
                  <span>포장단위: 5팩 세트</span>
                </div>
              </div>
              
              <div className="product-card">
                <div className="product-badge">Healthy</div>
                <h4>채울 예정</h4>
                <p>채울 예정</p>
                <div className="product-specs">
                  <span>질감 레벨: UDF 3단계 / 4단계 선택 가능</span>
                  <span>포장단위: 7일 정기구독 프로그램</span>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Product1;
