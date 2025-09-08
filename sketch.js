/*
----- Coding Tutorial by Patt Vira ----- 
Name: Interactive Bridge w Bouncing Balls (matter.js + ml5.js)
Video Tutorial: https://youtu.be/K7b5MEhPCuo

Connect with Patt: @pattvira
https://www.pattvira.com/
----------------------------------------
*/

/** @type {ml5.HandPose} */
let handPose;
/** @type {p5.Element} */
let video;
/** @type {Array<object>} */
let hands = [];

/** @const {number} */
const THUMB_TIP = 4;
/** @const {number} */
const INDEX_FINGER_TIP = 8;

// Matter.js 
const {Engine, Body, Bodies, Composite, Composites, Constraint, Vector} = Matter;
/** @type {Matter.Engine} */
let engine;
/** @type {Bridge} */
let bridge; let num = 10; let radius = 10; let length = 25;
/** @type {Array<Circle>} */
let circles = [];

/** @type {Array<string>} */
let colorPalette = ["#abcd5e", "#14976b", "#2b67af", "#62b6de", "#f589a3", "#ef562f", "#fc8405", "#f9d531"]; 

/**
 * p5.js function, called once before the setup function.
 * Loads the ml5.js handPose model.
 */
function preload() {
  // Load the handPose model
  handPose = ml5.handPose({maxHands: 1, flipped: true});
}

/**
 * p5.js function, called once when the program starts.
 * Creates canvas, sets up webcam video, starts hand detection,
 * and initializes the Matter.js engine and the bridge.
 */
function setup() {
  createCanvas(640, 480);
  // Create the webcam video and hide it
  video = createCapture(VIDEO, {flipped: true});
  video.size(640, 480);
  video.hide();
  // start detecting hands from the webcam video
  handPose.detectStart(video, gotHands);
  
  
  engine = Engine.create();
  bridge = new Bridge(num, radius, length);
}

/**
 * p5.js function, called continuously after setup().
 * Updates the physics engine, draws all elements on the canvas,
 * and handles interactions.
 */
function draw() {
  background(220);
  Engine.update(engine);
  strokeWeight(2);
  stroke(0);
  
  // Draw the webcam video
  image(video, 0, 0, width, height);
  
  if (random() < 0.1) {
    circles.push(new Circle());
  }
  
  for (let i=circles.length-1; i>=0; i--) {
    circles[i].checkDone();
    circles[i].display();
    
    if (circles[i].done) {
      circles[i].removeCircle();
      circles.splice(i, 1);
    }
    
  }
  
  if (hands.length > 0) {
    let thumb = hands[0].keypoints[THUMB_TIP];
    let index = hands[0].keypoints[INDEX_FINGER_TIP];
    fill(0, 255, 0);
    noStroke();
    circle(thumb.x, thumb.y, 10);
    circle(index.x, index.y, 10);
    
    bridge.bodies[0].position.x = thumb.x;
    bridge.bodies[0].position.y = thumb.y;
    bridge.bodies[bridge.bodies.length-1].position.x = index.x;
    bridge.bodies[bridge.bodies.length-1].position.y = index.y;
    bridge.display();
  }
  
  
}

/**
 * Callback function for when ml5.js handPose model detects hands.
 * @param {Array<object>} results The detected hands data.
 */
function gotHands(results) {
  // save the output to the hands variable
  hands = results;
}
