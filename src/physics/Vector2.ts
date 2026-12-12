export interface Vector2 {
  x: number;
  y: number;
}

export const Vector2 = {
  zero: (): Vector2 => ({ x: 0, y: 0 }),
  add: (a: Vector2, b: Vector2): Vector2 => ({ x: a.x + b.x, y: a.y + b.y }),
  subtract: (a: Vector2, b: Vector2): Vector2 => ({ x: a.x - b.x, y: a.y - b.y }),
  scale: (v: Vector2, scalar: number): Vector2 => ({ x: v.x * scalar, y: v.y * scalar }),
  magnitude: (v: Vector2): number => Math.hypot(v.x, v.y),
  normalize: (v: Vector2): Vector2 => {
    const length = Math.hypot(v.x, v.y);
    return length === 0 ? { x: 0, y: 0 } : { x: v.x / length, y: v.y / length };
  }
} as const;
