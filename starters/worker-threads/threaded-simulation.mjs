import { stepSimulation } from './simulation.mjs'

// Example of an adaptive simulation. Never await a Worker in a render loop:
// keep rendering the latest state and only queue one request at a time.
export function createSimulation(onResult, { tilt = globalThis.tilt, timeout = 250 } = {}) {
  const threads = tilt?.threads
  let worker = threads?.available ? threads.create(new URL('./simulation.worker.mjs', import.meta.url).href, { type: 'module' }) : null
  let pending = null, timer = 0, seq = 0, paused = false, disposed = false
  const take = () => { clearTimeout(timer); const job = pending; pending = null; return job }
  function fallback() {
    if (worker) threads.stop(worker)
    worker = null
    const job = take()
    if (job && !paused && !disposed) onResult(stepSimulation(job.state, job.seconds))
  }
  if (worker) {
    worker.addEventListener('error', fallback)
    worker.addEventListener('message', ({ data }) => {
      if (disposed || paused || !pending || data?.type !== 'result' || data.seq !== pending.seq) return
      take(); onResult(data.state)
    })
  }
  const pause = () => { paused = true; take() }
  const resume = () => { paused = false }
  const offPause = tilt?.on?.('pause', pause), offResume = tilt?.on?.('resume', resume)
  return {
    get threaded() { return !!worker },
    request(state, seconds) {
      if (disposed || paused || pending) return false
      const job = { type: 'step', seq: ++seq, state: { x: state.x, vx: state.vx }, seconds }
      if (!worker) { onResult(stepSimulation(job.state, seconds)); return true }
      pending = job
      timer = setTimeout(fallback, timeout)
      try { worker.postMessage(job) } catch { fallback() }
      return true
    },
    dispose() {
      if (disposed) return
      disposed = true; take(); offPause?.(); offResume?.()
      if (worker) threads.stop(worker)
      worker = null
    }
  }
}
