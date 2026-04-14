/* ============================
   네비게이션 스크롤 동작
   ============================ */

// 네비게이션 링크 클릭 시 부드러운 스크롤
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// 페이지 스크롤 시 활성 네비게이션 업데이트
window.addEventListener('scroll', () => {
    let current = '';
    
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

/* ============================
   폼 제출 처리
   ============================ */

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // 입력 필드 값 가져오기
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        // 폼 검증
        if (name.trim() === '' || email.trim() === '' || message.trim() === '') {
            showAlert('모든 필드를 입력해주세요.', 'error');
            return;
        }
        
        if (!validateEmail(email)) {
            showAlert('유효한 이메일 주소를 입력해주세요.', 'error');
            return;
        }
        
        // 폼 데이터 처리
        const formData = {
            name: name,
            email: email,
            message: message,
            timestamp: new Date().toLocaleString('ko-KR')
        };
        
        // 로컬 스토리지에 저장 (데모용)
        let messages = JSON.parse(localStorage.getItem('contact-messages')) || [];
        messages.push(formData);
        localStorage.setItem('contact-messages', JSON.stringify(messages));
        
        // 성공 알림
        showAlert('메시지가 성공적으로 전송되었습니다! 감사합니다.', 'success');
        
        // 폼 초기화
        contactForm.reset();
        
        // 콘솔에 로그 출력 (개발자 확인용)
        console.log('전송된 메시지:', formData);
    });
}

/* ============================
   유틸리티 함수
   ============================ */

// 이메일 검증 함수
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// 알림 표시 함수
function showAlert(message, type) {
    // 알림 요소 생성
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.textContent = message;
    
    // 스타일 적용
    Object.assign(alertDiv.style, {
        position: 'fixed',
        top: '30px',
        right: '30px',
        padding: '15px 20px',
        borderRadius: '8px',
        fontSize: '14px',
        fontWeight: '600',
        zIndex: '10000',
        animation: 'slideIn 0.3s ease',
        minWidth: '300px',
        textAlign: 'center'
    });
    
    // 타입에 따른 배경색 설정
    if (type === 'success') {
        alertDiv.style.backgroundColor = '#4CAF50';
        alertDiv.style.color = '#fff';
    } else if (type === 'error') {
        alertDiv.style.backgroundColor = '#f44336';
        alertDiv.style.color = '#fff';
    }
    
    // DOM에 추가
    document.body.appendChild(alertDiv);
    
    // 3초 후 제거
    setTimeout(() => {
        alertDiv.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            alertDiv.remove();
        }, 300);
    }, 3000);
}

/* ============================
   프로젝트 카드 상호작용
   ============================ */

const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translate(0, -10px)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translate(0, 0)';
    });
});

/* ============================
   페이지 로드 효과
   ============================ */

window.addEventListener('load', () => {
    // 프로젝트 카드에 순차적 애니메이션 적용
    projectCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.animation = `fadeInUp 0.6s ease forwards`;
        card.style.animationDelay = `${index * 0.1}s`;
    });
    
    console.log('포트폴리오 웹사이트가 로드되었습니다!');
});

/* ============================
   동적 콘텐츠 함수
   ============================ */

// 저장된 메시지 확인 함수
function viewSavedMessages() {
    const messages = JSON.parse(localStorage.getItem('contact-messages')) || [];
    
    if (messages.length === 0) {
        console.log('저장된 메시지가 없습니다.');
        return;
    }
    
    console.log(`총 ${messages.length}개의 메시지가 저장되었습니다:`);
    messages.forEach((msg, index) => {
        console.log(`\n메시지 ${index + 1}:`);
        console.log(`- 이름: ${msg.name}`);
        console.log(`- 이메일: ${msg.email}`);
        console.log(`- 메시지: ${msg.message}`);
        console.log(`- 시간: ${msg.timestamp}`);
    });
}

// 저장된 메시지 삭제 함수
function clearSavedMessages() {
    localStorage.removeItem('contact-messages');
    console.log('저장된 모든 메시지가 삭제되었습니다.');
}

/* ============================
   스크롤 애니메이션 (Intersection Observer)
   ============================ */

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// 섹션 요소들에 옵저버 적용
document.querySelectorAll('.section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'all 0.6s ease';
    observer.observe(section);
});

/* ============================
   개발자 도구 팁
   ============================ */

console.log('%c🎉 포트폴리오 웹사이트에 오신 것을 환영합니다!', 'color: #667eea; font-size: 16px; font-weight: bold;');
console.log('%c팁: 브라우저 콘솔에서 다음 명령어를 사용할 수 있습니다:', 'color: #764ba2; font-size: 14px;');
console.log('%cviewSavedMessages() - 저장된 메시지 보기', 'color: #4CAF50; font-size: 12px;');
console.log('%cclearSavedMessages() - 저장된 메시지 삭제', 'color: #f44336; font-size: 12px;');
