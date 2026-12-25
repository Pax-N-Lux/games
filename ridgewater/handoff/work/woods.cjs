(async()=>{let b=await require('playwright-core').chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});try{let p=await b.newPage({viewport:{width:1150,height:840}});p.on('pageerror',console.log);await p.goto('http://localhost:3000/golf/?v=14');await p.click('dialog > .accent');console.log(await p.evaluate(()=>{
let result={}
hole(2)
for(let j=-44;j<=44;j+=.5){
 aim=j;let f=simulate(.88,0),kind=f.contacts.some(c=>c.type==='Trunk')?'Trunk':f.contacts.length?'Branches':'Clear'
 if(!result[kind]){
 let g=h.treeGrid;h.treeGrid=new Map();let clean=simulate(.88,0);h.treeGrid=g
 result[kind]=[j,round(f.carry),round(clean.carry),f.end]}
}
let q={local:(x,y)=>[x,y],D:400}
let tree={x:0,z:0,size:15,trunk:.28,radius:4}
for(let [x,y] of [[0,1],[2,8],[0,16],[5,8],[2,1]]){
 result[x+','+y]=treeHit({x,z:-.32,y},x,.32,y,new Map([[0,[tree]]]),new Set())?.type||'clear'}
result.holes=layout.map((_,i)=>{hole(i);for(let j=1;j<=10;j++){let f=simulate(power/100,0);if(f.end==='Cup')return j;if(f.end!=='Rest')return f.end;ball=f.track.at(-1);ready()}})
return result
}))}finally{await b.close()}})()
