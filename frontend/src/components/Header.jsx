import React, { useState, useEffect } from 'react';

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [isNavHovered, setIsNavHovered] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isHome, setIsHome] = useState(
    window.location.hash === '' || window.location.hash === '#/' || window.location.hash === '#hero'
  );

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    const handleHashChange = () => {
      const hash = window.location.hash;
      setIsHome(hash === '' || hash === '#/' || hash === '#hero');
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('hashchange', handleHashChange);
    
    // Initial check
    handleHashChange();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header
      id="main-header"
      className={`${scrolled ? 'scrolled' : ''} ${isNavHovered ? 'nav-active-blur' : ''} ${isHome && !scrolled ? 'home-top' : ''}`}
      onMouseEnter={() => {
        if (!(isHome && !scrolled)) {
          setIsNavHovered(true);
        }
      }}
      onMouseLeave={() => {
        setIsNavHovered(false);
      }}
    >
      <div className="header-container">
        <a href="#hero" className="logo">
          <img src ="/images/Azamino.png" /></a>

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
            <li className="nav-item">
              <a href="/#hero" className="nav-link">ABOUT</a>
              <ul className="nav-dropdown">
                <li><a href="#/about/greeting">인사말</a></li>
                <li><a href="#/about/overview">회사개요</a></li>
                <li><a href="#/about/ci">CI</a></li>
              </ul>
            </li>
            <li className="nav-item">
              <a href="/#values" className="nav-link">BRAND</a>
              <ul className="nav-dropdown">
                <li><a href="#/brand/carefood">개호식</a></li>
                <li><a href="#/brand/product1">다른 제품1</a></li>
                <li><a href="#/brand/product2">다른 제품2</a></li>
              </ul>
            </li>
            <li className="nav-item">
              <a href="/#tracking" className="nav-link">NEWS</a>
              <ul className="nav-dropdown">
                <li><a href="#/news/inquiry">문의사항</a></li>
                <li><a href="#/news/location">오시는 길</a></li>
              </ul>
            </li>
            <li className="nav-item">
              <a href="/#contact" className="nav-link">COMMUNITY</a>
              <ul className="nav-dropdown">
                <li><a href="#/community/guide">업무가이드</a></li>
                <li><a href="#/community/shortcut">바로가기</a></li>
                <li><a href="#/community/partners">협력사</a></li>
              </ul>
            </li>
          </ul>
        </nav>

        <div className="right-section">
          <select className="lang-selector">
            <option>KOR</option>
            <option>ENG</option>
            <option>JPN</option>
          </select>
        </div>
      </div>
      <div className="gnb-sub-panel"></div>
    </header>
  );
}

export default Header;
