//sound files
let frogSound;
let birdSound;

//image files
let frogImg;
let rocksImg;
let birdsImg;
let sunImg;

//font
let pftextFont;

function preload() {
  //sound
    frogSound = createAudio("frog.mp3");
    birdSound = createAudio("bird.mp3");

  //image
    frogImg = loadImage ("frog.png");
    rocksImg = loadImage ("rocks.png");
    birdsImg = loadImage ("birds.png");
    sunImg = loadImage ("sun.png");
  
  //font
    pftextFont = loadFont ("pftext.ttf");

}

function setup() {
  createCanvas(800, 680);

}

function draw() {
background("#FFFFFF");
image (rocksImg, 0, 0);
image (sunImg, 48, 19);

// instructions for soundboard
textFont(pftextFont);
text ('press F on your keyboard for frog sound', 29, 620);
text ('press B on your keyboard for bird sound', 29, 640);

// images accompanying sound
  if (keyIsPressed ) {
    if (key === 'f') {
      image (frogImg, 364, 273);
    }

    if (key === 'b') {
      image (birdsImg, 189, 83);
    }
  }

}

//keyPressed controls soundboard
function keyPressed () {
  
  if (key === 'f') {
    //play frog sound
   frogSound.play();
  }

  if (key === 'b') {
    //play bird sound
    birdSound.play();
  }
}
