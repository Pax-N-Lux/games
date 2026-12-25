(async()=>{let b=await require('playwright-core').chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});try{let p=await b.newPage({viewport:{width:1150,height:840}});p.on('pageerror',console.log);await p.goto('http://localhost:3000/golf/?v=14');await p.click('dialog > .accent');console.log(await p.evaluate(()=>{
return [4,6].map(i=>{hole(i);let out=[];for(let j=0;j<4;j++){let choices=[];for(let l=-44;l<=44;l++){aim=l;let f=simulate(power/100,0),p=f.track.at(-1);if(!f.contacts.length&&['Fairway','Green'].includes(surface(p.x,p.z)))choices.push(l)}
aim=0;let f=simulate(power/100,0);out.push([club,power,base/rad,f.contacts.length,f.end,choices.join(',')]);if(f.end!=='Rest')break;ball=f.track.at(-1);ready()}return out})
}))}finally{await b.close()}})()
