//오징어 
let squidBaseX = 120
let squidBaseY = 110

function setup() {
  createCanvas(600, 400)}

function draw(){
  background("#8ADCFF") //뒤에 색
  //바닥
  fill("#EDA012")
  noStroke()
  square(0, 300, 600);
  
  //약간의 자갈 돌
  fill(150)
  arc(50, 320, 100, 200, PI, TWO_PI)
  fill(190)
  arc(110, 330, 80, 150, PI, TWO_PI)
  
  //산호초 만들거임
  fill("#126429")
  quad(350, 280, 370, 240, 390, 280, 370, 320)
  quad(350, 240, 370, 200, 390, 240, 370, 280)
  quad(350, 200, 370, 160, 390, 200, 370, 240)
  
  fill("#1FB249")
  quad(315, 300, 330, 280, 345, 300, 330, 320)
  quad(315, 280, 330, 260, 345, 280, 330, 300)
  quad(315, 260, 330, 240, 345, 260, 330, 280)
  quad(315, 240, 330, 220, 345, 240, 330, 260)
  
  //물고기 만들거임
  fill("#F54927")
  ellipse(290, 150, 130, 50)
  triangle(355,150, 375, 200, 375, 100 )
  
  fill(0)
  circle(250, 140, 8)
  
  fill(0)
  rect(230, 148, 33, 25)
  
  fill("#E7180B")
  rect(230, 155, 5,200 )
  fill("#FE7F01")
  rect(235, 155, 5, 200)
  fill("#FFDF20")
  rect(240, 155, 5, 200)
  fill("#208334")
  rect(245, 155, 5, 200)
  fill("#113DC0")
  rect(250, 155, 5, 200)
  fill("#5E059E")
  rect(255, 155, 5, 200)
  
  //오징어
  let squidX_offset = sin(frameCount * 0.03) * 5
  let squidY_offset = cos(frameCount * 0.03) * 8
  
  let currentSquidX = squidBaseX + squidX_offset
  let currentSquidY = squidBaseY + squidY_offset
  
  noStroke()
  
 triangle(currentSquidX, currentSquidY - 70, currentSquidX + 40, currentSquidY - 30, currentSquidX - 40, currentSquidY - 30)
  quad(currentSquidX - 20, currentSquidY - 30, currentSquidX + 20, currentSquidY - 30, currentSquidX + 40, currentSquidY + 30, currentSquidX - 40, currentSquidY + 30)
  
  let legY = currentSquidY + 30
  let legTipY = currentSquidY + 70
  
  triangle(currentSquidX - 40, legY, currentSquidX - 32, legY, currentSquidX - 50, legTipY)
  triangle(currentSquidX - 32, legY, currentSquidX - 24, legY, currentSquidX - 42, legTipY)
  triangle(currentSquidX - 24, legY, currentSquidX - 16, legY, currentSquidX - 34, legTipY)
  triangle(currentSquidX - 16, legY, currentSquidX - 7, legY, currentSquidX - 16, legTipY + 1)
  triangle(currentSquidX - 7, legY, currentSquidX + 1, legY, currentSquidX - 8, legTipY + 5)
  triangle(currentSquidX + 1, legY, currentSquidX + 9, legY, currentSquidX + 1, legTipY + 9)
  triangle(currentSquidX + 9, legY, currentSquidX + 17, legY, currentSquidX + 12, legTipY + 6)
  triangle(currentSquidX + 17, legY, currentSquidX + 25, legY, currentSquidX + 19, legTipY + 8)
  triangle(currentSquidX + 25, legY, currentSquidX + 33, legY, currentSquidX + 26, legTipY + 8)
  triangle(currentSquidX + 33, legY, currentSquidX + 40, legY, currentSquidX + 34, legTipY + 10)
  
  fill(240)
  circle(currentSquidX - 12, currentSquidY - 20, 20)
  circle(currentSquidX + 12, currentSquidY - 20, 20)
  
  fill(0)
  circle(currentSquidX - 8, currentSquidY - 15, 15)
  circle(currentSquidX + 16, currentSquidY - 15, 15)
  
  stroke(0)
  strokeWeight(1)
  fill(255, 0, 0)
  rect(currentSquidX - 15, currentSquidY - 2, 30, 50)
  
  ///토 옆 별
  noStroke()
  let starSize = map(sin(frameCount * 0.1), -1, 1, 6, 14)
  let halfSize = starSize / 2
  
  fill(255, 255, 0)
  
  quad( 210, 200, 210 + halfSize, 200 + halfSize, 210 + starSize, 200, 210 + halfSize, 200 - halfSize)
  quad( 265, 220, 265 + halfSize, 220 - halfSize, 265 + starSize, 220, 265 + halfSize, 220 + halfSize)
  quad( 210, 240, 210 + halfSize, 240 + halfSize, 210 + starSize, 240, 210 + halfSize, 240 - halfSize)
  quad( 265, 260, 265 + halfSize, 260 - halfSize, 265 + starSize, 260, 265 + halfSize, 260 + halfSize)
  quad( 210, 280, 210 + halfSize, 280 + halfSize, 210 + starSize, 280, 210 + halfSize, 280 - halfSize)
  
  //햇살
  fill(255, 255, 255, 28)
  triangle(600, 0, 440, 0, 600, 260)
  triangle(600, 0, 370, 0 , 600, 340)
  triangle(600, 0, 300, 0, 600, 380)
  
  //무지개 웅덩이
  fill("#E7180B")
  ellipse(245, 380, 120, 26)
  fill("#FFDF20")
  ellipse(252, 388, 100, 20)
  fill("#113DC0")
  ellipse(238, 392, 80, 16)
  
  //거북이
  
  let strokeThickness = map(sin(frameCount * 0.15), -1, 1, 0, 10)
  let strokeAlpha = map(strokeThickness, 0, 10, 100, 260)
  
  stroke(225,225,0, strokeAlpha)
  strokeWeight(strokeThickness)
  
  let turtleY = 320
  
  fill("#2f9e44")
  rect(500, 290, 50, 25, 20)
  fill("#2b8a3e")
  arc(470, 320, 90, 100, PI, TWO_PI)
  
  noStroke()
  fill("#2f9e44")
  arc(440, 320 , 15, 45, 0, PI, OPEN)
  arc(500, 320 , 15, 45, 0, PI, OPEN)
  fill(0)
  stroke(0)
  strokeWeight(3)
  line(531, 298, 539, 306)
  line(539, 298, 531, 306)
  
  // 해파리
  noStroke()
  fill("#fcc2d7")
  arc(500, 130, 110, 130, PI, TWO_PI)
  fill("#ffdeeb")
  arc(456, 130, 15, 130, 0, PI)
  arc(486, 130, 15, 130, 0, PI)
  arc(516, 130, 15, 130, 0, PI)
  arc(546, 130, 15, 130, 0, PI)
  
  stroke(255, 255, 0)
  strokeWeight(5)

  line(456, 195, 468, 212)
  line(468, 212, 450, 232)
  line(450, 232, 465, 256)
  line(465, 256, 452, 280)

// 왼쪽-중앙 x=486
  line(486, 195, 500, 212)
  line(500, 212, 482, 230)
  line(482, 230, 495, 254)
  line(495, 254, 480, 280)

// 오른쪽-중앙 x=516
  line(516, 195, 506, 215)
  line(506, 215, 520, 233)
  line(520, 233, 500, 255)
  line(500, 255, 490, 280)

// 오른쪽 x=546
line(546, 195, 536, 218)
line(536, 218, 548, 236)
line(548, 236, 522, 258)
line(522, 258, 505, 280)}

  //저장
function keyPressed(){
  if (key=='s'){
    saveGif('움직이는 추상화.gif',10)
  }
  }
  


