let x, y, d, d2, r, g, b, xDir, yDir, speed, angle;

function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(700, 700);

  x = random(width);
  y = random(height);
  d = random(20,50);
  d2 = 200;

  xDir = random(-1,1);
  yDir = random(-1,1);

  speed = 30;

  r = 0;
  g = 0;
  b = 0;

  angle = 0;

}

function draw() {
  background(0,0,0,70);

  push();

  translate(350,350);
  rotate(angle);

  fill(1,255,226);
  noStroke();
  triangle(0,0,0,-350,-350,0);

  fill(1,255,226);
  noStroke();
  triangle(0,0,0,350,350,0);

  angle += 0.02;

  pop();

  push();

  translate(350,350);
  rotate(angle);

  fill(253,244,109);
  noStroke();
  triangle(0,0,0,350,-350,0);

  fill(253,244,109);
  noStroke();
  triangle(0,0,0,-350,350,0);

  angle += 0.02;

  pop();

  push();
 
  translate(350,350);
  noStroke();
  fill(0);
  circle(0,0,100);

 
  
  pop();

  r = random(10,255);
  g = random(10,255);
  b = random(30,31);
  
for(let i=0;i<5;i++){
  fill(r,g,b);
  noStroke();
  circle(x+50*i,y+50*i,d);
}
 

  if ((x > width)||(x < 0))
  {
    xDir = -xDir;
    fill(252,206,211);
    circle(x,y,d2);
  }

  if((y > height)||(y < 0))
  {
    yDir = -yDir;
    fill(252,206,211);
    circle(x,y,d2);
  }

  x += xDir*speed;
  y += yDir*speed;

}
