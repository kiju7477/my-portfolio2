// 다크 모드 버튼 요소를 가져와요.
const darkModeBtn = document.querySelector("#dark-mode-btn");

const copyEmailBtn = document.querySelector("#copy-email-btn");

// 버튼을 클릭하면 실행할 이벤트 리스너를 등록해요.
darkModeBtn.addEventListener("click", () => {

  // body에 dark-mode 클래스가 있는지 확인하고 추가하거나 제거해요.
  document.body.classList.toggle("dark-mode");

});

// 이메일 복사하기 버튼 요소를 가져와요.


// 버튼을 클릭하면 실행할 이벤트 리스너를 등록해요.
copyEmailBtn.addEventListener("click", () => {

  // 이메일 복사 완료 안내창을 보여줘요.
  alert("이메일 주소가 클립보드에 복사되었습니다!");

});









