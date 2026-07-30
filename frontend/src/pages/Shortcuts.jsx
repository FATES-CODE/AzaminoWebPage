import React from 'react';

function Shortcuts() {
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
            <li><a href="#/community/shortcut" className="active">바로가기</a></li>
            <li><a href="#/community/partners">협력사</a></li>
          </ul>
        </aside>
        
        <main className="subpage-main">
          <div className="subpage-breadcrumb">
            <span>HOME</span> &gt; <span>COMMUNITY</span> &gt; <span className="current">바로가기</span>
          </div>
          
          <h2 className="subpage-title">바로가기 (Quick Links)</h2>
          
          <div className="shortcuts-content">
            <p className="shortcuts-intro">
              아자미노의 주요 핵심 서비스와 편의 기능으로 바로 연결되는 바로가기 모음입니다.
            </p>
            
            <div className="shortcuts-grid">
              <a href="#/" className="shortcut-card-link">
                <div className="shortcut-icon"><i className="fa-solid fa-house-chimney"></i></div>
                <div className="shortcut-info">
                  <h4>홈페이지 메인 바로가기</h4>
                  <p>아자미노 케어푸드의 핵심 소개 및 시각 자료가 담긴 첫 페이지로 이동합니다.</p>
                </div>
                <div className="shortcut-arrow"><i className="fa-solid fa-arrow-right"></i></div>
              </a>
              
              <a href="#/#matching" className="shortcut-card-link">
                <div className="shortcut-icon"><i className="fa-solid fa-puzzle-piece"></i></div>
                <div className="shortcut-info">
                  <h4>UDF 케어푸드 셀프 매칭</h4>
                  <p>환자나 고령자의 삼킴 능력 정보를 입력하여 적합한 급식 단계를 자동으로 진단합니다.</p>
                </div>
                <div className="shortcut-arrow"><i className="fa-solid fa-arrow-right"></i></div>
              </a>
              
              <a href="#/news/inquiry" className="shortcut-card-link">
                <div className="shortcut-icon"><i className="fa-solid fa-file-signature"></i></div>
                <div className="shortcut-info">
                  <h4>온라인 1:1 상담 문의</h4>
                  <p>B2B 도매 견적 문의, 가맹점 신청 및 맞춤 정기배송 상담 신청을 남기실 수 있습니다.</p>
                </div>
                <div className="shortcut-arrow"><i className="fa-solid fa-arrow-right"></i></div>
              </a>
              
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="shortcut-card-link">
                <div className="shortcut-icon"><i className="fa-solid fa-download"></i></div>
                <div className="shortcut-info">
                  <h4>아자미노 2026 브로슈어 다운로드</h4>
                  <p>아자미노 연화 가공 특허 리포트 및 제품 라인업 전체 사양 카탈로그(PDF)를 다운로드합니다.</p>
                </div>
                <div className="shortcut-arrow"><i className="fa-solid fa-arrow-right"></i></div>
              </a>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Shortcuts;
