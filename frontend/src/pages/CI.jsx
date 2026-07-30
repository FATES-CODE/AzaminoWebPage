import React from 'react';

function CI() {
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
            <li><a href="#/about/greeting">인사말</a></li>
            <li><a href="#/about/overview">회사개요</a></li>
            <li><a href="#/about/ci" className="active">CI</a></li>
          </ul>
        </aside>
        
        <main className="subpage-main">
          <div className="subpage-breadcrumb">
            <span>HOME</span> &gt; <span>ABOUT</span> &gt; <span className="current">CI</span>
          </div>
          
          <h2 className="subpage-title">CI</h2>
          
          <div className="ci-content">
            <p className="ci-intro">
            </p>
            
            <div className="ci-logo-concept">
              <img src="/images/Azamino.png" alt="Azamino Logo" />
              <div className="concept-text">
                <h3>로고마크 컨셉</h3>
                <p>
                  엉겅퀴의 모습을 빚대어 만든 것
                </p>
              </div>

            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default CI;
