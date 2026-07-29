import React from 'react';

function Footer() {
  return (
    <footer id="main-footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-about">
            <h3>AZAMINO</h3>
            <p>메일 : azamino.ltd@gmail.com</p>
            <p>전화번호 : 03-5542-0382</p>
          </div>

          <div className="footer-links">
            <div className="footer-link-group">
              <h4>SERVICES</h4>
              <ul>
                <li><a href="#services">개호식품</a></li>
              </ul>
            </div>
            <div className="footer-link-group">
              <h4>COMPANY</h4>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright">&copy; 2026 AZAMINO Care Food Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
