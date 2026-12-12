export interface Derivative<State> {
  (state: State): State;
}

export interface StateMath<State> {
  add(a: State, b: State): State;
  scale(state: State, scalar: number): State;
}

/**
 * Generic classical fourth-order Runge-Kutta integrator.
 * State-specific vector and arithmetic operations are injected by the caller.
 */
export function integrateRK4<State>(
  state: State,
  deltaSeconds: number,
  derivative: Derivative<State>,
  math: StateMath<State>
): State {
  const halfStep = deltaSeconds / 2;
  const k1 = derivative(state);
  const k2 = derivative(math.add(state, math.scale(k1, halfStep)));
  const k3 = derivative(math.add(state, math.scale(k2, halfStep)));
  const k4 = derivative(math.add(state, math.scale(k3, deltaSeconds)));

  const weighted = math.add(
    math.add(k1, math.scale(k2, 2)),
    math.add(math.scale(k3, 2), k4)
  );

  return math.add(state, math.scale(weighted, deltaSeconds / 6));
}
