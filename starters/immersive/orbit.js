// Orbit Pop. A tiny stereo target game without a build step or dependencies.
import {installTiltXR} from './tilt-xr.js'
const canvas = document.querySelector('canvas')
const gl = canvas.getContext('webgl2',{alpha:false,antialias:true,xrCompatible:true})
const program = gl.createProgram()
function shader(type, source) {
  const s=gl.createShader(type)
  gl.shaderSource(s,source)
  gl.compileShader(s)
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s))
  gl.attachShader(program,s)
}
shader(gl.VERTEX_SHADER,`#version 300 es
uniform mat4 projection,eye;
uniform vec3 center;
uniform float radius;
out vec2 uv;
void main(){
  uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;
  vec4 p=eye*vec4(center,1.);
  p.xy+=radius*uv;
  gl_Position=projection*p;
}`)
shader(gl.FRAGMENT_SHADER,`#version 300 es
precision highp float;
in vec2 uv;
uniform vec3 color;
out vec4 pixel;
void main(){
  float r=length(uv);
  if(r>1.) discard;
  pixel=vec4(mix(color*(1.-.46*r*r),vec3(1.),smoothstep(.84,.97,r)),1.);
}`)
gl.linkProgram(program)
if(!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program))
gl.useProgram(program)
const loc=name=>gl.getUniformLocation(program,name)
const center=loc('center'),radius=loc('radius'),color=loc('color'),eye=loc('eye'),proj=loc('projection')
const identity=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])
// Gold disc to the right. A full ring returns to the same cabinet.
const arcade=[1.22,.34,-2]
let dwell=0
const target=[0,0,-2], points=[], rays=[]
let score=0, active=false, paused=false, elapsed=0, previous
for(let i=0;i<8;i++) points.push([(i-3.5)*.13,-.53,-2])
function hit(){
  if(score===8)return
  if(!score)window.tilt?.start()
  score++
  window.tilt?.score(score*100)
  if(score===8)window.tilt?.gameOver(800)
}
function disc(p,r,a,b,c){
  gl.uniform3fv(center,p);gl.uniform1f(radius,r);gl.uniform3f(color,a,b,c)
  gl.drawArrays(gl.TRIANGLES,0,3)
}
function draw(time,projection,view){
  gl.uniformMatrix4fv(proj,false,projection)
  gl.uniformMatrix4fv(eye,false,view)
  if(active){
    disc(arcade,.19,1,.75,.06)
    disc(arcade,.14,.02,.05,.14)
    for(let i=0;i<Math.floor(dwell*32);i++){
      const a=i*Math.PI/16
      disc([arcade[0]+.17*Math.sin(a),arcade[1]+.17*Math.cos(a),-2],.022,.65,1,.24)
    }
  }
  if(paused){disc([0,0,-2],.31,.3,1,.6);return}
  target[0]=.65*Math.sin(time*.001)
  target[1]=.26*Math.cos(time*.0017)
  for(let i=0;i<8;i++)disc(points[i],.046,.2,i<score?1:.28,.65)
  if(score<8)disc(target,.18,1,.2,.38)
  else disc([0,0,-2],.31,.3,1,.6)
  for(const ray of rays)disc(ray,.024,1,.95,.1)
}
function clear(){
  gl.clearColor(.025,.044,.13,1);gl.clear(gl.COLOR_BUFFER_BIT)
}
function screen(time){
  if(active)return
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,canvas.width,canvas.height);clear()
  draw(time,identity,flat)
  disc(cursor,.035,1,1,1)
  requestAnimationFrame(screen)
}
const flat=identity.slice()
flat[14]=2
canvas.onpointerdown=e=>{
  if(active)return
  const r=canvas.getBoundingClientRect()
  if(Math.hypot(2*(e.clientX-r.left)/r.width-1-target[0],1-2*(e.clientY-r.top)/r.height-target[1])<.18)hit()
}
const cursor=[0,0,-2]
addEventListener('keydown',e=>{
  if(active)return
  const dx=Number(e.code==='ArrowRight')-Number(e.code==='ArrowLeft')
  const dy=Number(e.code==='ArrowUp')-Number(e.code==='ArrowDown')
  cursor[0]=Math.max(-1,Math.min(1,cursor[0]+dx*.09))
  cursor[1]=Math.max(-1,Math.min(1,cursor[1]+dy*.09))
  if(!e.repeat&&['Space','Enter'].includes(e.code)&&Math.hypot(cursor[0]-target[0],cursor[1]-target[1])<.18)hit()
})
requestAnimationFrame(screen)
function aim(frame,source,space){
  const m=frame.getPose(source.targetRaySpace,space)?.transform.matrix
  if(!m||m[10]<.1)return
  const t=(m[14]+2)/m[10]
  if(t>0)return [m[12]-t*m[8],m[13]-t*m[9],-2]
}
installTiltXR(async session=>{
  await gl.makeXRCompatible()
  const space=await session.requestReferenceSpace('local')
  const layer=new XRWebGLLayer(session,gl)
  session.updateRenderState({baseLayer:layer})
  let since
  active=true
  previous=undefined
  session.addEventListener('visibilitychange',()=>{
    if(session.visibilityState!=='visible'){since=undefined;dwell=0;paused=true;previous=undefined;rays.length=0}
  })
  session.addEventListener('select',e=>{
    if(!active||session.visibilityState!=='visible')return
    const p=aim(e.frame,e.inputSource,space)
    if(paused){
      if(p&&Math.hypot(p[0],p[1])<.31)paused=false
      return
    }
    if(p&&Math.hypot(p[0]-target[0],p[1]-target[1])<.18)hit()
  })
  function frame(time,f){
    if(!active)return
    session.requestAnimationFrame(frame)
    const pose=f.getViewerPose(space)
    if(!pose||session.visibilityState!=='visible'){since=undefined;dwell=0;previous=undefined;return}
    const m=pose.transform.matrix
    const depth=m[14]-arcade[2]
    const looking=m[10]>.1&&depth>0&&Math.hypot(m[12]-depth*m[8]/m[10]-arcade[0],m[13]-depth*m[9]/m[10]-arcade[1])<.19
    if(!looking||time-previous>500)since=undefined
    if(looking)since??=time
    dwell=looking?(time-since)/1500:0
    if(dwell>=1){session.end().catch(()=>{since=undefined});return}
    if(!paused&&previous!==undefined)elapsed+=time-previous
    previous=time
    rays.length=0
    for(const source of session.inputSources){
      const p=aim(f,source,space)
      if(p)rays.push(p)
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER,layer.framebuffer);clear()
    for(const v of pose.views){
      const rect=layer.getViewport(v)
      gl.viewport(rect.x,rect.y,rect.width,rect.height)
      draw(elapsed,v.projectionMatrix,v.transform.inverse.matrix)
    }
  }
  session.requestAnimationFrame(frame)
  return ()=>{active=false;paused=false;rays.length=0;requestAnimationFrame(screen)}
})
