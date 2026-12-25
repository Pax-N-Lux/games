(async()=>{let b=await require('playwright-core').chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});try{let p=await b.newPage({viewport:{width:1150,height:840}});p.on('pageerror',console.log);await p.goto('http://localhost:3000/golf/?v=12');await p.click('dialog > .accent');for(let width of [1150,390]){
 await p.setViewportSize({width,height:840});await p.waitForTimeout(200)
 let data=await p.evaluate(()=>{let out=document.createElement('canvas');out.width=1080;out.height=800;let ctx=out.getContext('2d');hole(0)
 for(person=0;person<4;person++)for(let j=0;j<2;j++){
 club=j?11:0;setup();flight=simulate(1,0);elapsed=0;since=0;phase='ready';draw(0)
 let y=H*.72
 ctx.drawImage(cv,W/2-235,y-372,270,400,person*270,j*400,270,400)
 phase='swing';draw(610);phase='ready'}
 person=1;return out.toDataURL()});require('fs').writeFileSync('swing'+width+'.png',Buffer.from(data.split(',')[1],'base64'))}}finally{await b.close()}})()