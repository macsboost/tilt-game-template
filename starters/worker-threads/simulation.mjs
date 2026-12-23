// Deterministic pure CPU work. Use the same function in the Worker and fallback.
export function stepSimulation(state, seconds) {
  const finite = x => typeof x === 'number' && Number.isFinite(x) ? x : 0
  const dt = Math.max(0, Math.min(0.05, finite(seconds)))
  return { x: finite(state.x) + finite(state.vx) * dt, vx: finite(state.vx) }
}
