import { stepSimulation } from './simulation.mjs'
let paused = false
self.onmessage = ({ data }) => {
  if (data?.tiltThread === 1) {
    if (data.type === 'pause') paused = true
    if (data.type === 'resume') paused = false
    return
  }
  if (paused || data?.type !== 'step' || !Number.isSafeInteger(data.seq)) return
  self.postMessage({ type: 'result', seq: data.seq, state: stepSimulation(data.state, data.seconds) })
}
