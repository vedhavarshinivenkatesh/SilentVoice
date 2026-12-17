const fs=require('fs'),assert=require('node:assert/strict')
let html=fs.readFileSync('index.html','utf8')
let a=html.slice(html.indexOf('function pose('),html.indexOf('async function startCam'))
let last='',since=0,lastFrame=0,armed=false,paused=false,pending=false,base=null,samples=[],lastSeen=0,events=[]
const document={body:{classList:{contains:()=>false}}},hold={hidden:true,value:600,style:{}},$=()=>hold,text=()=>{},tr=x=>x,cancel=()=>pending=false,resetMotion=()=>{last='';armed=false},pauseNow=()=>paused=true,action=x=>events.push(x)
let f=Array.from({length:478},()=>({x:.5,y:.5}))
f[33].x=.37;f[263].x=.63;f[10].y=.2;f[152].y=.8
eval(a+`
let t=0
function send(dx,dy,count){for(let i=0;i<count;i++){f[1]={x:.5+dx,y:.6+dy};processFaces([f],t+=100)}}
send(0,0,30);assert(base);assert(armed)
send(-.09,0,3);assert.equal(events.length,0)
send(0,0,5);send(-.09,0,20);assert.deepEqual(events,[1])
send(0,0,5);send(.09,0,10);assert.deepEqual(events,[1,-1])
send(0,0,5);send(0,.06,15);assert.deepEqual(events,[1,-1,0])
send(0,0,5);send(0,.06,10);assert.deepEqual(events,[1,-1,0,0])
pending=true;processFaces([],t+=100);assert(!pending);assert(!armed)
processFaces([f,f],t+=1600);assert(paused)
send(0,0,10);send(.09,0,10);assert.equal(events.length,4)
console.log('PASS: neutral calibration, short motion ignored, held gesture fires once, both directions, two separate dips, lost tracking cancellation, multiple-face pause, paused input suppressed.')
`)
