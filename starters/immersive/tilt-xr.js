// Drop into src/. Call once with an async start(session) function.
// Return a cleanup function. Keep your normal screen game available.
export function installTiltXR(start) {
  const tilt = window.tilt
  const button = document.createElement('button')
  button.type = 'button'
  button.textContent = 'Enter VR'
  button.style.cssText = 'position:fixed;top:5%;left:50%;transform:translateX(-50%);padding:16px 28px;border:0;border-radius:14px;background:#cefa56;color:#092132;font:bold 20px system-ui;z-index:1000'
  let attempted=false
  function offer() {
    // Local HTTPS testing also works outside the arcade.
    if (tilt ? tilt.capabilities?.immersive === true : window === window.top && navigator.xr) {
      document.body.append(button)
      if(navigator.xr&&tilt?.capabilities?.immersive===true&&navigator.userActivation?.isActive&&!attempted){
        attempted=true
        button.click()
      }
      if (!navigator.xr) {
        button.textContent = 'VR unavailable · Play on screen'
        button.onclick = () => button.remove()
      }
    }
  }
  button.onclick = async () => {
    if (button.disabled) return
    button.disabled = true
    let session, cleanup, ended = false
    const finish = () => {
      if (ended) return
      ended = true
      try { cleanup?.() } finally {
        button.hidden = false
        button.disabled = false
        if (tilt?.returnToArcade) tilt.returnToArcade()
        else tilt?.exit()
      }
    }
    try {
      // Keep requestSession in the user's click. No parent session is active.
      session = await navigator.xr.requestSession('immersive-vr', {optionalFeatures:['local-floor','hand-tracking']})
      session.addEventListener('end', finish, {once:true})
      button.hidden = true
      // The headset owns its system menu. Its end event restores the cabinet.
      const dispose = await start(session)
      if (typeof dispose === 'function') {
        if (ended) dispose()
        else cleanup = dispose
      }
    } catch (error) {
      console.warn('VR setup failed', error)
      if (session) await session.end().catch(finish)
      button.disabled = false
      button.textContent = 'Retry VR'
    }
  }
  tilt?.on('init', offer)
  tilt?.on('capabilities',()=>{if(tilt.capabilities?.immersive)offer();else button.remove()})
  offer()
}
