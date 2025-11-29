//초기상태
let programState = 'idle'

//공 상태
let isBallActive = false;

//공방향
let ballDirection = 'forward' ; 

let ballX;
let ballY; 
let ballSize = 30; // 크기

//캔버스
function setup() {
  createCanvas(600, 400);
}

//몸 뼈대
function draw(){
  background("#77BEF0");
  
  //머리카락
  noStroke();
  fill(0);
  ellipse(300, 170, 220, 260);
  ellipse(220, 250, 80, 120);
  ellipse(380, 250, 80, 120);
  // 목
  noStroke();
  fill("#F0D2C3");
  rect(265, 240, 70, 50); 
  //얼굴 형
  fill("#FFE8DB");
  noStroke();
  ellipse(300, 150, 180, 210); 
  //앞머리
  fill(0);
  arc(300, 120, 180, 150, PI, TWO_PI)
  //귀
  fill("#FFE8DB");
  arc(210, 150, 40, 60, HALF_PI, -HALF_PI, OPEN);
  arc(390, 150, 40, 60, -HALF_PI, HALF_PI, OPEN);
  // 옆머리 (곡선)
  noFill();
  stroke(0);
  strokeWeight(6);
  bezier(230, 120, 200, 160, 210, 220, 240, 280);
  bezier(370, 120, 400, 160, 390, 220, 360, 280);
  bezier(210, 120, 200, 150, 200, 180, 220, 210);
  bezier(390, 120, 400, 150, 400, 180, 380, 210);
  // 몸통
  fill(0);
  rect(180, 290, 250, 140, 40);
  // 안에 입은 흰색 상의
  fill(255)
  noStroke()
  triangle(264, 285, 336, 285, 300, 340);
  // 지퍼
  stroke(30);
  strokeWeight(3);
  line(300, 340, 300, 430); 
  // 팔
  noStroke();
  fill(0);
  rect(160, 290, 50, 140, 20);
  rect(400, 290, 50, 140, 20);
  // 아디다스 줄
  stroke(255);
  strokeWeight(5);
  noFill();
  curve(160, 280, 170, 290, 170, 410, 180, 420);
  curve(160, 280, 180, 290, 180, 410, 190, 420);
  curve(160, 280, 190, 290, 190, 410, 200, 420);
  curve(400, 280, 410, 290, 410, 410, 420, 420);
  curve(400, 280, 420, 290, 420, 410, 430, 420);
  curve(400, 280, 430, 290, 430, 410, 440, 420);
  // 코
  stroke(80, 50, 30);
  strokeWeight(2);
  line(300, 170, 290, 200); 
  // 볼터치
  noStroke();
  fill("#FFD5D5");
  ellipse(250, 180, 40, 25);
  ellipse(350, 180, 40, 25);
  // 목걸이
  noFill();
  stroke(230);
  strokeWeight(2);
  line(265, 285, 300, 315);
  line(335, 285, 300, 315);
  line(300, 315, 300, 325);
  
  // 초기, 공 표정
  if (programState === 'idle' || programState === 'ballAnimation'){
    // 웃는 표정
    noFill();
    stroke(0);
    strokeWeight(4);
    arc(260, 160, 40, 20, PI, TWO_PI); // 왼쪽 눈
    arc(340, 160, 40, 20, PI, TWO_PI); // 오른쪽 눈
    line(240, 130, 280, 135); // 왼쪽 눈썹
    line(320, 135, 360, 130); // 오른쪽 눈썹
    fill(200, 50, 80);
    noStroke();
    strokeWeight(4);
    arc(300, 210, 80, 50, 0, PI); // 입
    // 보조개
    noFill();
    stroke(120, 80, 80);
    strokeWeight(2);
    curve(345, 205, 350, 205, 360, 210, 370, 215);
    
    
  } else if (programState === 'interaction'){
    // 오른쪽 눈만 우는 표정, 필터
    noFill();
    stroke(0);
    strokeWeight(4);
    arc(260, 160, 40, 20, PI, TWO_PI); // 왼쪽 눈 
    arc(340, 155, 40, 20, 0, PI);      // 오른쪽 눈 (우는 모양)
    line(240, 130, 280, 135); // 왼쪽 눈썹
    line(320, 130, 360, 135); // 오른쪽 눈썹
    
    // 입 반반
    fill(200, 50, 80);
    noStroke();
    strokeWeight(4);
    arc(300, 210, 80, 50, PI*0.5, PI); //웃기
    //울기
    stroke(0);
    strokeWeight(4);
    line(300, 220, 340, 220);
    
    //눈물
    fill(100, 150, 255, 180);
    noStroke();
    ellipse(340, 175, 10, 15);
    ellipse(350, 190, 8, 12);
    ellipse(335, 200, 7, 10);
    
    //마우스 인터렉션 배경
    let middleX = width / 2;
    fill(0, 225);
    noStroke();
    if (mouseX < middleX) {
      rect(middleX, 0, middleX, height);
    } else {
      rect(0, 0, middleX, height);
    }
  }
  
  // 공 나가고
  if (programState === 'ballAnimation') {
    //전진
    if (ballDirection === 'forward') {
      ballX += 5;
      ballY += 1.3;
      // 얼굴 도달시 방향 바꿈
      if (ballX >= 250) {
        ballDirection = 'backward'; 
      }
    } else { 
      ballX -= 5;
      ballY -= 1.3;
      // 화면 나갔는지 확인
      if (ballX < -50) {
        isBallActive = false;
        //다음 State
        programState = 'interaction' 
      }
    }
    
    // 공
    fill(255, 0, 0);
    noStroke();
    ellipse(ballX, ballY, ballSize, ballSize);
  }
  
} 

function keyPressed() {
  if (programState === 'idle') {
    // 공 나오기 시작
    isBallActive = true;
    ballDirection = 'forward'; 
    
    // 공 출발점
    ballX = -50;
    ballY = 100;
    programState = 'ballAnimation';
  }
  
  //save
  if (key === 's'){
    saveGif ('움직이는 캐리커쳐.gif',10);
  }
}
