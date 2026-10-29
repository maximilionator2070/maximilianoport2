// p5.js Self Portrait

let skinColor = "#72A83E";
let hairColor = "#241812";
let shirtColor = "#315C8C";
let backgroundColor = "#D9EAF2";
let hazelColor = "#8A6A32";

function setup() {
  createCanvas(600, 600);
  angleMode(DEGREES);
  noStroke();
}

function draw() {
  background(backgroundColor);

  // Neck — thicker and placed behind the head
  fill(skinColor);
  rect(202, 370, 96, 120);

  // Shirt
  fill(shirtColor);
  ellipse(250, 570, 300, 190);

  // Ears
  fill(skinColor);
  ellipse(157, 280, 45, 75);
  ellipse(343, 280, 45, 75);

  // Shorter head with a sharper jawline
  fill(skinColor);
  beginShape();
  vertex(170, 220);
  bezierVertex(170, 160, 205, 135, 250, 135);
  bezierVertex(295, 135, 330, 160, 330, 220);
  bezierVertex(330, 315, 305, 365, 270, 395);
  bezierVertex(260, 405, 240, 405, 230, 395);
  bezierVertex(195, 365, 170, 315, 170, 220);
  endShape(CLOSE);

  // Hair
  fill(hairColor);
  arc(250, 175, 225, 170, 180, 360);

  // Shorter sideburns
  rect(140, 175, 35, 95);
  rect(325, 175, 35, 95);

  // Hair fringe
  triangle(165, 185, 210, 120, 225, 200);
  triangle(210, 145, 270, 105, 275, 200);
  triangle(265, 135, 335, 165, 315, 205);

  // Eyebrows angled slightly downward
  stroke(hairColor);
  strokeWeight(8);
  line(188, 254, 225, 261);
  line(275, 261, 312, 254);

  // Eyes
  noStroke();
  fill("white");
  ellipse(208, 280, 42, 25);
  ellipse(292, 280, 42, 25);

  // Hazel pupils
  fill(hazelColor);
  ellipse(208, 280, 14, 18);
  ellipse(292, 280, 14, 18);

  // Nose
  stroke("#47752D");
  strokeWeight(4);
  noFill();
  arc(250, 285, 35, 45, 0, 180);

  // Bigger mouth
  noStroke();
  fill("#32141A");
  ellipse(250, 347, 100, 75);

  // Long tongue
  fill("#D95763");
  beginShape();
  vertex(232, 350);
  bezierVertex(235, 370, 238, 395, 250, 415);
  bezierVertex(262, 395, 265, 370, 268, 350);
  bezierVertex(260, 360, 240, 360, 232, 350);
  endShape(CLOSE);

  // Sharp upper teeth
  fill("#FFF4D6");
  triangle(208, 320, 220, 350, 232, 320);
  triangle(230, 318, 242, 348, 254, 318);
  triangle(252, 318, 264, 348, 276, 318);
  triangle(274, 320, 286, 350, 298, 320);

  // Sharp lower teeth
  triangle(214, 374, 226, 347, 238, 374);
  triangle(238, 378, 250, 350, 262, 378);
  triangle(262, 374, 274, 347, 286, 374);

// Long tongue
  fill("#D95763");
  beginShape();
  vertex(232, 350);
  bezierVertex(235, 370, 238, 395, 250, 415);
  bezierVertex(262, 395, 265, 370, 268, 350);
  bezierVertex(260, 360, 240, 360, 232, 350);
  endShape(CLOSE);
  
  // Shirt collar
  fill("#24486D");
  triangle(202, 465, 250, 520, 298, 465);
}
