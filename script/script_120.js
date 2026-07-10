const hammer = document.querySelector('.hammer');
document.addEventListener('mousemove', (e) => {
  // e.pageX (문서기준) , e.offsetX(요소기준), e.clientX(브라우저 화면,뷰포트 기준)
  hammer.style.left = e.clientX + 'px';
  hammer.style.top = `${e.clientY}px`;
});
document.addEventListener('mousedown', ()=> {
  hammer.style.transform = 'rotate(-90deg)';
});
document.addEventListener('mouseup', ()=> {
  hammer.style.transform = 'rotate(-45deg)';
});
hammer.style.display = 'none';
const countDownDisplay = document.querySelector('.countdown');
let startCountdown = 6;
/* 5-> 4-> 3-> 2-> 1-> 0-> 'game start'-> '게임시작코드'   setInterval활용  */
const startCount = () => {
  startCountdown--;
  countDownDisplay.innerHTML = startCountdown;      
  if( startCountdown === -1 ){
    countDownDisplay.innerHTML = '게임 시작';
  }
  if( startCountdown < -1 ){
    clearInterval( gameBegin );
    startGame();//countDownDisplay.innerHTML = 'GAME REAL CODE ...';
  }
}
startCount();
let gameBegin = setInterval( startCount, 1000 );

let playTime = 120;
let gameScore = 0;
let nameNum;  // .m(1~9)  이름 정의 랜덤 변수
let clickable = false;  //1번 클릭반응( 연속클릭 방지 ) 상태변수
let timer;     // play시간 카운트다운 타이머
let targetTimer; // 랜덤 등장 타이밍

const timeArea = document.querySelector('.time_section>.time');
const scoreArea = document.querySelector('.score_section>.score');
const playStage = document.querySelector('.play_area');
const resultStage = document.querySelector('.end');

const startGame = () => {
  hammer.style.display = 'block';
  countDownDisplay.style.display = 'none';
  document.body.style.cursor = 'none';
  scoreArea.textContent = gameScore;
  timer = setInterval( countDown, 1000 ); //timer 카운트다운
  targetTimer = setInterval( randomTarget, 1000 ); //targetTimer 랜덤 실행
}

const countDown = () => {
  timeArea.innerHTML = playTime;
  playTime--;
  if( playTime<0 ){
    clearInterval(timer);
    clearInterval(targetTimer);
    playStage.style.display = 'none';
    resultStage.style.display = 'flex';
    document.querySelector('.end .score').textContent = gameScore;

    let resultText="";

    if (gameScore >= 61){
      resultText = "축하합니다.<br>카미카제 계획을 완벽히 뒤집었습니다.";
    }else if(gameScore >= 41){
      resultText = "유일형을 도와<br>카미카제 계획을 미국에 알렸습니다.";
    }else if(gameScore >= 21){
      resultText = "유일형이 카미카제를 막는 동안<br>황만용과 함께 유일제약을 일궜습니다.";
    }else if (gameScore >=1){
      resultText = "당신은 마약성 진통제를 전달하는<br>야스오를 막았습니다.";
    } else if (gameScore === 0){
      resultText = "당신은 모든 것들을 방관했습니다.";
    } else if (gameScore >= -10){
      resultText = "당신은 카미카제 계획을 도왔습니다.<br>그것이 실수인지, 의도인지는 중요하지 않습니다.";
    } else if (gameScore >= -20){
      resultText = "곤도에게서<br>'야스오가 네 놈 정도만 됐어도'<br>이라는 말을 들었습니다."
    } else {
      resultText = "보아라, 대일본제국의 영광을 위하여.<br>신의 바람을 일으켜라.";
    }
    document.querySelector('.endMsg').innerHTML=resultText;

    hammer.style.display = 'none';
    document.body.style.cursor = 'default';
  }
}
const randomTarget = () => {
  nameNum = Math.ceil( Math.random()*12 ); //1~9 정수 랜덤  ---  Math.floor(Math.random()*9) + 1
  // imgNum = Math.ceil(Math.random()*5);
  // const target = document.querySelector(`.m${nameNum} .n${imgNum}`);
  // target.style.display = 'block';
  // clickable = true;
  // setTimeout(()=>{  
  //   target.style.display='none';
  //   clickable=false;  
  // }, 700);
  const chance = Math.random();
  let imgNum;

  if(chance < 0.55){
    imgNum = Math.random() < 0.5 ? 1:3;
  } else if (chance < 0.95){
    imgNum = Math.random() < 0.5 ? 2:4;
  }else{
    imgNum=5;
  }

  const target = document.querySelector(`.m${nameNum} .n${imgNum}`);
  target.style.display = 'block';
  clickable = true;

  setTimeout(()=>{
    target.style.display='none';
    clickable=false;
  }, 700);
}
document.querySelectorAll('.tables>.n1').forEach((img) => {
  const originalSrc = img.src;
  img.addEventListener('mousedown', ()=>{
    if( clickable ){
      gameScore += 2;
      scoreArea.innerHTML = gameScore;
      img.src = 'images/gondo_hit.png'
      clickable = false;  // 연속클릭 방지 효과
      setTimeout(() => {
        img.src = originalSrc;
      }, 500);
    }
  })
});
document.querySelectorAll('.tables>.n3').forEach((img) => {
  const originalSrc = img.src;
  img.addEventListener('mousedown', ()=>{
    if( clickable ){
      gameScore++;
      scoreArea.innerHTML = gameScore;
      img.src = 'images/Yasuo_hit.png'
      clickable = false;  // 연속클릭 방지 효과
      setTimeout(() => {
        img.src = originalSrc;
      }, 500);
    }
  })
});
document.querySelectorAll('.tables>.n2').forEach((img) => {
  const originalSrc = img.src;
  img.addEventListener('mousedown', ()=>{
    if( clickable ){
      gameScore--;
      scoreArea.innerHTML = gameScore;
      img.src = 'images/manyoung_hit.png'
      clickable = false;  // 연속클릭 방지 효과
      setTimeout(() => {
        img.src = originalSrc;
      }, 500);
    }
  })
});
document.querySelectorAll('.tables>.n4').forEach((img) => {
  const originalSrc = img.src;
  img.addEventListener('mousedown', ()=>{
    if( clickable ){
      gameScore -= 2;
      scoreArea.innerHTML = gameScore;
      img.src = 'images/Ilhyeung_hit.png'
      clickable = false;  // 연속클릭 방지 효과
      setTimeout(() => {
        img.src = originalSrc;
      }, 500);
    }
  })
});
document.querySelectorAll('.tables>.n5').forEach((img) => {
  const originalSrc = img.src;
  img.addEventListener('mousedown', ()=>{
    if( clickable ){
      gameScore -= 5;
      scoreArea.innerHTML = gameScore;
      clickable = false;  // 연속클릭 방지 효과
      setTimeout(() => {
        img.src = originalSrc;
      }, 500);
    }
  })
});

document.querySelector('.end .again').addEventListener('click', ()=>{
  //모든 변수, 요소의 상태 초기화 선언
  window.location.reload();  //문서 새로 고침
});