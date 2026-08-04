document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. Sticky Header & Active Link Highlight
    // ==========================================
    const header = document.getElementById('main-header');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        // Sticky class toggle
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Navigation active highlighting
        const sections = ['hero', 'values', 'tracking', 'services', 'network', 'contact'];
        let currentSectionId = 'hero';
        
        sections.forEach(id => {
            const section = document.getElementById(id);
            if (section) {
                const rect = section.getBoundingClientRect();
                if (rect.top <= 150 && rect.bottom >= 150) {
                    currentSectionId = id;
                }
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    // ==========================================
    // 2. Hero Image Slider Auto Cycle
    // ==========================================
    const slides = document.querySelectorAll('.hero-slide');
    let currentSlide = 0;
    
    setInterval(() => {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }, 6000);

    // ==========================================
    // 3. Care Match Quiz Logic
    // ==========================================
    let selectedChew = '';
    let selectedDisease = 'none';

    const chewButtons = document.querySelectorAll('#chew-options .quiz-option');
    const diseaseButtons = document.querySelectorAll('#disease-options .quiz-option');
    const runMatchBtn = document.getElementById('run-match-btn');
    const resetQuizBtn = document.getElementById('reset-quiz-btn');
    const quizFlow = document.getElementById('quiz-flow');
    const quizResult = document.getElementById('quiz-result');
    const resultActions = document.getElementById('result-actions');
    const resultDietLine = document.getElementById('result-diet-line');
    const resultText = document.getElementById('result-text');

    // Form inputs to auto-fill
    const formSwallowLevel = document.getElementById('swallowLevel');
    const formHasDisease = document.getElementById('hasDisease');
    const formPreferredDiet = document.getElementById('preferredDiet');

    // Click chew option
    chewButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            chewButtons.forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            selectedChew = btn.getAttribute('data-value');
        });
    });

    // Click disease option
    diseaseButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            diseaseButtons.forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            selectedDisease = btn.getAttribute('data-value');
        });
    });

    // Run matching quiz
    runMatchBtn.addEventListener('click', () => {
        if (!selectedChew) {
            alert('저작 능력 단계를 선택해 주세요.');
            return;
        }

        let recommendedDiet = '';
        let description = '';

        if (selectedChew === 'normal') {
            recommendedDiet = '고령친화식 (Active Senior)';
            description = '가벼운 소화 장애만 있으시므로 단백질과 미량 영양소 균형을 높인 일반 고령친화 건강식이 가장 적합합니다.';
        } else if (selectedChew === 'hard') {
            recommendedDiet = selectedDisease !== 'none' ? '질환맞춤식 (Therapeutic)' : '연화식 (Soft Diet)';
            description = '질긴 고기나 단단한 채소의 저작이 다소 불편하시므로, 잇몸으로 부드럽게 부서지는 연화 조리가 적당합니다.';
        } else if (selectedChew === 'gums') {
            recommendedDiet = '연화식 (Soft Diet)';
            description = '잇몸만으로 음식을 으깨어 삼키셔야 하므로 특허 가공을 통해 숟가락으로 눌러도 쉽게 깨지는 연화 식단을 제안합니다.';
        } else if (selectedChew === 'tongue') {
            recommendedDiet = '무스식 (Mousse Diet)';
            description = '치아가 없으시거나 혀로 으깨 먹어야 하므로 씹을 필요 없이 혀끝에서 풀리는 고운 무스 형태의 고영양 식단이 필수적입니다.';
        } else if (selectedChew === 'puree') {
            recommendedDiet = '무스식 (Mousse Diet)';
            description = '삼키는 힘(연하력)이 크게 저하되어 기도 흡인 위험이 있습니다. 부드럽게 점도가 조절된 맞춤형 유동/무스 식사를 권장합니다.';
        }

        if (selectedDisease && selectedDisease !== 'none') {
            recommendedDiet = `질환맞춤식 (${selectedDisease === 'diabetes' ? '당뇨식' : '저염식'})`;
            description += ` 특히 기저 질환인 ${selectedDisease === 'diabetes' ? '당뇨' : '고혈압'} 케어를 위해 당과 나트륨 섭취량을 철저히 조절한 전문 건강 설계가 함께 병행됩니다.`;
        }

        // Show Results
        resultDietLine.textContent = `추천 식단: ${recommendedDiet}`;
        resultText.textContent = description;

        quizFlow.style.display = 'none';
        runMatchBtn.style.display = 'none';
        
        quizResult.style.display = 'block';
        resultActions.style.display = 'flex';

        // Auto-fill form fields
        formSwallowLevel.value = selectedChew;
        formHasDisease.value = selectedDisease === 'diabetes' ? '당뇨' : (selectedDisease === 'hypertension' ? '고혈압' : '없음');
        
        // Match selection value to form select element
        if (recommendedDiet.includes('연화식')) formPreferredDiet.value = '연화식 (Soft Diet)';
        else if (recommendedDiet.includes('무스식')) formPreferredDiet.value = '무스식 (Mousse Diet)';
        else if (recommendedDiet.includes('질환맞춤식')) formPreferredDiet.value = '질환맞춤식 (Therapeutic)';
        else if (recommendedDiet.includes('고령친화식')) formPreferredDiet.value = '고령친화식 (Active Senior)';
    });

    // Reset Quiz
    resetQuizBtn.addEventListener('click', () => {
        selectedChew = '';
        selectedDisease = 'none';
        
        chewButtons.forEach(b => b.classList.remove('selected'));
        diseaseButtons.forEach(b => b.classList.remove('selected'));
        diseaseButtons[0].classList.add('selected'); // default "None" selected

        quizResult.style.display = 'none';
        resultActions.style.display = 'none';
        
        quizFlow.style.display = 'block';
        runMatchBtn.style.display = 'block';
    });

    // ==========================================
    // 4. Delivery Tracker Simulation
    // ==========================================
    const trackerForm = document.getElementById('tracker-form');
    const trackingInput = document.getElementById('tracking-input');
    const trackerError = document.getElementById('tracker-error');
    const trackingResultBox = document.getElementById('tracking-result-box');

    const resTrackingNum = document.getElementById('res-tracking-number');
    const resTemp = document.getElementById('res-temp');
    const resStatusDesc = document.getElementById('res-status-desc');
    const resLocation = document.getElementById('res-location');
    const resEta = document.getElementById('res-eta');

    // Nodes
    const nodes = {
        COOKING: document.getElementById('node-cooking'),
        PACKING: document.getElementById('node-packing'),
        SHIPPED: document.getElementById('node-shipped'),
        DELIVERING: document.getElementById('node-delivering'),
        ARRIVED: document.getElementById('node-arrived')
    };

    const mockDeliveries = {
        'AZ-1004': {
            trackingNumber: 'AZ-1004',
            status: 'DELIVERING',
            temperature: 2.4,
            statusDesc: '전담 실버 헬퍼 신선 배송 중',
            lastLocation: '서울시 마포구 신수동 부근 (이동 중)',
            eta: '오늘 오후 3시 30분'
        },
        'AZ-2026': {
            trackingNumber: 'AZ-2026',
            status: 'ARRIVED',
            temperature: 2.1,
            statusDesc: '지정 장소 안전 배송 완료',
            lastLocation: '경기도 성남시 분당구 야탑동 (문 앞 배송 완료)',
            eta: '배송 완료 (오전 11시 15분)'
        },
        'AZ-7777': {
            trackingNumber: 'AZ-7777',
            status: 'COOKING',
            temperature: 3.0,
            statusDesc: '센트럴 키친 영양 설비 맞춤 조리 중',
            lastLocation: '아자미노 센트럴 키친 (조리 센터)',
            eta: '내일 오전 7시 (새벽배송 예정)'
        }
    };

    trackerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const code = trackingInput.value.trim().toUpperCase();
        
        trackerError.style.display = 'none';
        trackingResultBox.style.display = 'none';

        if (mockDeliveries[code]) {
            const data = mockDeliveries[code];
            
            // Populate text fields
            resTrackingNum.textContent = data.trackingNumber;
            resTemp.textContent = data.temperature;
            resStatusDesc.textContent = data.statusDesc;
            resLocation.textContent = data.lastLocation;
            resEta.textContent = data.eta;

            // Set timeline nodes active/completed status
            const stages = ['COOKING', 'PACKING', 'SHIPPED', 'DELIVERING', 'ARRIVED'];
            const currentIndex = stages.indexOf(data.status);

            stages.forEach((stage, idx) => {
                const node = nodes[stage];
                if (node) {
                    node.classList.remove('active', 'completed');
                    if (currentIndex === idx) {
                        node.classList.add('active');
                    } else if (currentIndex > idx) {
                        node.classList.add('completed');
                    }
                }
            });

            trackingResultBox.style.display = 'block';
        } else {
            trackerError.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> 운송장 번호를 찾을 수 없습니다. (테스트 번호: AZ-1004, AZ-2026, AZ-7777)';
            trackerError.style.display = 'block';
        }
    });

    // ==========================================
    // 5. Interactive Map Pin Tooltips
    // ==========================================
    const mapPins = document.querySelectorAll('.map-pin');
    const mapPopupBox = document.getElementById('map-popup-box');
    const popupCloseBtn = document.getElementById('popup-close-btn');
    const popupTitle = document.getElementById('popup-title');
    const popupDesc = document.getElementById('popup-desc');

    const pinDetails = {
        1: {
            title: '아자미노 센트럴 키친 (서울)',
            desc: 'HACCP 인증을 받은 아자미노 자체 중앙 주방입니다. 이곳에서 초연화/무스 가공과 영양 밸런스 패키징 작업이 정밀하게 시행됩니다.'
        },
        2: {
            title: '인천 친환경 농가 협동조합',
            desc: '어르신들이 믿고 드실 수 있는 농산물 공급원입니다. 무농약 쌀과 잎채소, 저자극 유기농 배추 등을 공급받아 건강을 유지합니다.'
        },
        3: {
            title: '경기 남부 물류 풀필먼트',
            desc: '온도 보전이 생명인 개호식을 배송하기 위해 최적화된 콜드체인 허브입니다. 특수 설계된 배송 차량에 실시간 온도계를 장착해 공급합니다.'
        },
        4: {
            title: '요코하마 R&D 실버푸드 연구소',
            desc: '실버푸드 강국인 일본 요코하마 실버 복지 시설과 제휴하여 연하 수준별 점도 표준 가이드라인 및 고령층 소화 생리학 기술을 자문받고 있습니다.'
        }
    };

    mapPins.forEach(pin => {
        pin.addEventListener('click', () => {
            const id = pin.getAttribute('data-id');
            if (pinDetails[id]) {
                popupTitle.textContent = pinDetails[id].title;
                popupDesc.textContent = pinDetails[id].desc;
                mapPopupBox.style.display = 'block';
            }
        });
    });

    popupCloseBtn.addEventListener('click', () => {
        mapPopupBox.style.display = 'none';
    });

    // ==========================================
    // 6. Contact Form Submission
    // ==========================================
    const consultForm = document.getElementById('consultation-form');
    const formSuccess = document.getElementById('form-success');

    consultForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simulating submission
        const submitBtn = consultForm.querySelector('.submit-btn');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = '접수 처리 중...';
        submitBtn.disabled = true;

        setTimeout(() => {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            formSuccess.style.display = 'block';
            
            // Reset fields
            consultForm.reset();
            
            // Auto hide success alert after 5 seconds
            setTimeout(() => {
                formSuccess.style.display = 'none';
            }, 6000);
        }, 1500);
    });

    // ==========================================
    // 7. Mobile Menu Hamburger toggle
    // ==========================================
    const menuToggle = document.getElementById('menu-toggle');
    const navBar = document.querySelector('.nav-bar');

    menuToggle.addEventListener('click', () => {
        if (navBar.style.display === 'flex') {
            navBar.style.display = 'none';
        } else {
            navBar.style.display = 'flex';
            navBar.style.styleFloat = 'none';
            navBar.style.position = 'absolute';
            navBar.style.top = '100%';
            navBar.style.left = '0';
            navBar.style.width = '100%';
            navBar.style.background = 'rgba(18,20,19,0.95)';
            navBar.style.borderBottom = '1px solid var(--color-border)';
            navBar.style.padding = '1.5rem';
            
            const menuList = navBar.querySelector('.nav-menu');
            menuList.style.flexDirection = 'column';
            menuList.style.gap = '1.2rem';
        }
    });

    // ==========================================
    // GSAP Scroll Reveal Text Animation
    // ==========================================
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
        ScrollTrigger.refresh();
        
        const revealTexts = gsap.utils.toArray('.reveal-text');
        revealTexts.forEach((text) => {
            gsap.to(text, {
                backgroundSize: '100% 100%',
                ease: 'none',
                scrollTrigger: {
                    trigger: text,
                    start: 'top 80%',
                    end: 'bottom 50%',
                    scrub: true,
                }
            });
        });
    }

});
