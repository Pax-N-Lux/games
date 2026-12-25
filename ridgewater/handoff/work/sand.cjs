(async()=>{let b=await require('playwright-core').chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});try{let p=await b.newPage({viewport:{width:1150,height:840}});p.on('pageerror',console.log);await p.goto('http://localhost:3000/golf/?v=11');await p.click('dialog > .accent');console.log(await p.evaluate(()=>{
hole(2);let [x,z]=h.hazards.find(r=>r[4]==='Sand'&&r[1]<D*.8)
let tests={},old=window.oldSim
for(let j=-6;j<=6;j+=2)for(let r=.82;r<=1;r+=.005){
 aim=atan2(x,z)/rad-base/rad+j
 let f=simulate(r,0),i=f.track.findIndex(t=>!t.y&&surface(t.x,t.z)==='Sand')
 if(i<1)continue
 let first=f.track[i],end=f.track.at(-1),kind=i===round(f.touch*120)?'landing':f.track[i-1].y?'hop':'roll'
 let dist=hypot(first.x-end.x,first.z-end.z)
 if(!tests[kind]||tests[kind].dist<dist)tests[kind]={dist,lie:surface(end.x,end.z)}
}
aim=0;shape=1;flight=simulate(1,0);phase='flight'
let err=0
for(let replay of [false,true])for(let t of [.2,.5,.9]){
 replaying=replay;elapsed=t*flight.touch;draw(0)
 let i=floor(elapsed*120),pt=flight.track[i],next=flight.track[i+1],xy=h.world(pt.x,pt.z)
 let dir=h.rot+atan2(next.x-pt.x,next.z-pt.z)
 err=max(err,abs(project(...xy,pt.y)[0]-W/2),abs(sin(dir)*C-cos(dir)*S))
 if(alt<=pt.y)throw Error('camera below ball')
}
return {tests,err}
}));await p.screenshot({path:'flight.jpg'})}finally{await b.close()}})()