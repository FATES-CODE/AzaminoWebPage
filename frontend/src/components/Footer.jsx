import React from 'react';

function Footer() {
  return (
    <footer id="main-footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-about">
           <img src ="/images/Azamino.png" />
            <br />
            <p>메일 : azamino.ltd@gmail.com</p>
            <p>전화번호 : 03-5542-0382</p>
            <p>일본 본사 : 東京都目黒区中町2-47-5 323号室</p>
          </div>

          <div className="footer-links">
            <div className="footer-link-group">
              <h4>ABOUT</h4>
              <ul>
                <li><a href="/#/about/greeting">인사말</a></li>
                <li><a href = "">회사개요</a></li>
                <li><a href = "">CI</a></li>
              </ul>
            </div>
            <div className="footer-link-group">
              <h4>BRAND</h4>
              <ul>
                <li><a href="/#/about/greeting">개호식</a></li>
                <li><a href = "">다른제품1</a></li>
                <li><a href = "">다른제품2</a></li>
              </ul>
            </div>
            <div className="footer-link-group">
              <h4>NEWS</h4>
              <ul>
                <li><a href="/#/about/greeting">문의사항</a></li>
                <li><a href = "">오시는 길</a></li>
              </ul>
            </div>
            <div className="footer-link-group">
              <h4>COMMUNITY</h4>
              <ul>
                <li><a href="/#/about/greeting">업무가이드</a></li>
                <li><a href = "">바로가기</a></li>
                <li><a href = "">협력사</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright">&copy; AZAMINOInc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
