export type TimeScale = 1 | 2 | 5 | 10;

export class GameClock {
  elapsedSeconds = 0;
  paused = true;
  timeScale: TimeScale = 1;

  advance(realDeltaSeconds: number): number {
    if (this.paused || realDeltaSeconds <= 0) return 0;
    const simulationDelta = realDeltaSeconds * this.timeScale;
    this.elapsedSeconds += simulationDelta;
    return simulationDelta;
  }

  setScale(scale: TimeScale): void {
    this.timeScale = scale;
  }

  reset(): void {
    this.elapsedSeconds = 0;
    this.paused = true;
    this.timeScale = 1;
  }
}
