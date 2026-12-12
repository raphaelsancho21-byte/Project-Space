import type { Vector2 } from "../physics/Vector2";

export interface FlightTelemetry {
  missionTimeSeconds: number;
  altitudeM: number;
  surfaceSpeedMps: number;
  verticalSpeedMps: number;
  horizontalSpeedMps: number;
  massKg: number;
  fuelMassKg: number;
  thrustN: number;
  accelerationMps2: Vector2;
}
