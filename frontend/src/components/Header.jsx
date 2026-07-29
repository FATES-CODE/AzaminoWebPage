import React, { useState, useEffect } from 'react';

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [isNavHovered, setIsNavHovered] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header
      id="main-header"
      className={`${scrolled ? 'scrolled' : ''} ${isNavHovered ? 'nav-active-blur' : ''}`}
      onMouseEnter={() => setIsNavHovered(true)}
      onMouseLeave={() => {
        setIsNavHovered(false);
      }}
    >
      <div className="header-container">
        <a href="#hero" className="logo">
          <i className="fa-solid fa-seedling"></i> AZAMINO<span>.</span>
        </a>

        <nav className={`nav-bar ${isMobileMenuOpen ? 'mobile-active' : ''}`} style={isMobileMenuOpen ? {
          display: 'flex',
          position: 'absolute',
          top: '100%',
          left: '0',
          width: '100%',
          background: 'rgba(18,20,19,0.95)',
          borderBottom: '1px solid var(--color-border)',
          padding: '1.5rem'
        } : {}}>
          <ul className="nav-menu" style={isMobileMenuOpen ? { flexDirection: 'column', gap: '1.2rem' } : {}}>
            <li>
              <a href="#hero" className="nav-link">ABOUT</a>
            </li>
            <li>
              <a href="#values" className="nav-link">BRAND</a>
            </li>
            <li>
              <a href="#tracking" className="nav-link">NEWS</a>
            </li>
            <li>
              <a href="#contact" className="nav-link">COMMUNITY</a>
            </li>
          </ul>
        </nav>

        <div className="right-section">
          <select className="lang-selector">
            <option>KOR</option>
            <option>ENG</option>
            <option>JPN</option>
          </select>
          <a href="#contact" className="contact-btn">상담 신청하기</a>
          <button 
            className="hamburger" 
            id="menu-toggle" 
            aria-label="Toggle Navigation" 
            onClick={toggleMobileMenu}
          >
            &#9776;
          </button>
        </div>
      </div>
      <div className="gnb-sub-panel">
        <div className="gnb-sub-container">
          <ul className="gnb-sub-column">
            <li><a href="#hero">인사말</a></li>
            <li><a href="#hero">회사개요</a></li>
            <li><a href="#hero">CI</a></li>
          </ul>
          <ul className="gnb-sub-column">
            <li><a href="#values">개호식</a></li>
            <li><a href="#values">다른 제품1</a></li>
            <li><a href="#values">다른 제품2</a></li>
          </ul>
          <ul className="gnb-sub-column">
            <li><a href="#tracking">문의사항</a></li>
            <li><a href="#tracking">오시는 길</a></li>
          </ul>
          <ul className="gnb-sub-column">
            <li><a href="#services">업무가이드</a></li>
            <li><a href="#services">바로가기</a></li>
            <li><a href="#services">협력사</a></li>
          </ul>
        </div>
      </div>
    </header>
  );
}

export default Header;
