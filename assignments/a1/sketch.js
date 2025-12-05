function setup() {
  let canvas = createCanvas(400, 400);
  canvas.parent("sketch-container");
}

function draw() {
  background(220);
  ellipse(mouseX,mouseY, 40,40)
}