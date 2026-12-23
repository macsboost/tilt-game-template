// Host-authoritative alternating turns. No external network or room creation.
const canvas=document.querySelector('canvas'), ctx=canvas.getContext('2d')
const tilt=window.tilt
let room=null,step=0,finished=false,aborted=false,waiting=true,pending=false
const ready=()=>!room||tilt.multiplayer.connected().length===room.seats.length-1
const host=()=>!room||room.localSeat===room.hostSeat
const turn=()=>room?.seats[step%2]??0
const myTurn=()=>!room||turn()===room.localSeat
const packet=(n)=>({kind:'state',step:n})
function result(){
  tilt?.start()
  tilt?.score(step*100)
  if(step===8&&!finished){finished=true;tilt?.gameOver(800)}
}
function apply(n){
  if(finished||aborted||n!==step+1||n>8)return false
  step=n;pending=false;result();return true
}
function accept(from,n){
  if(!host()||finished||aborted||!ready()||n!==step||from!==turn())return
  if(room&&!tilt.multiplayer.send('reliable',packet(n+1)))return
  apply(n+1)
}
function action(){
  if(waiting||finished||aborted||!ready()||!myTurn()||pending)return
  if(host()){accept(room?.localSeat??0,step);return}
  pending=tilt.multiplayer.send('reliable',{kind:'hit',step},room.hostSeat)
}
function init(){
  const candidate=tilt?.multiplayer?.room
  if(candidate&&(!tilt.multiplayer.available||candidate.mode!=='coop'||candidate.seats.length!==2)){aborted=true;waiting=false;return}
  room=candidate??null;waiting=false
}
if(tilt){tilt.on('init',init)
  tilt.on('multiplayer-message',({channel,from,value})=>{
    if(!room||channel!=='reliable'||!value||!Number.isInteger(value.step)||aborted)return
    if(value.kind==='hit')accept(from,value.step)
    if(value.kind==='state'&&!host()&&from===room.hostSeat&&ready())apply(value.step)
  })
  tilt.on('multiplayer-status',({connected})=>{if(!connected&&(step>0||pending))aborted=true})
}else init()
canvas.addEventListener('pointerdown',action)
window.addEventListener('keydown',e=>{if(e.code==='Space'&&!e.repeat){e.preventDefault();action()}})
function draw(){
  ctx.fillStyle='#080d22';ctx.fillRect(0,0,960,540)
  ctx.textAlign='center';ctx.fillStyle='#f2f5ff';ctx.font='bold 42px system-ui';ctx.fillText('PEER RALLY',480,84)
  ctx.font='bold 90px system-ui';ctx.fillText(String(step*100),480,208)
  ctx.fillStyle=finished?'#3bdc94':aborted?'#fa596d':myTurn()&&ready()?'#cafa56':'#535d84'
  ctx.beginPath();ctx.arc(480,345,83,0,Math.PI*2);ctx.fill()
  ctx.fillStyle='#fff';ctx.font='24px system-ui';ctx.fillText(finished?'Complete • use Arcade Menu':aborted?'Peer disconnected • return to Arcade':waiting||!ready()?'Waiting for peer':myTurn()?'Tap target / Space':'Partner’s turn',480,485)
  requestAnimationFrame(draw)
}
requestAnimationFrame(draw)
