import type { Vector2 } from "../physics/Vector2";

export interface CelestialBody {
  id: string;
  name: string;
  massKg: number;
  meanRadiusM: number;
  gravitationalParameter: number;
  positionM: Vector2;
  velocityMps: Vector2;
  atmosphere?: {
    surfacePressurePa: number;
    scaleHeightM: number;
    surfaceTemperatureK: number;
  };
}
