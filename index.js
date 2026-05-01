
class Vector {

  constructor(...components) {
    this.components = components;
    this.dim = components.length;
  }


  static from(arr) { return new Vector(...arr); }

  static zero(dim) { return new Vector(...Array(dim).fill(0)); }

  static random2D(scale = 1) {
    const angle = Math.random() * Math.PI * 2;
    return new Vector(Math.cos(angle) * scale, Math.sin(angle) * scale);
  }

  static random3D(scale = 1) {
    const theta = Math.random() * Math.PI * 2;
    const phi   = Math.acos(2 * Math.random() - 1);
    return new Vector(
      Math.sin(phi) * Math.cos(theta) * scale,
      Math.sin(phi) * Math.sin(theta) * scale,
      Math.cos(phi) * scale
    );
  }


  add(v) {
    this._checkDim(v);
    return new Vector(...this.components.map((c, i) => c + v.components[i]));
  }

  sub(v) {
    this._checkDim(v);
    return new Vector(...this.components.map((c, i) => c - v.components[i]));
  }

  scale(s) {
    return new Vector(...this.components.map(c => c * s));
  }

  negate() { return this.scale(-1); }


  dot(v) {
    this._checkDim(v);
    return this.components.reduce((sum, c, i) => sum + c * v.components[i], 0);
  }

  cross(v) {
    if (this.dim !== 3 || v.dim !== 3)
      throw new Error("cross() is only defined for 3D vectors");
    const [ax, ay, az] = this.components;
    const [bx, by, bz] = v.components;
    return new Vector(
      ay * bz - az * by,
      az * bx - ax * bz,
      ax * by - ay * bx
    );
  }


  get magnitudeSquared() {
    return this.components.reduce((sum, c) => sum + c * c, 0);
  }

  get magnitude() { return Math.sqrt(this.magnitudeSquared); }

  get length() { return this.magnitude; }

  normalize() {
    const m = this.magnitude;
    if (m === 0) throw new Error("Cannot normalize a zero vector");
    return this.scale(1 / m);
  }

  limit(max) {
    return this.magnitude > max ? this.normalize().scale(max) : this.clone();
  }

  setMagnitude(len) {
    return this.normalize().scale(len);
  }


  distanceTo(v) { return this.sub(v).magnitude; }

  angleTo(v) {
    const cos = this.dot(v) / (this.magnitude * v.magnitude);
    return Math.acos(Math.max(-1, Math.min(1, cos)));
  }

  get heading() {
    if (this.dim < 2) throw new Error("heading requires at least a 2D vector");
    return Math.atan2(this.components[1], this.components[0]);
  }

  lerp(v, t) {
    this._checkDim(v);
    return new Vector(...this.components.map((c, i) => c + (v.components[i] - c) * t));
  }

  projectOnto(v) {
    return v.scale(this.dot(v) / v.magnitudeSquared);
  }

  reflect(n) {
    return this.sub(n.scale(2 * this.dot(n)));
  }


  equals(v, epsilon = 1e-10) {
    return this.dim === v.dim &&
      this.components.every((c, i) => Math.abs(c - v.components[i]) < epsilon);
  }

  clone() { return new Vector(...this.components); }

  toArray() { return [...this.components]; }

  toString() { return `Vector(${this.components.join(", ")})`; }


  get x() { return this.components[0]; }
  get y() { return this.components[1]; }
  get z() { return this.components[2]; }
  get w() { return this.components[3]; }


  _checkDim(v) {
    if (this.dim !== v.dim)
      throw new Error(`Dimension mismatch: ${this.dim} vs ${v.dim}`);
  }
}


const vec2 = (x, y)    => new Vector(x, y);
const vec3 = (x, y, z) => new Vector(x, y, z);


const a = vec3(1, 2, 3);
const b = vec3(4, 5, 6);

console.log("a           =", String(a));
console.log("b           =", String(b));
console.log("a + b       =", String(a.add(b)));
console.log("a - b       =", String(a.sub(b)));
console.log("a × 3       =", String(a.scale(3)));
console.log("a · b       =", a.dot(b));
console.log("a × b       =", String(a.cross(b)));
console.log("|a|         =", a.magnitude.toFixed(4));
console.log("â           =", String(a.normalize()));
console.log("dist(a, b)  =", a.distanceTo(b).toFixed(4));
console.log("angle(a, b) =", (a.angleTo(b) * 180 / Math.PI).toFixed(2) + "°");
console.log("lerp(a,b,.5)=", String(a.lerp(b, 0.5)));
console.log("proj a→b    =", String(a.projectOnto(b)));
console.log("reflect     =", String(a.reflect(vec3(0, 1, 0))));

module.exports = { Vector, vec2, vec3 };