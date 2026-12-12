import type { Vector2 } from "./Vector2";

export const GRAVITATIONAL_CONSTANT = 6.6743e-11;

export interface MassiveBody {
  massKg: number;
  positionM: Vector2;
}

export function gravitationalAcceleration(
  positionM: Vector2,
  source: MassiveBody
): Vector2 {
  const dx = source.positionM.x - positionM.x;
  const dy = source.positionM.y - positionM.y;
  const distanceSquared = dx * dx + dy * dy;

  if (distanceSquared === 0) return { x: 0, y: 0 };

  const accelerationMagnitude =
    (GRAVITATIONAL_CONSTANT * source.massKg) / distanceSquared;
  const inverseDistance = 1 / Math.sqrt(distanceSquared);

  return {
    x: dx * inverseDistance * accelerationMagnitude,
    y: dy * inverseDistance * accelerationMagnitude
  };
}
