// ==========================================
// 1. 다크 모드 전환 스위치 (6일차 완성 기능 유지)
// ==========================================
const bodyEl = document.querySelector('body');
const themeBtn = document.querySelector('#theme-toggle-btn');

if (themeBtn) {
    themeBtn.addEventListener('click', () => {
        bodyEl.classList.toggle('dark-mode');

        if (bodyEl.classList.contains('dark-mode')) {
            themeBtn.textContent = "☀️ 라이트 모드";
        } else {
            themeBtn.textContent = "🌙 다크 모드";
        }
    });
}

// ==========================================
// 2. 프로젝트 상세 모달 팝업 열기 / 닫기 (6일차 완성 기능 유지)
// ==========================================
const openModalBtn = document.querySelector('#open-modal-btn');
const closeModalBtn = document.querySelector('#close-modal-btn');
const projectModal = document.querySelector('#project-modal');

if (openModalBtn && projectModal) {
    openModalBtn.addEventListener('click', () => {
        projectModal.classList.remove('hidden');
    });
}

if (closeModalBtn && projectModal) {
    closeModalBtn.addEventListener('click', () => {
        projectModal.classList.add('hidden');
    });
}

// ==========================================
// 3. 문의하기 폼 실전 유효성 검사 & 실시간 피드백 UI
// ==========================================
const contactForm = document.querySelector('#contact-form');
const nameInput = document.querySelector('#visitor-name');
const emailInput = document.querySelector('#visitor-email');
const msgInput = document.querySelector('#visitor-msg');

// 입력창 바로 아래에 위치한 빨간색 에러 메시지 출력 공간 선택
const nameError = document.querySelector('#name-error');
const emailError = document.querySelector('#email-error');
const msgError = document.querySelector('#msg-error');

// 이메일 형식 판별용 정규표현식 (아이디@도메인.확장자)
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
        // 1. 페이지 새로고침 기본 동작 차단
        event.preventDefault();

        // 2. 이전에 떠 있던 에러 메시지 깨끗하게 초기화
        nameError.textContent = "";
        emailError.textContent = "";
        msgError.textContent = "";

        // 3. 사용자 입력값 추출 및 앞뒤 공백 제거
        const nameValue = nameInput.value.trim();
        const emailValue = emailInput.value.trim();
        const msgValue = msgInput.value.trim();

        // 4. 전체 통과 여부를 기록할 깃발(Flag) 변수 (처음엔 true로 시작)
        let isValid = true;

        // [검증 ①] 이름 검사 (빈칸 또는 2글자 미만 체크)
        if (nameValue === "") {
            nameError.textContent = "⚠️ 이름을 반드시 입력해 주세요.";
            nameInput.focus();
            isValid = false;
        } else if (nameValue.length < 2) {
            nameError.textContent = "⚠️ 이름은 최소 2글자 이상 입력해 주세요.";
            nameInput.focus();
            isValid = false;
        }

        // [검증 ②] 이메일 검사 (빈칸 또는 이메일 형식 불일치 체크)
        if (emailValue === "") {
            emailError.textContent = "⚠️ 이메일 주소를 입력해 주세요.";
            if (isValid) emailInput.focus(); // 앞에서 이미 에러가 났다면 첫 에러 칸에 커서 유지
            isValid = false;
        } else if (!emailRegex.test(emailValue)) {
            emailError.textContent = "⚠️ 올바른 이메일 형식이 아닙니다. (예: hong@email.com)";
            if (isValid) emailInput.focus();
            isValid = false;
        }

        // [검증 ③] 문의 내용 검사 (빈칸 또는 10글자 미만 체크)
        if (msgValue === "") {
            msgError.textContent = "⚠️ 문의하실 내용을 입력해 주세요.";
            if (isValid) msgInput.focus();
            isValid = false;
        } else if (msgValue.length < 10) {
            msgError.textContent = `⚠️ 문의 내용은 최소 10글자 이상 작성해 주세요. (현재 ${msgValue.length}자)`;
            if (isValid) msgInput.focus();
            isValid = false;
        }

        // [최종 판정] 3가지 검사를 모두 통과(isValid === true)했을 때만 접수 완료!
        if (isValid) {
            alert(`✅ 감사합니다, ${nameValue}님!\n입력하신 이메일(${emailValue})로 빠른 시일 내에 답변드리겠습니다.`);
            contactForm.reset(); // 입력창 전체 비우기
        }
    });
}












