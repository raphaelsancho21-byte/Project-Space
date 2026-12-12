import type { Vector2 } from "../physics/Vector2";

export class Camera2D {
  positionM: Vector2 = { x: 0, y: 0 };
  pixelsPerMeter = 1;

  worldToScreen(positionM: Vector2, viewport: { width: number; height: number }): Vector2 {
    return {
      x: (positionM.x - this.positionM.x) * this.pixelsPerMeter + viewport.width / 2,
      y: -(positionM.y - this.positionM.y) * this.pixelsPerMeter + viewport.height / 2
    };
  }

  screenToWorld(positionPx: Vector2, viewport: { width: number; height: number }): Vector2 {
    return {
      x: (positionPx.x - viewport.width / 2) / this.pixelsPerMeter + this.positionM.x,
      y: -(positionPx.y - viewport.height / 2) / this.pixelsPerMeter + this.positionM.y
    };
  }

  setZoom(pixelsPerMeter: number): void {
    this.pixelsPerMeter = Math.max(1e-6, Math.min(pixelsPerMeter, 1e6));
  }
}
