import React from 'react';

function CompanyOverview() {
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
            <li><a href="#/about/overview" className="active">회사개요</a></li>
            <li><a href="#/about/ci">CI</a></li>
          </ul>
        </aside>
        
        <main className="subpage-main">
          <div className="subpage-breadcrumb">
            <span>HOME</span> &gt; <span>ABOUT</span> &gt; <span className="current">회사개요</span>
          </div>
          
          <h2 className="subpage-title">회사개요</h2>
          
          <div className="overview-content">
            <p className="overview-intro">
              아자미노는 기술과 정성으로 일본과 한국의 다리역할을 해내고 있는 기업입니다
            </p>
            
            <div className="overview-table-wrap">
              <table className="overview-table">
                <tbody>
                  <tr>
                    <th>회사명</th>
                    <td>주식회사 아자미노 (AZAMINO Co., Ltd.)</td>
                    <th>대표이사</th>
                    <td>누군가</td>
                  </tr>
                  <tr>
                    <th>설립일자</th>
                    <td>2024년 10월 24일</td>
                  </tr>
                  <tr>
                    <th>사업분야</th>
                    <td colSpan="3">연하식 컨설팅</td>
                  </tr>
                  <tr>
                    <th>본사</th>
                    <td colSpan="3">도쿄시 메구로구 나카초 2-47-5 323호실</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="vision-mission-section">
              <div className="vm-card">
                <div className="vm-icon"><i className="fa-solid fa-bullseye"></i></div>
                <h3>MISSION</h3>
                <p className="vm-desc">"세상에 좋은 영향을"</p>
                <p>한국과 일본 사이의 국제무역으로 세상에 좋은 영향을</p>
              </div>
              
              <div className="vm-card">
                <div className="vm-icon"><i className="fa-solid fa-eye"></i></div>
                <h3>VISION</h3>
                <p className="vm-desc">"신뢰받는 기업"</p>
                <p>독보적인 기술로 신뢰받는 기업이 되는 것</p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default CompanyOverview;
