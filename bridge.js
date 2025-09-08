/**
 * Represents a physics-based bridge made of a chain of circles.
 */
class Bridge {
  /**
   * @param {number} num The number of circle bodies in the bridge.
   * @param {number} radius The radius of each circle body.
   * @param {number} length The length of the constraints between circle bodies.
   */
  constructor(num, radius, length) {
    this.bodies = []; 
    this.num = num; 
    this.radius = radius; 
    this.length = length;

    this.initialize();
  }

  /**
   * Initializes the bridge by creating the circle bodies and chaining them together
   * with constraints, then adds them to the Matter.js world.
   */
  initialize() {
    for (let i=0; i<this.num; i++) {
      this.bodies[i] = Bodies.circle(0, 0, this.radius);
    }
    
    this.chains = Composite.create();
    Composite.add(this.chains, this.bodies);
    let options = {
      stiffness: 1,
      length: this.length
    }
    Composites.chain(this.chains, 0, 0, 0, 0, options);
    Composite.add(engine.world, [this.chains]);
  }

  /**
   * Draws the bridge on the canvas.
   * It draws each circle body and the lines connecting them.
   */
  display() {
    stroke(0);
    strokeWeight(2);
    for (let i=0; i<this.bodies.length; i++) {
      let x1 = this.bodies[i].position.x;
      let y1 = this.bodies[i].position.y;
      fill(255);
      ellipse(x1, y1, this.radius*2, this.radius*2);

      let x2, y2;
      if (i < this.bodies.length - 1) {
        x2 = this.bodies[i + 1].position.x;
        y2 = this.bodies[i + 1].position.y;
        line(x1, y1, x2, y2);
      }    
    }
  }
}