import React from 'react';

function Values() {
  return (
    <section className="values-sec" id="values">
      <div className="section-container">
        <div className="section-header">
          <h2>아자미노의 가치</h2>
          <p></p>
        </div>

        <div className="grid-three-cols">
          <div className="val-card">
            <div className="val-icon">
              <i className="fa-solid fa-wand-magic-sparkles"></i>
            </div>
            <h3>인간주체</h3>
            <p>인간이 주도적으로 일하는 세상</p>
          </div>

          <div className="val-card">
            <div className="val-icon">
              <i className="fa-solid fa-utensils"></i>
            </div>
            <h3>고객 신뢰</h3>
            <p>고객에게 믿음을 주는 신뢰받는 기업</p>
          </div>

          <div className="val-card">
            <div className="val-icon">
              <i className="fa-solid fa-shield-halved"></i>
            </div>
            <h3>미래창조</h3>
            <p>미래를 만들어 나가는 세상</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Values;
