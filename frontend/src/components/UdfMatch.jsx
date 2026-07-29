import React, { useState } from 'react';

function UdfMatch({ onMatchCompleted }) {
  const [chewLevel, setChewLevel] = useState('');
  const [disease, setDisease] = useState('');
  const [matchResult, setMatchResult] = useState(null);

  const handleRunMatch = () => {
    if (!chewLevel) {
      alert('저작 능력 단계를 선택해 주세요.');
      return;
    }

    let recommendedLine = '';
    let description = '';

    if (chewLevel === 'normal') {
      recommendedLine = '고령친화식 (Active Senior)';
      description = '가벼운 소화 장애만 있으시므로 단백질과 미량 영양소 균형을 높인 일반 고령친화 건강식이 가장 적합합니다.';
    } else if (chewLevel === 'hard') {
      recommendedLine = disease && disease !== 'none' ? '질환맞춤식 (Therapeutic)' : '연화식 (Soft Diet)';
      description = '질긴 고기나 단단한 채소의 저작이 다소 불편하시므로, 잇몸으로 부드럽게 부서지는 연화 조리가 적당합니다.';
    } else if (chewLevel === 'gums') {
      recommendedLine = '연화식 (Soft Diet)';
      description = '잇몸만으로 음식을 으깨어 삼키셔야 하므로 특허 가공을 통해 숟가락으로 눌러도 쉽게 깨지는 연화 식단을 제안합니다.';
    } else if (chewLevel === 'tongue') {
      recommendedLine = '무스식 (Mousse Diet)';
      description = '치아가 없으시거나 혀로 으깨 먹어야 하므로 씹을 필요 없이 혀끝에서 풀리는 고운 무스 형태의 고양양 식단이 필수적입니다.';
    } else if (chewLevel === 'puree') {
      recommendedLine = '무스식 (Mousse Diet)';
      description = '삼키는 힘(연하력)이 크게 저하되어 기도 흡인 위험이 있습니다. 부드럽게 점도가 조절된 맞춤형 유동/무스 식사를 권장합니다.';
    }

    if (disease && disease !== 'none') {
      recommendedLine = `질환맞춤식 (${disease === 'diabetes' ? '당뇨식' : '저염식'})`;
      description += ` 특히 기저 질환인 ${disease === 'diabetes' ? '당뇨' : '고혈압'} 케어를 위해 당과 나트륨 섭취량을 철저히 조절한 전문 건강 설계가 함께 병행됩니다.`;
    }

    setMatchResult({
      dietLine: recommendedLine,
      text: description
    });

    if (onMatchCompleted) {
      onMatchCompleted({
        swallowLevel: chewLevel,
        hasDisease: disease === 'diabetes' ? '당뇨' : (disease === 'hypertension' ? '고혈압' : '없음'),
        preferredDiet: recommendedLine.includes('연화식') ? '연화식 (Soft Diet)' : 
                       recommendedLine.includes('무스식') ? '무스식 (Mousse Diet)' : 
                       recommendedLine.includes('질환맞춤식') ? '질환맞춤식 (Therapeutic)' : 
                       recommendedLine.includes('고령친화식') ? '고령친화식 (Active Senior)' : '연화식 (Soft Diet)'
      });
    }
  };

  const handleResetQuiz = () => {
    setMatchResult(null);
    setChewLevel('');
    setDisease('');
  };

  return (
    <section className="digital-services-sec" id="tracking">
      <div className="section-container">
        <div className="section-header">
          <h2>아자미노 마인드</h2>
          <p>서로의 기분을 공유하는 마인드를 갖고, 새로운 일에 도전하는 정신을 갖자</p>
        </div>

        <div className="grid-two-cols">
          <div className="glass-card">
            <div className="card-top">
              <div className="card-tag"><em>UDF진단</em></div>
              <h3>UDF진단</h3>
              <p className="card-desc"></p>

              {!matchResult ? (
                <div className="quiz-container">
                  <div className="quiz-step">
                    <div className="quiz-step-title">
                      <i className="fa-solid fa-chevron-right text-gold"></i> 1. 어르신의 음식 씹는 힘 수준
                    </div>
                    <div className="quiz-options">
                      <button
                        className={`quiz-option ${chewLevel === 'normal' ? 'selected' : ''}`}
                        onClick={() => setChewLevel('normal')}
                      >
                        일반적인 딱딱한 고기도 조금 질기지만 드실 수 있음
                      </button>
                      <button
                        className={`quiz-option ${chewLevel === 'hard' ? 'selected' : ''}`}
                        onClick={() => setChewLevel('hard')}
                      >
                        깍두기나 단단한 고기를 씹기 힘들어 잘게 다져야 함
                      </button>
                      <button
                        className={`quiz-option ${chewLevel === 'gums' ? 'selected' : ''}`}
                        onClick={() => setChewLevel('gums')}
                      >
                        치아가 약해 잇몸으로 부드럽게 으깨어 식사하셔야 함
                      </button>
                      <button
                        className={`quiz-option ${chewLevel === 'tongue' ? 'selected' : ''}`}
                        onClick={() => setChewLevel('tongue')}
                      >
                        치아가 없으시거나 혀로 으깨어 드셔야 함
                      </button>
                      <button
                        className={`quiz-option ${chewLevel === 'puree' ? 'selected' : ''}`}
                        onClick={() => setChewLevel('puree')}
                      >
                        음료를 드실 때 잦은 기침을 하고 미음이나 풀 형태만 가능함
                      </button>
                    </div>
                  </div>
                  <div className="quiz-step" style={{ marginTop: '1rem' }}>
                    <div className="quiz-step-title">
                      <i className="fa-solid fa-chevron-right text-gold"></i> 2. 건강 관리/질환 여부
                    </div>
                    <div className="quiz-options" style={{ flexDirection: 'row', gap: '0.5rem' }}>
                      <button
                        style={{ flex: 1 }}
                        className={`quiz-option ${disease === 'none' ? 'selected' : ''}`}
                        onClick={() => setDisease('none')}
                      >
                        질환 없음 (영양 유지)
                      </button>
                      <button
                        style={{ flex: 1 }}
                        className={`quiz-option ${disease === 'diabetes' ? 'selected' : ''}`}
                        onClick={() => setDisease('diabetes')}
                      >
                        당뇨 (당 제한 필요)
                      </button>
                      <button
                        style={{ flex: 1 }}
                        className={`quiz-option ${disease === 'hypertension' ? 'selected' : ''}`}
                        onClick={() => setDisease('hypertension')}
                      >
                        고혈압 (나트륨 조절)
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="quiz-result-box">
                  <h4>추천 식단: {matchResult.dietLine}</h4>
                  <p>{matchResult.text}</p>
                </div>
              )}
            </div>

            <div>
              {!matchResult ? (
                <button className="submit-btn" onClick={handleRunMatch}>맞춤 식단 매칭 실행</button>
              ) : (
                <div className="quiz-actions">
                  <button className="outline-btn" style={{ flex: 1 }} onClick={handleResetQuiz}>다시 테스트하기</button>
                  <a href="#contact" className="primary-btn" style={{ flex: 1, justifyContent: 'center' }}>상담 신청으로 전달</a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default UdfMatch;
