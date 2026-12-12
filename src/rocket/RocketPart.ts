export type RocketPartType = "command" | "tank" | "engine" | "separator" | "structural";

export interface RocketPartDefinition {
  id: string;
  name: string;
  type: RocketPartType;
  dryMassKg: number;
  widthM: number;
  heightM: number;
  cost: number;
}

export interface RocketPartInstance {
  instanceId: string;
  definitionId: string;
  x: number;
  y: number;
  rotationRad: number;
}
