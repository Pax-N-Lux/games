(async()=>{let b=await require('playwright-core').chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});try{let p=await b.newPage({viewport:{width:390,height:840}});p.on('pageerror',console.log);await p.goto('http://localhost:3000/golf/?v=13');await p.click('dialog > .accent');let data=await p.evaluate(()=>{
hole(2);let out=document.createElement('canvas');out.width=1170;out.height=840
for(let j=0;j<3;j++){
 if(j===2){ball={x:0,z:D-7};ready()}
 flight=simulate(j===2?.8:1,0);phase='flight';elapsed=j===2?.75:flight.touch*(j?.99:.4);draw(0)
 out.getContext('2d').drawImage(cv,j*390,0)}
return out.toDataURL()
});require('fs').writeFileSync('ph.png',Buffer.from(data.split(',')[1],'base64'))}finally{await b.close()}})()
