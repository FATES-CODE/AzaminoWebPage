import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function BrandIntro() {
  const textRef = useRef(null);

  useEffect(() => {
    const textEl = textRef.current;
    if (textEl) {
      ScrollTrigger.refresh();

      const anim = gsap.to(textEl, {
        backgroundSize: '100% 100%',
        ease: 'none',
        scrollTrigger: {
          trigger: textEl,
          start: 'top 80%',
          end: 'bottom 50%',
          scrub: true,
        }
      });

      return () => {
        if (anim.scrollTrigger) {
          anim.scrollTrigger.kill();
        }
        anim.kill();
      };
    }
  }, []);

  return (
    <section className="brand-intro-sec" id="brand-intro">
      <div className="section-container">
        <div className="brand-intro-wrapper">
          <span className="intro-tag">AZAMINO</span>
          <div className="reveal-text-container">
            <h2 className="reveal-text" ref={textRef}>
              고객과의 신뢰를 가장 중시하는 글로벌 기업
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BrandIntro;
