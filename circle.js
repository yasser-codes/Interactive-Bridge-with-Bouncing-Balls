/**
 * Represents a single bouncing circle with physics properties.
 */
class Circle {
  /**
   * Creates a Circle instance.
   * It initializes a Matter.js circle body at a default position with a random color and velocity,
   * and adds it to the world.
   */
  constructor() {
    let x = width/2;
    let y = 40;
    this.r = 10;
    this.c = random(colorPalette);
    this.done = false;

    this.body = Bodies.circle(x, y, this.r, {restitution: 0.6});

    let velocity = Vector.create(random(-1, 1), random(-1, 1));
    Body.setVelocity(this.body, velocity);
    Composite.add(engine.world, this.body);
  }

  /**
   * Draws the circle on the canvas at its current physics body position.
   */
  display() {
    fill(this.c);
    ellipse(this.body.position.x, this.body.position.y, this.r * 2, this.r * 2);
  }

  /**
   * Checks if the circle has fallen off the bottom of the screen.
   * Sets the `done` flag to true if it has.
   */
  checkDone() {
    if (this.body.position.y > height + this.r * 2) {
      this.done = true;
    } else {
      this.done = false;
    }
  }

  /**
   * Removes the circle's physics body from the Matter.js world.
   */
  removeCircle() {
    Composite.remove(engine.world, this.body);
  }
}