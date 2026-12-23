// Copy this over src/game.js. Keep tilt-console.js and the starter HTML.
// ?mode=pointer, ?mode=touch or default vertical. Change the default when packing.
const mode=new URLSearchParams(location.search).get('mode')||'vertical'
const screen=document.querySelector('canvas')
screen.width=mode==='vertical'?720:1280
screen.height=mode==='vertical'?960:720
const c=screen.getContext('2d')
let x=.5,y=.55,tx=.5,ty=.48,points=0,playing=false,done=false,last=0
function action(name,down){
  if(!down||!['start','a','b'].includes(name))return
  if(!playing){points=0;playing=true;done=false;window.tilt?.start();return}
  if(name==='b'){x=.5;y=.55;return}
  if(Math.hypot(x-tx,y-ty)<.11){
    points+=100;window.tilt?.score(points)
    tx=.2+Math.random()*.6;ty=.27+Math.random()*.41
    if(points===500){playing=false;done=true;window.tilt?.gameOver(points)}
  }
}
const deck=TiltConsole(screen,action,{
  aim(p){if(mode==='pointer'){x=p.x;y=p.y}},
  hit(p){return mode==='touch'&&p.y>.8?['left','right','up','down','a'][Math.min(4,Math.floor(5*p.x))]:'a'}
})
function frame(t){
  deck.poll()
  const dt=Math.min(.06,(t-last)/1000);last=t
  const key=k=>Number(deck.held(k)),bound=n=>Math.min(.98,Math.max(.02,n))
  x=bound(x+(key('right')-key('left'))*dt)
  y=bound(y+(key('down')-key('up'))*dt)
  deck.compose((c,w,h)=>{
    c.scale(w,h);c.fillStyle='#071531';c.fillRect(0,0,1,1)
    for(const [a,b,r,color] of [[tx,ty,.11,'#fd5170'],[x,y,.024,'#a6ffdf']]){
      c.fillStyle=color;c.beginPath();c.arc(a,b,r,0,Math.PI*2);c.fill()
    }
    c.resetTransform();c.textAlign='center';c.font='bold 34px sans-serif';c.fillStyle='white'
    c.fillText(playing?points+' / 500   ·   B centers aim':(done?'500!   ':'')+'A or tap to start',w/2,h*.13)
    if(mode==='touch')['←','→','↑','↓','Hit'].forEach((label,i)=>{
      c.fillStyle='#204268';c.fillRect(i*w/5+3,h*.8,w/5-6,h*.2)
      c.fillStyle='white';c.fillText(label,(i+.5)*w/5,h*.92)
    })
  })
  requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
