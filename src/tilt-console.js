// Tilt Arcade 3.4. Use alongside the injected window.tilt, or standalone.
// The visible output must be the largest connected canvas. Pass detached
// layers or 2D drawing callbacks to compose() after rendering each frame.
window.TiltConsole = function(canvas, action, options={}) {
  const keys={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down',Space:'a',KeyX:'b',Enter:'start',...options.keys}
  const buttons={0:'a',1:'b',9:'start',12:'up',13:'down',14:'left',15:'right',...options.buttons}
  const held=new Map(), active=new Set(), fingers=new Map(), clean=new AbortController()
  const listen=(target,type,fn)=>target.addEventListener(type,fn,{signal:clean.signal})
  const set=(source,name,down,point)=>{
    if(!name)return
    if(down)held.set(source,name)
    else held.delete(source)
    const on=[...held.values()].includes(name)
    if(on===active.has(name))return
    if(on)active.add(name)
    else active.delete(name)
    action(name,on,point)
  }
  const reset=()=>{
    held.clear()
    fingers.clear()
    for(const name of [...active]){active.delete(name);action(name,false,{cancelled:true})}
  }
  for(const type of ['keydown','keyup'])listen(window,type,e=>{
    if(!Object.hasOwn(keys,e.code)||e.repeat||e.ctrlKey||e.metaKey)return
    e.preventDefault()
    set('key'+e.code,keys[e.code],type==='keydown')
  })
  const point=e=>{
    const r=canvas.getBoundingClientRect(),fit=getComputedStyle(canvas).objectFit==='contain'
    const s=Math.min(r.width/canvas.width,r.height/canvas.height)
    const w=fit?canvas.width*s:r.width,h=fit?canvas.height*s:r.height
    return {id:e.pointerId,x:(e.clientX-r.left-(r.width-w)/2)/w,y:(e.clientY-r.top-(r.height-h)/2)/h,cancelled:e.type==='pointercancel'}
  }
  listen(canvas,'pointerdown',e=>{
    const p=point(e)
    if(p.x<0||p.y<0||p.x>1||p.y>1)return
    const name=options.hit?options.hit(p):e.button===2?'b':'a'
    fingers.set(p.id,name)
    if(e.isTrusted)try{canvas.setPointerCapture(p.id)}catch{}
    options.aim?.(p)
    set('p'+p.id,name,true,p)
  })
  listen(canvas,'pointermove',e=>options.aim?.(point(e)))
  listen(canvas,'contextmenu',e=>e.preventDefault())
  for(const type of ['pointerup','pointercancel','lostpointercapture'])listen(window,type,e=>{
    const p=point(e),name=fingers.get(p.id)
    fingers.delete(p.id)
    if(type==='lostpointercapture')p.cancelled=true
    set('p'+p.id,name,false,p)
  })
  listen(window,'blur',reset)
  const off=['pause','capabilities','exit'].map(event=>window.tilt?.on?.(event,reset))
  function poll(){
    let pad
    try{pad=Array.from(navigator.getGamepads?.()||[]).find(Boolean)}catch{}
    for(const [i,name] of Object.entries(buttons)){
      // The legacy cabinet mirrors A onto Start.
      set('btn'+i,name,!!pad?.buttons[i]?.pressed&&!(i==='9'&&pad.buttons[0]?.pressed))
    }
    const [x=0,y=0]=pad?.axes||[]
    for(const [name,v] of Object.entries({left:-x,right:x,up:-y,down:y}))set('axis'+name,name,v>.35)
  }
  // An immersive renderer can supply trigger, squeeze and pinch edges here.
  function tracked(source,name,down,p){set('xr'+source+name,name,down,p)}
  function compose(...layers){
    const c=canvas.getContext('2d')
    c.clearRect(0,0,canvas.width,canvas.height)
    for(const layer of layers){
      c.save()
      try{if(typeof layer==='function')layer(c,canvas.width,canvas.height)
      else if(layer)c.drawImage(layer,0,0,canvas.width,canvas.height)}
      finally{c.restore()}
    }
  }
  return {poll,tracked,compose,reset,held:name=>active.has(name),dispose(){clean.abort();for(const fn of off)if(typeof fn==='function')fn();reset()}}
}
