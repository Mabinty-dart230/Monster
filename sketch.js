let rotationleft=10;
let rotationright=-20;

function setup() {
  createCanvas(400, 600);
}

function draw() {
  background(220);
  
  // Body
  strokeWeight(2)
  fill(10, 206, 245);
  ellipse(200,320,300);
  
  //mouth
  fill(250, 209, 2);
  ellipse(200,380,100);
  
  
  fill(10, 206, 245);
  strokeWeight(0)
  rect(145,326,110,46)
  
  //right eye
  fill(245,10, 163);
  ellipse(240,288,80);
  
  //inside eyes
  fill(245, 245, 245)
  ellipse(240,275,30)
  
  //left eyes
  fill(245, 10, 163);
  ellipse(146,289,60);
  //inside eyes
  fill(245, 245, 245)
  ellipse(143,280,20)
  
  //left eyebrows
  fill(16, 232, 74);
  push();
  translate(160,240);
  rotate(radians(rotationleft));
  rect(-50,-3,60,10);
  
  rotationleft=rotationleft+1;
  if (rotationleft>37)
    rotationleft=10;
  
  pop();
  
  //right eyebrows
  push();
  translate(210,249)
  rotate(radians(rotationright))
  rect(-0,-12,60,10);
  
  rotationright=rotationright-1;
  if (rotationright <-37)
    rotationright=-20;
  
  pop();

  //ears
  //(x1,y1,x2,y2)
 fill(0);
  triangle(110,199,150,180,120,120)
  triangle (283,199,244,180,270,120)
  

  
  
  
  
  
  
  
  
  
  
  
  
  
  strokeWeight(1)
  //drawGrid()
}






















function drawGrid() {
  textSize(10);
  stroke(200);
  fill(120);
  for (let x = -width; x < width; x += 40) {
    line(x, -height, x, height);
    text(x, x + 1, 12);
  }
  for (let y = -height; y < height; y += 40) {
    line(-width, y, width, y);
    fill(255, 100, 0);
    text(y, 1, y + 12);
  }
}
