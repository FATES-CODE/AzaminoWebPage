import React from 'react';

function Greeting() {


  return (
    <div className="subpage-layout">
      <div className="subpage-banner">
        <div className="banner-content">
          <h1>ABOUT</h1>
        </div>
      </div>
      
      <div className="subpage-body">
        <aside className="subpage-sidebar">
          <h3>ABOUT</h3>
          <ul>
            <li><a href="#/about/greeting" className="active">인사말</a></li>
            <li><a href="#/about/overview">회사개요</a></li>
            <li><a href="#/about/ci">CI</a></li>
          </ul>
        </aside>
        
        <main className="subpage-main">
          <div className="subpage-breadcrumb">
            <span>HOME</span> &gt; <span>ABOUT</span> &gt; <span className="current">인사말</span>
          </div>
          
          <h2 className="subpage-title">인사말</h2>
          
          <div className="greeting-content">
            <div className="quote-box">
              <p className="quote-text">"."</p>
              <p className="quote-sub">맛있고 안전한 케어푸드로 삶의 가치를 높이는 아자미노</p>
            </div>
            
            <div className="text-section">
              <p>
                안녕하십니까, 아자미노 홈페이지를 찾아주신 여러분을 진심으로 환영합니다.
              </p>
              <p>
                우리는 누구나 나이가 들며 신체 기능의 변화를 겪게 됩니다. 그중에서도 음식을 씹고 삼키는 
                기능(저작 및 연하 기능)의 저하는 단순한 식사의 곤란을 넘어, 삶의 활력과 즐거움을 잃어버리는 
                상실감으로 이어지곤 합니다.
              </p>
              <p>
                아자미노는 이러한 고충을 해결하고, 시니어 및 저작이 곤란하신 분들도 일상에서 음식을 씹는 기쁨과 
                맛을 온전히 느낄 수 있도록 전문 케어푸드(개호식/연화식) 연구와 생산에 전념하고 있습니다.
              </p>
              <p>
                단순히 잘게 부수거나 갈아 놓은 음식이 아닌, 고유의 모양과 색, 그리고 풍부한 맛은 그대로 
                유지하면서 숟가락으로도 쉽게 으스러질 정도로 부드러운 아자미노만의 UDF(Universal Design Food) 
                공법은 기술력의 정수이자 인간을 향한 깊은 배려의 결과물입니다.
              </p>
              <p>
                우리는 가족을 대하는 정성스러운 마음과 타협하지 않는 철저한 위생 기준으로, 맛있는 영양식, 
                안전하고 행복한 식탁을 만들기 위해 끊임없이 노력할 것을 약속드립니다.
              </p>
              <p>
                여러분의 가정에 건강과 미소가 늘 가득하기를 기원합니다. 
                감사합니다.
              </p>
              
              <div className="ceo-signature">
                <span className="title">아자미노 대표이사</span>
                <span className="name">대표이사</span>
              </div>
            </div>
            
            <div className="features-grid">
              <div className="feat-item">
                <div className="feat-icon"><i className="fa-solid fa-heart-pulse"></i></div>
                <h4>인간 중심</h4>
                <p>서로의 기분을 공유하는 마인드</p>
              </div>
              <div className="feat-item">
                <div className="feat-icon"><i className="fa-solid fa-microscope"></i></div>
                <h4>고객 신뢰</h4>
                <p>고객의 신뢰를 무엇보다 가장 중시하는 마인드</p>
              </div>
              <div className="feat-item">
                <div className="feat-icon"><i className="fa-solid fa-shield-halved"></i></div>
                <h4>미래창조</h4>
                <p>미래를 창조해 나가며, 새로운 일에 도전하는 마인드</p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Greeting;
