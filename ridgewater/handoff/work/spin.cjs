(async()=>{let b=await require('playwright-core').chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});try{let p=await b.newPage({viewport:{width:1150,height:840}});p.on('pageerror',console.log);await p.goto('http://localhost:3000/golf/?v=13');await p.click('dialog > .accent');let data=await p.evaluate(()=>{
hole(2);shape=1;flight=simulate(1,0);phase='flight'
let out=document.createElement('canvas');out.width=1150;out.height=840
for(let [j,t] of [.25,.42,.93,1.16].entries()){
 elapsed=flight.touch*t;draw(0);out.getContext('2d').drawImage(cv,j%2*575,floor(j/2)*420,575,420)}
return out.toDataURL()
});require('fs').writeFileSync('spin.png',Buffer.from(data.split(',')[1],'base64'))}finally{await b.close()}})()
