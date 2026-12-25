(async()=>{let b=await require('playwright-core').chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});try{let p=await b.newPage({viewport:{width:1150,height:840}});p.on('pageerror',console.log);await p.goto('http://localhost:3000/golf/?v=15');await p.click('dialog > .accent');console.log(await p.evaluate(()=>{
hole(2);aim=-43;flight=simulate(.88,0)
let calls=[],fx=effect
effect=t=>{calls.push(t);fx(t)}
for(let i=0;i<2;i++){
 soundFX()
 for(elapsed=0;elapsed<flight.track.length/120;elapsed+=.02)shotAudio()
}
let analyser=ac.createAnalyser();master.connect(analyser)
window.peak=()=>{let a=new Float32Array(2048);analyser.getFloatTimeDomainData(a);return max(...a.map(abs))}
return [ac.state,calls,flight.cues]
}))
await p.waitForTimeout(900)
console.log('ambience',await p.evaluate(()=>peak()))
for(let type of ['Sand','Cup','Water','Trunk','Branches']){
 await p.evaluate(t=>effect(t),type);await p.waitForTimeout(45);console.log(type,await p.evaluate(()=>peak()))
}
await p.click('#menu');await p.getByText('Mute audio').click();await p.waitForTimeout(400);console.log('mute',await p.evaluate(()=>peak()))
await p.click('#menu');await p.getByText('Enable audio').click();await p.waitForTimeout(350);console.log('unmute',await p.evaluate(()=>peak()))
}finally{await b.close()}})()
