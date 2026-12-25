// Ridgewater • distances in yards. Sky and grass from Poly Haven, CC0.
const $=i=>document.getElementById(i),cv=$('screen'),g=cv.getContext('2d'),panel=$('panel'),map=$('map'),m=map.getContext('2d')
const {sin,cos,PI,hypot,sqrt,min,max,abs,round,atan2,floor}=Math,rad=PI/180,clamp=(x,a,b)=>max(a,min(b,x))
const layout=[[4,392,19],[3,157,-9],[5,528,-38],[4,421,32],[4,367,-24],[3,192,12],[5,554,42],[4,408,-33],[4,434,25],[4,376,-30],[5,516,30],[3,138,7],[4,457,-36],[4,338,18],[3,212,-12],[5,568,-41],[4,401,36],[4,446,-27]]
const clubs=[['Driver',265,13],['3 wood',231,16],['5 wood',213,18],['4 iron',199,20],['5 iron',186,22],['6 iron',173,24],['7 iron',161,27],['8 iron',148,30],['9 iron',135,33],['Pitching wedge',117,36],['Gap wedge',99,39],['Sand wedge',80,43],['Lob wedge',55,49],['Putter',24,0]]
let roster=[['Alex Reed','Portland, Oregon','A former caddie who trusts a low 5-iron under the wind.'],['Marcus Cole','Atlanta, Georgia','A precision player who finishes practice with ten straight putts.'],['Mateo Cruz','Guadalajara, Mexico','A short-game specialist who loves a tight lie and a lob wedge.'],['Lukas Berg','Gothenburg, Sweden','A links golfer raised on coastal crosswinds and running approaches.']]
let seed=173,random=()=>(seed=seed*16807%2147483647)/2147483647
const plans=[
// name, tee, pin, lateral offsets along the hole, rise in yards, fairway half width
['Orchard Bend',1030,742,678,861,[0,28,54,0],4,25],
['Stillwater',626,871,473,836,[0,0],-5,16],
['Cedar Hollow',410,815,86,464,[0,-43,-103,-65,0],-14,23],
['The Climb',96,405,270,65,[0,-60,-74,0],11,21],
['Smuggler’s Cove',320,78,569,97,[0,85,127,82,0],-6,26],
['Wind Needle',635,108,817,169,[0,0],3,14],
['Heron Lake',882,169,922,623,[0,-69,-8,78,0],-7,24],
['Switchback',862,614,495,483,[0,-57,-28,0],-3,21],
['Lodge Hill',449,539,844,708,[0,13,28,0],13,23],
['North Gate',1043,600,1112,247,[0,-39,-45,0],-8,20],
['The Ramparts',1152,198,1628,91,[0,-52,-72,-18,0],8,27],
['Whitecaps',1685,112,1803,184,[0,0],-10,15],
['East Bluff',1856,204,1975,618,[0,-54,-60,0],6,19],
['Twin Tracks',1919,637,1611,544,[0,38,41,0],-4,35],
['High Meadow',1553,495,1350,434,[0,0],7,16],
['Kingfisher',1280,471,1701,818,[0,-24,38,8,0],-9,22],
['The Point',1770,856,1452,1010,[0,79,73,0],-16,23],
['Crescent Bay',1387,990,1080,724,[0,-51,-84,-55,0],9,25]]
let total=0,mini
const holes=plans.map(([name,X,Y,U,V,path,rise,w],i)=>{
 let [par,yards]=layout[i],D=hypot(U-X,V-Y),rot=atan2(V-Y,U-X),c=cos(rot),s=sin(rot),pos=total
 total+=D+105
 function mid(z){
 let t=clamp(z/D,0,1)*(path.length-1),j=min(path.length-2,floor(t)),u=t-j
 let b=path[j],e=path[j+1],m=(e-(path[j-1]??b))/2,l=((path[j+2]??e)-b)/2
 return b+(e-b)*u*u*(3-2*u)+u*(1-u)*(m*(1-u)-l*u)}
 function width(z){return w+4*sin(z*.044+i)+3*cos(z*.071)+ (i===13?7:0)}
 let hazards=[],sign=i%2?1:-1
 function trap(t,x,r,l,type='Sand'){hazards.push([mid(t*D)+x,t*D,r,l,type])}
 trap(.98,sign*17,5+i%4,7+i%6)
 if(i%3)trap(.94,-sign*14,6,6)
 if(par!==3&&i!==13)trap(.48+(i%4)*.054,sign*(w-4),7,12+i%7)
 if(i===1)trap(.48,6,51,39,'Water')
 if(i===6){trap(.32,86,58,74,'Water');trap(.47,70,34,52,'Water')}
 if(i===7||i===10)trap(.76,-20,11,23)
 if(i===13)trap(.54,0,15,42,'Rock')
 if(i===14)trap(.78,18,14,11)
 return {name,X,Y,D,rot,par,yards,pos,mid,width,hazards,rise,i,world:(x,z)=>[X+c*z-s*x,Y+s*z+c*x],local:(x,y)=>[(y-Y)*c-(x-X)*s,(x-X)*c+(y-Y)*s]}
})

let sky,trees,turf,coast,players,W,H,F,img,pix,land,grove=[],angle,cx,cy,alt,S,C,st,ct,n,h,D,ball,shots,results=[],club,lie,putt,base,aim,power,wind,head,phase='ready',mode=2,shape=0,light=1,sound=true,show=true,person=0,ac,flight,replaying=false,since,elapsed,last=0,keys=new Set(),pilot=false,pos=0,idx=0,auto=true,turn=0,pitch=.42,zCam=140,drag,pull,dirty=true,started=false
try{person=+localStorage.getItem('ridgewater.golfer')||0}catch{}
const atlas=document.createElement('canvas'),a=atlas.getContext('2d',{willReadFrequently:true}),scale=1.5,sw=atlas.width=3750,sh=atlas.height=2325
function oval(c,x,y,w,h,col){c.beginPath();c.ellipse(x,y,w,h,0,0,PI*2);c.fillStyle=col;c.fill()}
function line(c,pts,color,w=1){c.beginPath();pts.forEach(([x,y])=>c.lineTo(x,y));c.strokeStyle=color;c.lineWidth=w;c.stroke()}
const shore=[[-4,424],[9,173],[206,-10],[337,8],[386,131],[438,163],[502,123],[536,48],[696,23],[816,65],[967,38],[1010,144],[1093,75],[1250,-23],[1526,-38],[1689,33],[1717,107],[1683,181],[1714,209],[1787,131],[1895,122],[2044,261],[2059,482],[2024,653],[1920,766],[1843,757],[1840,915],[1750,980],[1633,960],[1540,982],[1481,1063],[1409,1077],[1284,996],[1140,1002],[1010,884],[920,804],[727,929],[531,951],[374,905],[191,913],[147,816],[12,694],[-14,573]]
let wetMask
function wet(x,y){return !wetMask[round((y+200)*scale)*sw+round((x+200)*scale)]}
function build(){
 a.scale(scale,scale);a.translate(200,200);a.lineJoin='round';a.lineCap='round'
 a.beginPath()
 shore.forEach(p=>a.lineTo(...p));a.closePath()
 a.fillStyle='#fff';a.fill()
 let river=[]
 for(let z=-80;z<488;z+=3)river.push(holes[15].world(62+29*sin(z*.026+1),z))
 a.globalCompositeOperation='destination-out';line(a,river,'black',14)
 wetMask=new Uint32Array(a.getImageData(0,0,sw,sh).data.buffer)
 a.globalCompositeOperation='source-over'
 a.fillStyle='#195578';a.fillRect(-200,-200,2500,1550)
 a.beginPath();shore.forEach(p=>a.lineTo(...p));a.closePath()
 for(let i=100;i>=1;i--){a.strokeStyle='rgb('+round(125+i*1.3)+',0,0)';a.lineWidth=i*2;a.stroke()}
 a.fillStyle='#ff0000';a.fill()
 a.save();a.clip()
 for(let i=76;i>=1;i--){a.strokeStyle='rgb('+round(255-i*1.65)+',0,0)';a.lineWidth=i*2;a.stroke()}
 a.restore()
 let buf=a.getImageData(0,0,sw,sh),px=new Uint32Array(buf.data.buffer),tmp=document.createElement('canvas')
 tmp.width=1600;tmp.height=460;let ctx=tmp.getContext('2d');ctx.drawImage(coast,0,0,1600,460)
 let tex=new Uint32Array(ctx.getImageData(0,0,1600,460).data.buffer)
 for(let j=0,k=0;j<sh;j++)for(let i=0;i<sw;i++,k++){
 let val=px[k]&255;if(val>25&&val<124){px[k]=0xff785519;continue}
 if(val===25)continue
 let t=wetMask[k]?255-val:val+6
 let v=clamp(round(t*1.84+6*sin(i*.08+j*.04)+random()*8),0,459)
 let u=(1600+i+j+round(36*sin(j*.023)+28*cos(i*.032)))%1600
 let col=tex[v*1600+u],f=clamp((v-370)/86,0,1),r=clamp((85-v)/85,0,1)
 let mix=(shift,grass,sea)=>round(((col>>>shift)&255)*(1-f-r)+grass*r+sea*f)
 let tone=sin(i*.014+j*.008)*6+cos(j*.021)*4+random()*12
 px[k]=0xff000000|mix(0,77+tone,25)|mix(8,115+tone,85)<<8|mix(16,48+tone,120)<<16
 }
 a.putImageData(buf,0,0)
 line(a,river,'#385e42',19);line(a,river,'#327987',14)
 for(let q of holes){
 a.save();a.translate(q.X,q.Y);a.rotate(q.rot)
 if(q.par!==3){
 a.beginPath()
 for(let d of [1,-1])for(let j=0;j<=120;j++){
 let v=36+(q.D-38)*(d===1?j:120-j)/120;a.lineTo(v,q.mid(v)+d*q.width(v))}
 a.closePath();a.strokeStyle='#447232';a.lineWidth=6;a.stroke();a.save();a.clip()
 for(let j=0;j<q.D+10;j+=10){a.fillStyle=j%20?'#88b64f':'#7aa747';a.fillRect(j,-180,10.5,360)}
 let shade=a.createLinearGradient(0,0,q.D,0)
 shade.addColorStop(0,'#17331b00')
 shade.addColorStop(.54,q.rise>0?'#fff49424':'#1535262b')
 shade.addColorStop(1,'#17331b00')
 a.fillStyle=shade;a.fillRect(0,-180,q.D,360)
 a.restore()}
 for(let [x,z,w,l,t] of q.hazards){
 if(t==="Rock"){oval(a,z,x,l,w,"#575745");for(let j=0;j<75;j++){let u=random()*2-1;oval(a,z+u*l,x+(random()*2-1)*w*sqrt(1-u*u),4,3,j%2?"#94917a":"#696456")}continue}
 let wet=t==='Water';oval(a,z,x,l+1,w+1,wet?'#254f33':'#987745')
 let f=a.createLinearGradient(z-l,x,z+l,x);f.addColorStop(0,wet?'#19565d':'#bc925a');f.addColorStop(.75,wet?'#5a9dad':'#ffe4aa');f.addColorStop(1,wet?'#266670':'#e0bc82');oval(a,z,x,l,w,f)}
 oval(a,q.D,0,16,16,'#669439');oval(a,q.D,0,14,14,'#99c55f');oval(a,0,0,7,6,'#81ae4a');a.restore()}
 for(let i=0;i<18000;i++){
 let x=random()*2060,y=random()*1060
 if(sin(x*.018)+cos(y*.031)+sin((x-y)*.042)>1.65||wet(x,y)||hypot(x-978,y-702)<69)continue
 if(holes.some(q=>{let [u,v]=q.local(x,y)
 return v> -32&&v<q.D+32&&(abs(u-q.mid(v))<q.width(v)+13||q.hazards.some(([b,c,w,l])=>hypot((u-b)/(w+4),(v-c)/(l+4))<1))}))continue
 let size=7+random()*16;grove.push([x,y,size,i%8===0?3:i%3])
 oval(a,x+size*.24,y,size*.55,size*.19,'#12271055');oval(a,x,y,size*.23,size*.22,'#305728')}
 for(let [x,y,w,l] of [[947,697,58,17],[965,688,22,34]]){
 a.fillStyle='#eee1c8';a.fillRect(x-2,y-2,w+4,l+4);a.fillStyle='#984d34';a.fillRect(x,y,w,l);a.fillStyle='#663a34';a.fillRect(x,y,w,l/2)}
 land=new Uint32Array(a.getImageData(0,0,sw,sh).data.buffer)
}

function resize(){W=cv.width=min(innerWidth,1320);H=cv.height=round(W*innerHeight/innerWidth);F=max(H*.91,W*.67);img=g.createImageData(W,H);pix=new Uint32Array(img.data.buffer);dirty=true}
function project(x,y,b=0){
 let u=x-cx,v=y-cy,d=u*C+v*S,t=alt-b,k=F/(d*ct+t*st)
 return [W/2+(v*C-u*S)*k,H*.46+(t*ct-d*st)*k,k,d]}
function scene(x,y,b,yaw,tilt){
 cx=x;cy=y;alt=b;S=sin(yaw);C=cos(yaw);ct=cos(tilt);st=sin(tilt)
 let hor=H*.46-F*st/ct,span=F*5.45
 g.fillStyle='#bcddef';g.fillRect(0,0,W,H)
 if(hor>0)for(let i=-1;i<=2;i++)g.drawImage(sky,W/2+span*(i-.692-yaw%(2*PI)/(2*PI)),hor-span*.25,span,span*.5)
 let first=max(0,Math.ceil(hor))
 for(let j=first;j<H;j++){
 let t=(j-H*.46)/F,den=st+ct*t,d=alt*(ct-st*t)/den,step=alt/(den*F)
 let u=(200+x+d*C+W*.5*step*S)*scale,v=(200+y+d*S-W*.5*step*C)*scale,du=-step*S*scale,dv=step*C*scale
 for(let i=0;i<W;i++,u+=du,v+=dv)pix[j*W+i]=u>=0&&v>=0&&u<sw&&v<sh?land[(v|0)*sw+(u|0)]:0xff77541a
 }
 if(first<H)g.putImageData(img,0,0,0,first,W,H-first)
 let list=[]
 for(let [u,v,size,i] of grove){
 let d=(u-x)*C+(v-y)*S
 if(d>760||d< -b)continue
 let [X,Y,k]=project(u,v)
 if(k>0&&X> -size*k&&X<W+size*k&&Y<H+size*k&&d>max(-b,6-b))list.push([X,Y,k*size,d,i])}
 list.sort((a,b)=>b[3]-a[3])
 for(let [u,v,l,d,i] of list){
 let w=trees.width/4
 g.drawImage(trees,w*i,0,w,trees.height,u-l*.4,v-l,l*.8,l)}
 let band=F*(pilot?.32:.105),f=g.createLinearGradient(0,hor-band*.48,0,hor+band)
 f.addColorStop(0,'#fff6e000');f.addColorStop(.32,pilot?'#ffedcfa0':'#fff4dd47');f.addColorStop(1,'#fff6e000')
 g.fillStyle=f;g.fillRect(0,hor-band*.48,W,band*1.48)
 if(light!==1){g.fillStyle=light?'#ffad4d35':'#d0edff49';g.fillRect(0,0,W,H)}
}
function popup(title,body,buttons){
 panel.close();panel.innerHTML='<h2>'+title+'</h2>'+body
 buttons.forEach(([label,fn],i)=>{let b=document.createElement('button');b.textContent=label;if(!i)b.className='accent';b.onclick=()=>{panel.close();fn?.();dirty=true};panel.append(b)})
 panel.showModal()}
panel.oncancel=e=>{if(!started||phase==='done')e.preventDefault()}
function picker(){
 let selected=person
 popup('Choose your golfer','<small>BACK NINE 3D · RIDGEWATER GC</small><div id="lineup"></div><p id="bio"></p>',[['Tee off',()=>{if(selected!==person)addressed=false;person=selected;started=true;show=true;try{localStorage.setItem('ridgewater.golfer',person)}catch{}ui()}],['Explore the course by drone',()=>tour(n)]])
 let select=i=>{selected=i;let [name,home,text]=roster[i];$('bio').textContent=home+' · '+text;panel.querySelector(':scope > button').textContent=(started?'Play as ':'Tee off as ')+name;Array.from($('lineup').children).forEach((el,j)=>el.className=i===j?'accent':'')}
 roster.forEach(([name],i)=>{let b=document.createElement('button');b.innerHTML='<span style="background-position:'+i%2*100+'% '+floor(i/2)*100+'%"></span>'+name;b.onclick=()=>select(i);$('lineup').append(b)})
 select(selected)}
function jump(i){idx=(i+18)%18;pos=holes[idx].pos;auto=true;route()}
function route(dt=0){
 let old=[cx,cy,turn]
 idx=holes.reduce((p,q)=>pos>=q.pos?q.i:p,0)
 let q=holes[idx],v=pos-q.pos-105,u=q.mid(v)*.67
 ;[cx,cy]=q.world(u,v)
 turn=q.rot+atan2(q.mid(min(q.D,v+160))-u,160);pitch=.58+.08*sin(pos/306);zCam=146+24*sin(pos/425)
 if(dt){
 let blend=1-Math.exp(-dt*2.2)
 cx=old[0]+(cx-old[0])*blend;cy=old[1]+(cy-old[1])*blend
 turn=old[2]+atan2(sin(turn-old[2]),cos(turn-old[2]))*blend
 }
}
function tour(i){pilot=true;document.querySelector('main').hidden=true;$('pilot').hidden=false;jump(i)}
$('exit').onclick=()=>{pilot=false;$('pilot').hidden=true;document.querySelector('main').hidden=false;dirty=true;if(!started)picker()}
function aerial(dt){
 if(auto===true){pos+=dt*52*Number($('speed').value);if(pos>=total){pos=total;auto=false}route(dt)}
 if(auto===null){
 let axis=(a,b)=>Number(keys.has(a))-Number(keys.has(b)),s=axis('w','s')*dt*112
 turn+=axis('d','a')*dt;zCam=clamp(zCam+axis('q','e')*dt*85,48,410)
 cx=clamp(cx+s*cos(turn),-260,2220);cy=clamp(cy+s*sin(turn),-120,1190)}
 $('alt').textContent='HOLE '+(idx+1)+' · '+holes[idx].name+' · PAR '+holes[idx].par+' · '+round(zCam*3)+' FT'
 $('pause').textContent=auto?'Pause':auto===null?'Join tour':'Resume';$('pick').selectedIndex=idx
 scene(cx,cy,zCam,turn,pitch)
 for(let q of holes){let [x,y,k,d]=project(...q.world(0,q.D));if(d<0||d>700||k<0)continue
 line(g,[[x,y],[x,y-34]],'white');oval(g,x,y-34,14,14,'#10312b');g.textAlign='center';g.fillStyle='white';g.font='bold 13px Arial';g.fillText(q.i+1,x,y-30)}
}
holes.forEach(q=>$('pick').add(new Option((q.i+1)+' · '+q.name,q.i)))
$('pick').onchange=()=>jump(+$('pick').value)
$('prev').onclick=()=>jump(idx-1);$('next').onclick=()=>jump(idx+1);$('pause').onclick=()=>auto=!auto
;[...'qeadws'].forEach((key,i)=>{let b=document.createElement('button');b.textContent='＋−↶↷↑↓'[i];b.onpointerdown=e=>{auto=null;keys.add(key);b.setPointerCapture(e.pointerId)};b.onlostpointercapture=()=>keys.delete(key);$('pad').append(b)})
$('overview').onclick=()=>{
 popup('Ridgewater · Par 72','<small>18 HOLES · 6,905 YARDS</small><canvas id="atlas" width="2200" height="1220"></canvas><div id="grid"></div>',[['Return to flight']])
 let c=$('atlas').getContext('2d');c.drawImage(atlas,130*scale,120*scale,2200*scale,1220*scale,0,0,2200,1220)
 for(let q of holes){
 let x=q.X+70,y=q.Y+80
 oval(c,x,y,29,29,'#103027');c.strokeStyle='#ffdb92';c.lineWidth=3;c.stroke();c.fillStyle='white';c.font='bold 32px Arial';c.textAlign='center';c.fillText(q.i+1,x,y+11)
 let b=document.createElement('button');b.innerHTML=(q.i+1)+' · '+q.name+'<small>Par '+q.par+' · '+q.yards+'</small>';b.onclick=()=>{panel.close();jump(q.i)};$('grid').append(b)}
}
const distance=()=>hypot(ball.x,D-ball.z)
function surface(x,z){
 if(wet(...h.world(x,z)))return "Water"
 if(abs(x)>186||z< -24||z>D+43)return 'OB'
 if(hypot(x,D-z)<=14)return 'Green'
 for(let [a,b,w,l,type] of h.hazards)if(hypot((x-a)/w,(z-b)/l)<1)return type
 if(abs(x)<6&&abs(z)<6)return 'Tee'
 return h.par!==3&&z>36&&z<D+7&&abs(x-h.mid(z))<h.width(z)?'Fairway':'Rough'
}
function height(x,z){let t=clamp((hypot(x,D-z)-14)/26,0,1);let r=clamp(z/D,0,1);return h.rise*r*r*(3-2*r)+(1-t)*(.16*sin(x*.14+n)*cos((z-D)*.12)+.006*(z-D)*cos(n))+t*min(1,abs(z)/55)*(1.25*sin(z*.036+n)+.6*cos(x*.07+z*.024))}
function cap(i){return i===13?min(24,max(1,Math.ceil(distance()*1.35))):clubs[i][1]*(['Rock','Sand'].includes(lie)?(i<9?.47:.72):lie==='Rough'?.83:1)}
function hole(i){n=i;h=holes[i];D=h.D;wind=round(7*sin(i*2.7+.45));head=round(5*cos(i*1.45+1));shots=0;ball={x:0,z:0};flight=null;$('note').textContent='';ready()}
let chosen=false, addressed=false
function ready(){
 addressed=false
 pull=null
 phase='ready';lie=surface(ball.x,ball.z);chosen=lie==='Green';club=chosen?13:['Rock','Sand'].includes(lie)?11:lie==='Tee'?0:1
 while(club<12&&cap(club+1)>=distance()*.96)club++
 let z=min(D,ball.z+cap(club)),landing=h.mid(z)
 if(n===4&&lie==="Tee"){z=155;landing=z*Math.tan(27*rad);club=5}
 if(n===6&&lie==="Tee"){z=144;landing=-47;club=7}
 if(n===13&&ball.z<1){z=242;landing=h.mid(z)-21;club=2}
 if(n===15&&ball.z<1){landing=-12;club=1}
 base=atan2(landing-ball.x,z-ball.z);aim=0;shape=0;setup()}
function setup(){
 putt=club===13;power=clamp(round(100*(distance()/(cap(club)*(club<4?1.082:1)))**(putt?1:.5)),1,100)
 $('club').options[13].textContent='Putter · '+cap(13)*3+' ft';$('club').value=chosen?club:'';$('power').value=power;ui()}
function relative(){let s=results.reduce((a,v,i)=>a+v-layout[i][0],0);return s>0?'+'+s:s||'Even'}
function ui(){
 dirty=true;let active=phase==='ready'
 $('info').innerHTML='<small>HOLE '+(n+1)+' · '+h.name+' · PAR '+h.par+'</small>'+round(distance()*(putt?3:1))+(putt?' ft':' yd')+' · Shot '+(shots+1)
 $('wind').innerHTML=putt?'<small>GREEN</small>Read slope':'<small>WIND</small><span style="display:inline-block;transform:rotate('+atan2(wind,head)+'rad)">↑</span> '+round(hypot(wind,head))+' mph'
 $('score').textContent=relative()+' ▤';$('lie').textContent=lie+' · '+(putt?'ROLL':(h.rise-height(ball.x,ball.z)>0?'↑':'↓')+round(abs(h.rise-height(ball.x,ball.z))*3)+' ft')
 $('golfer').textContent=roster[person][0].split(' ')[0];$('angle').textContent='AIM · '+aim.toFixed(1)+'°';$('aim').value=aim
 $('hint').textContent='TARGET '+power+'% · '+['THREE CLICK','MOUSE SWING','SET POWER'][mode]
 $('swing').textContent=({swing:'Swinging…',flight:'Skip flight',fly:'Skip flyover',power:'Set power',strike:'Strike at 50%'})[phase]||['Start swing','Pull down, flick up','Hit shot'][mode]
 $('meter').hidden=mode===2;$('power').hidden=mode!==2||!active;$('meter').value=0
 $('replay').hidden=!active||!flight
 for(let id of ['club','aim','menu','fly','golfer','score','drone'])$(id).disabled=!active
 $('pin').hidden=!active
 $('swing').disabled=active&&!chosen
 if(active&&!addressed){
   $('hint').textContent=chosen?'Drag to aim or tap the map':'Choose a club and aim'
   $('swing').textContent=chosen?'Set aim · '+aim.toFixed(1)+'°':'Select a club first'
   $('meter').hidden=true
   $('power').hidden=true
 }
}
// Index the rendered grove in hole coordinates. Include the whole crown
// in each overlapped cell, with padding for a 1/120 second flight step.
function treeIndex(q){
 let grid=new Map()
 for(let [u,v,size,type] of grove){
 let [x,z]=q.local(u,v),radius=size*(type%2?.33:.27)
 if(abs(x)>225||z< -60||z>q.D+75)continue
 let tree={x,z,size,radius,trunk:.07+size*.015}
 for(let i=floor((x-radius-1)/16);i<=floor((x+radius+1)/16);i++)
 for(let j=floor((z-radius-1)/16);j<=floor((z+radius+1)/16);j++){
 let key=i*1024+j
 if(!grid.has(key))grid.set(key,[])
 grid.get(key).push(tree)}
 }
 return grid
}
function treeHit(prev,x,z,altitude,grid,brushed){
 let nearby=grid.get(floor(x/16)*1024+floor(z/16))
 if(!nearby||altitude>24)return
 let dx=x-prev.x,dz=z-prev.z,len=dx*dx+dz*dz
 if(!len)return
 let brush
 for(let tree of nearby){
 let u=prev.x-tree.x,v=prev.z-tree.z
 let along=-(u*dx+v*dz)/len
 let t=clamp(along,0,1),level=(prev.y+(altitude-prev.y)*t)/tree.size
 let distance=hypot(u+t*dx,v+t*dz)
 if(level<.7&&along>0&&distance<tree.trunk){
 let entry=max(0,along-sqrt(max(0,tree.trunk**2-u*u-v*v+along*along*len)/len))
 let nx=u+entry*dx,nz=v+entry*dz,d=hypot(nx,nz)||1
 return {tree,nx:nx/d,nz:nz/d,type:'Trunk'}
 }
 if(level>.21&&level<1&&!brushed.has(tree)){
 let r=tree.radius*sqrt(1-((level-.605)/.395)**2)
 if(distance<r)brush={tree,type:'Branches',depth:1-distance/r}
 }
 }
 return brush
}

function simulate(p,e){
 const grid=h.treeGrid??=treeIndex(h),brushed=new Set(),contacts=[],cues=[]
 let a=base+aim*rad+e*(putt?.055:.14),range=cap(club)*(putt?p:p*p),loft=clubs[club][2]*rad,G=10.73
 let v=putt?sqrt(2*1.45*range):sqrt(range*G/sin(2*loft)),vx=v*cos(loft)*sin(a),vz=v*cos(loft)*cos(a),vy=v*sin(loft)
 let {x,z}=ball,y=height(x,z),air=!putt,bounces=0,dt=1/120,carry=0,end='',track=[{x,z,y:0}],touch=0
 for(let j=1;j<=2400;j++){
 if(air){
 let spin=(shape*.97+e*1.6)*Math.exp(-j*dt*.12)
 vx+=(wind*.095+spin*cos(a))*dt;vz+=(head*.095-spin*sin(a))*dt
 y+=vy*dt-G*dt*dt/2;vy-=G*dt
 }else{
 vx-=G*(height(x+.5,z)-height(x-.5,z))*dt;vz-=G*(height(x,z+.5)-height(x,z-.5))*dt
 let speed=hypot(vx,vz),drag=({Rock:18,Sand:22,Rough:6,Green:1.45})[surface(x,z)]||3.2,k=max(0,1-drag*dt/(speed||1));vx*=k;vz*=k}
 const rollingInSand=!air&&surface(x,z)==='Sand'
 x+=vx*dt;z+=vz*dt
 let ground=height(x,z),s=surface(x,z)
 let hit=treeHit(track.at(-1),x,z,air?max(0,y-ground):0,grid,brushed)
 if(hit){
 let {tree,nx,nz,type,depth}=hit
 brushed.add(tree)
 contacts.push({time:j*dt,type})
 if(type==='Trunk'){
 let normal=vx*nx+vz*nz
 vx=.55*vx-.9*normal*nx;vz=.55*vz-.9*normal*nz;vy*=.54
 x=tree.x+nx*(tree.trunk+.012);z=tree.z+nz*(tree.trunk+.012)
 ground=height(x,z);s=surface(x,z)
 }else{
 let k=.78-.46*depth,turn=.12*sin(tree.x*7+tree.z*3),old=vx
 vx=k*(vx-turn*vz);vz=k*(vz+turn*old);vy*=k
 }
 }
 if(s==='Rock'&&air&&y>ground&&y<ground+4&&vy<0){
 vx=(x<h.mid(z)?-1:1)*abs(vz)*.22;vz*=.14;vy=1.8
 }
 if(!air||y<=ground){
 y=ground
 if(s==='Water'||s==='OB')end=s
 if(s==='Water'||(s==='Sand'&&(air||!rollingInSand)))cues.push({type:s,time:j*dt})
 else if(air&&!touch&&s!=='OB')cues.push({type:'Turf',time:j*dt})
 // Loose sand absorbs the first contact, including a bounce from turf.
 if(s==='Sand'&&(air||!rollingInSand)){
 if(air&&!touch){carry=hypot(x-ball.x,z-ball.z);touch=j*dt}
 let retention=air?.027:.16
 let loss=min(retention,2.8/max(.001,hypot(vx,vz)))
 vx*=loss;vz*=loss;vy=0;air=false
 }else if(air){
 if(!touch){carry=hypot(x-ball.x,z-ball.z);touch=j*dt}
 let k=bounces?.68:s==='Green'?.235-.025*club*p:s==='Rough'?.18:.274
 vx*=k;vz*=k;vy=abs(vy)*(s==='Rough'?.07:.15)
 air=vy>1.1&&++bounces<=2}
 if(!air&&hypot(x,z-D)<.115&&hypot(vx,vz)<3.1){end='Cup';x=0;z=D}
 if(!air&&hypot(vx,vz)<.03&&!end)end='Rest'}
 // Slow the visible spin for readability, reversing into forward roll at contact.
 let prev=track.at(-1),travel=hypot(x-prev.x,z-prev.z)
 let turn=air&&!touch?(6.4+.47*club)*dt:min(10*dt,travel*4)
 track.push({x,z,y:y-ground,rotation:(prev.rotation||0)+(air&&!touch?turn:-turn)});if(end)break}
 if(end==='Cup')cues.push({type:'Cup',time:(track.length-1)*dt})
 return {track,contacts,cues:cues.concat(contacts).sort((a,b)=>a.time-b.time),end,carry,touch,a,club,lie,person,bank:shape*.28+e*.24+.13}}
function finish(){
 if(replaying){replaying=false;phase='ready';ui();return}
 shots++;let last=flight.track.at(-1)
 if(['Water','OB'].includes(flight.end)){shots++;$('note').textContent=flight.end+' · +1 penalty'}
 else{let d=hypot(last.x-ball.x,last.z-ball.z);ball=last;$('note').textContent=putt?round(d*3)+' ft':round(flight.carry)+' carry · '+round(d)+' total'
 if(flight.contacts.length)$('note').textContent=(flight.contacts.some(c=>c.type==='Trunk')?'Trunk':'Branches')+' · '+round(d)+' yd total'}
 if(flight.end==='Cup'||shots>=h.par+6){
 phase='done';results[n]=shots;let diff=shots-h.par
 popup(flight.end!=='Cup'?'Stroke limit':shots===1?'Hole in one!':({'-3':'Albatross','-2':'Eagle','-1':'Birdie',0:'Par',1:'Bogey',2:'Double bogey'})[diff]||diff+' over par','<p>Hole '+(n+1)+' · '+shots+' strokes · '+relative()+'</p>',[[n===17?'Final scorecard':'Next hole →',()=>n===17?card():hole(n+1)]])
 }else ready()}
// Foot centre, sole, and grip in each 180 x 200 reference frame.
const stance=[
 [[80,188,97,114],[74,188,87,113],[68,188,80,114],[61,188,82,113],[55,188,79,108]],
 [[74,174,87,104],[74,174,88,104],[71,174,85,100],[67,174,85,103],[69,174,91,100]],
 [[79,176,96,105],[76,176,93,106],[74,176,84,106],[68,176,87,106],[62,176,88,106]],
 [[78,174,93,102],[76,174,90,101],[72,174,84,97],[68,174,88,102],[64,174,84,100]]
]
function idleGolfer(id,X,Y,K){
 const size=min(H*.47,W*.59,K*2.18), scale=size/704
 const x=max(size*.26,X-min(W*.28,size*.52)), y=Y+size*.044
 const center=[365,837,1329,1809][id]
 oval(g,x-size*.025,y-2*scale,size*.20,size*.021,'#12231142')
 for(const side of [-1,1])oval(g,x+side*size*.098,y-2*scale,size*.052,size*.01,'#11250e99')
 g.drawImage(idleSheet,center-194,0,388,724,x-194*scale,y-712*scale,388*scale,724*scale)
}
function puttingStroke(t,id,origin){
 const [x,y,k]=origin
 if(k<=0)return
 const s=min(H*.46,W*.61,k*2.1)/200
 const rolling=phase==='flight',u=phase==='swing'?clamp((t-since)/650,0,1):0
 const pose=rolling?(elapsed<.09?3:4):u<.17?0:u<.39?1:u<.76?2:3
 const [fx,fy,hx,hy]=stance[id][pose]
 const footX=x-66*s,footY=y+5*s
 const offset=rolling?-sin(min(1,elapsed/.32)*PI/2)*19:
 (1-u*u)*1.8+sin(PI*u**1.38)**2*(6+power*.085)
 const im=players[id]
 g.save()
 if(rolling)g.globalAlpha=clamp((.48-elapsed)/.2,0,1)
 g.translate(footX,footY);g.scale(s,s)
 oval(g,-6,-1,26,3.2,'#14291138')
 oval(g,0,-1,17,1.7,'#13290c88')
 g.translate(-fx,-fy)
 // Keep the photographed body, replacing the fixed shaft below the hands.
 g.save();g.beginPath();g.moveTo(0,1);g.lineTo(180,1);g.lineTo(180,hy)
 g.lineTo(hx-5,hy);g.lineTo(fx+7,fy-18);g.lineTo(fx+19,fy-11)
 g.lineTo(fx+19,fy+2);g.lineTo(0,fy+2);g.closePath();g.clip()
 g.drawImage(im,pose*im.width/5,im.height/3,im.width/5,im.height/3,0,0,180,200)
 g.restore()
 const tx=fx+66,ty=fy-3.5+offset
 g.lineCap='round'
 line(g,[[hx,hy-3],[tx-4,ty]],'#283035',1.6)
 line(g,[[hx+.6,hy],[tx-3.5,ty]],'#dce4de',.65)
 line(g,[[hx-1,hy-4],[hx+1,hy+3]],'#20252a',2.5)
 oval(g,tx,ty+1.6,8,1.3,'#1227115c')
 line(g,[[tx-6,ty],[tx+6,ty]],'#202729',3.5)
 line(g,[[tx-6,ty-.7],[tx+6,ty-.7]],'#bbc4bf',1)
 g.restore()
}

// Source pixels: club face at address, then the shoe centre and sole in each frame.
const swings=[
 [[316,314,[140,328],[134,328],[119,328],[99,328],[102,329]],
  [301,309,[133,319],[141,319],[130,320],[99,320],[123,324]],
  [305,308,[134,320],[128,321],[121,320],[104,320],[110,319]],
  [296,294,[138,308],[143,308],[127,308],[95,306],[111,306]]],
 [[253,323,[142,331],[134,331],[120,331],[100,332],[91,332]],
  [237,307,[129,315],[133,315],[123,315],[105,315],[101,315]],
  [243,303,[133,313],[129,313],[128,313],[107,313],[84,313]],
  [253,304,[140,316],[138,316],[128,316],[111,315],[103,316]]]
]
function fullSwing(t,id,wedge,X,Y,K){
 const im=players[id],w=im.width/5,l=im.height/3
 const [face,centre,...shoes]=swings[+wedge][id]
 const ms=t-since
 // Return the face to the exact address position just before launch.
 const pose=phase==='flight'?4:phase!=='swing'||ms>=585?0:ms<155?1:ms<430?2:3
 const s=min(H*.46,W*.53,K*2.1)/l,r=max(6,K*.035)
 const fx=X-r+1-(face-shoes[0][0])*s,fy=Y-r+(shoes[0][1]-centre)*s
 const [sx,sy]=shoes[pose]
 oval(g,fx-5*s,fy-s,41*s,4*s,'#14291138')
 oval(g,fx,fy-1.5*s,29*s,2.6*s,'#13290c88')
 // Alex's driver extends beyond the first cell of the sheet.
 const span=pose===0?max(w,face+2):w
 g.drawImage(im,pose*w,wedge?2*l:0,span,l,fx-sx*s,fy-sy*s,span*s,l*s)
}

// Equal-area dimple centres on a unit sphere.
const dimples=Array.from({length:336},(_,i)=>{
 let x=(i+.5)/168-1,r=sqrt(1-x*x),a=i*2.39996323
 return [x,r*cos(a),r*sin(a)]
})
function golfBall(x,y,r,angle,bank){
 g.save();g.translate(x,y)
 let light=g.createRadialGradient(-.34*r,-.45*r,.05*r,0,0,r)
 for(let [v,c] of [[0,'#fff'],[.52,'#f9fbfc'],[.84,'#ced8de'],[.96,'#a6b5bf'],[1,'#82939c']])light.addColorStop(v,c)
 g.shadowColor='#10222c88';g.shadowBlur=4;oval(g,0,0,r,r,light);g.shadowBlur=0
 if(r>9){
 g.clip();g.rotate(bank);g.scale(r,r)
 let ca=cos(angle),sa=sin(angle)
 for(let [u,v,w] of dimples){
 let z=w*ca-v*sa
 if(z<.035)continue
 let t=v*ca+w*sa,a=atan2(t,u)
 g.beginPath();g.ellipse(u+.007*z,t+.014*z,.083*z,.083,a,0,2*PI);g.fillStyle='#ffffffaa';g.fill()
 g.beginPath();g.ellipse(u,t,.079*z,.079,a,0,2*PI);g.fillStyle='#213e562e';g.fill()
 }
 // Alternating navy and copper alignment marks rotate with the shell.
 for(let j=0;j<4;j++){
 let a=angle+j*PI/2
 if(cos(a)<0)continue
 let pts=[]
 for(let k=-8;k<=8;k++){
 let u=k*.047
 pts.push([u,sqrt(1-u*u)*sin(a)])}
 g.lineCap='round';line(g,pts,j%2?'#c24c1b':'#10354c',.082*cos(a))
 if(cos(a+.19)>0)oval(g,0,sin(a+.19),.075,.075*cos(a+.19),'#15374a')
 }
 }
 g.restore()
}

function draw(t){
 let busy=['flight','swing'].includes(phase),p=busy?flight.track[min(floor(elapsed*120),flight.track.length-1)]:ball
 let a=busy?flight.a:base+aim*rad,c=busy?flight.club:club,isPutt=c===13,back=5,b=2.38,tilt=atan2(b,back)-Math.atan((min(H*.72,H-(W<800?216:160))-H*.46)/F)
 let [x,y]=h.world(p.x,p.z),zoom=0
 if(phase==='flight'&&!isPutt){
 // Follow the local tangent, averaging over a short window to smooth the roll.
 let path=flight.track,i=min(path.length-1,floor(elapsed*120))
 let from=path[max(0,i-6)],to=path[min(path.length-1,i+6)]
 if(hypot(to.x-from.x,to.z-from.z)>.00001)a=atan2(to.x-from.x,to.z-from.z)
 let q=min(1,elapsed/.65),rise=clamp(p.y/16,0,1)
 q=q*q*(3-2*q)
 zoom=q
 back+=q*(2.6+.8*rise-back)
 b+=q*(1.46-.48*rise-b)
 tilt+=(atan2(b,back)-.17*H/F-tilt)*q}
 let rot=h.rot+a
 if(phase==='fly'){
 let v=(t-since)/6100*D
 scene(...h.world(h.mid(v),v),70,h.rot+atan2(h.mid(v+65)-h.mid(v),65),.82);return}
 scene(x-back*cos(rot),y-back*sin(rot),max(.5,b+(p.y||0)),rot,tilt)
 if(!busy||isPutt){
 g.save();g.globalCompositeOperation='soft-light';g.globalAlpha=.39
 for(let i=0;i<W;i+=620)g.drawImage(turf,i,H*.55,620,H*.66)
 g.restore()}
 const datum=isPutt?height(p.x,p.z):0
 function P(u,v,e=isPutt?height(u,v)-datum:0){return project(...h.world(u,v),e)}
 if(isPutt)for(let i=-14;i<=14;i++)for(let j=0;j<2;j++){
 let pts=[]
 for(let l=-14;l<=14;l+=.5){let u=j?l:i,v=D+(j?i:l),q=P(u,v)
 if(hypot(u,v-D)<14&&q[3]>.2)pts.push(q)}
 line(g,pts,i%3?'#f5ffdf24':'#f5ffdf41',.85)}
 let [u,v,k,d]=P(0,D)
 if(d>0){
 oval(g,u,v,max(2,k*.085),max(1,k*.04),'#142423')
 if(!isPutt){let l=max(22,2.3*k);line(g,[[u,v],[u,v-l]],'white',max(1,l*.016));line(g,[[u,v-l*.93],[u+l*.28,v-l*.93]],'#f43824',l*.14)}
 $('pin').textContent=round(distance()*(isPutt?3:1))+(isPutt?' ft':' yd')
 $('pin').style.left=clamp(isPutt?max(W*.5+60,u+43):u,40,W-60)/W*100+'%';$('pin').style.top=clamp(v-(isPutt?4:max(28,k*2.55)),100,H*.55)/H*100+'%'}
 let [X,Y,K]=project(x,y,p.y||0)
 if(!busy){let pts=[]
 for(let i=1;i<30;i++){let l=i*(isPutt?.25:1.3);pts.push(P(p.x+l*sin(a),p.z+l*cos(a)))}
 g.setLineDash([4,6]);line(g,pts,'#fffbd6bb',2);g.setLineDash([])}
 if(show&&!busy&&!addressed){
   idleGolfer(person,X,Y,K)
 }else if(show&&isPutt){
 let start=busy?flight.track[0]:p
 if(phase!=='flight'||elapsed<.48)puttingStroke(t,busy?flight.person:person,P(start.x,start.z))
 }else if(show&&(!busy||elapsed<.13)){
 let wedge=c>=9||['Rock','Sand'].includes(busy?flight.lie:lie)
 fullSwing(t,busy?flight.person:person,wedge,X,Y,K)
 }
 if(phase==='flight'&&!isPutt){
 let pts=flight.track.slice(max(0,floor(elapsed*120)-54),floor(elapsed*120)).map(o=>P(o.x,o.z,o.y)).filter(q=>q[3]>.25&&q[2]>0)
 if(pts.length&&elapsed<flight.touch){pts.push([X,Y]);line(g,pts,'#ee9234',5);line(g,pts,'#fff9bc',2)}
 $('hint').textContent=(elapsed<flight.touch?'½× FLIGHT · '+round(p.y*3)+' FT HIGH':'ROLL')+' · '+round(hypot(p.x,D-p.z))+' YD LEFT'
 let hit=flight.contacts.find(c=>elapsed>=c.time&&elapsed<c.time+.65)
 if(hit)$('hint').textContent=hit.type.toUpperCase()+' · '+round(hypot(p.x,D-p.z))+' YD LEFT'}
 let r=max(6,K*.035)
 if(phase==='flight'){
 let close=isPutt?.46*clamp((elapsed-.15)/.46,0,1)*clamp(hypot(p.x,D-p.z)/2,0,1):zoom
 r+=close*(min(55,H*.066,W*.085)-r)
 }
 if(p.y<1.4){
 let [sx,sy]=project(x,y)
 g.save();g.globalAlpha=1-p.y/1.4;oval(g,sx+r*.22,sy,r*1.12,max(2,r*.22),'#13220773');g.restore()}
 golfBall(X,Y-r,r,busy?p.rotation||0:0,busy?flight.bank:0)
 let B=362/D,A=120,side=min(B,112/(max(...plans[n][5].map(abs))+42))
 mini={B,side}
 let cc=cos(h.rot),s=sin(h.rot)
 m.save();m.translate(A,381);m.scale(side,-B);m.transform(-s,cc,cc,s,0,0);m.scale(1/scale,1/scale)
 m.drawImage(atlas,-(h.X+200)*scale,-(h.Y+200)*scale);m.restore()
 oval(m,A,19,7,7,'#fff')
 let target=!chosen?distance():cap(club)*(power/100)**(putt?1:2)
 let dest=[A+(p.x+target*sin(a))*side,381-(p.z+target*cos(a))*B],from=[A+p.x*side,381-p.z*B]
 if(!busy){line(m,[from,dest],'white',2);oval(m,...dest,6,6,'#ffb663')}
 oval(m,...from,7,7,'white')
}
function card(){
 popup('Ridgewater · '+relative(),'<div id="grid">'+holes.map(q=>'<section>'+ (q.i+1)+'<small>PAR '+q.par+'</small>'+(results[q.i]||'–')+'</section>').join('')+'</div><p>Total strokes · '+results.reduce((a,b)=>a+b,0)+'</p>',results.length===18?[['New round',reset]]:[['Resume']])}
function reset(){results=[];started=false;hole(0);picker()}
$('menu').onclick=()=>{
 popup('Back Nine 3D','<small>SWING</small><select id="method"><option>Three click</option><option>Mouse / touch swing</option><option>Aim and power</option></select><p>Pull down on the orange button, flick up and release. In three-click mode, click to start, set power and strike at 50%. Drag the course to aim.</p><small>COURSE LIGHT</small><select id="light"><option>Morning mist</option><option>Afternoon</option><option>Golden hour</option></select><small>SHOT SHAPE</small><select id="shape"><option>Draw</option><option>Straight</option><option>Fade</option></select><label><input type=checkbox id="show" style="width:auto"> Show golfer</label>',[['Play',()=>{mode=$('method').selectedIndex;light=$('light').selectedIndex;shape=$('shape').selectedIndex-1;show=$('show').checked;ui()}],[sound?'Mute audio':'Enable audio',toggleSound],['Restart round',()=>popup('Restart round?','This clears the scorecard.',[['Resume'],['Restart',reset]])]])
 $('method').selectedIndex=mode;$('light').selectedIndex=light;$('shape').selectedIndex=shape+1;$('show').checked=show}
$('club').innerHTML='<option value="" disabled>Choose club</option>'+clubs.map(([name,d],i)=>'<option value="'+i+'">'+name+' · '+d+' yd</option>').join('')
$('club').onchange=e=>{chosen=true;addressed=false;club=+e.target.value;setup()}
$('golfer').onclick=picker;$('drone').onclick=()=>tour(n);$('score').onclick=card
$('aim').oninput=e=>setAim(+e.target.value)
function setAim(a){if(phase==='ready'){let next=clamp(a,-45,45)
 if(next!==aim){addressed=false;pull=null;aim=next;ui()}}}
$('power').oninput=e=>{power=+e.target.value;ui()}
map.onclick=e=>{let a=atan2((e.offsetX/map.clientWidth*240-120)/mini.side-ball.x,(381-e.offsetY/map.clientHeight*400)/mini.B-ball.z)-base;setAim(atan2(sin(a),cos(a))/rad)}
$('fly').onclick=()=>{phase='fly';since=performance.now();ui()}
$('replay').onclick=()=>{replaying=true;begin()}
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,aim,turn,pitch];if(pilot)auto=null}
cv.onpointermove=e=>{if(!drag)return
 if(pilot){turn=drag[3]+(e.clientX-drag[0])*.005;pitch=clamp(drag[4]+(e.clientY-drag[1])*.004,.08,1.45)}
 else setAim(drag[2]+(drag[0]-e.clientX)*.08)}
cv.onpointerup=cv.onpointercancel=()=>drag=null
// All audio is generated locally. The shot clock drives impacts so replays
// and half-speed flight stay synchronized even when rendering slows down.
let master,noise,windBed,surfBed,airBed,nextBird=0,nextMix=0,cueIndex=0
try{sound=localStorage.getItem('ridgewater.sound')!=='off'}catch{}
function level(node,value,time=.06){
 node.gain.setTargetAtTime(value,ac.currentTime,time)
}
function hiss(freq,q=.7){
 let src=ac.createBufferSource(),filter=ac.createBiquadFilter(),gain=ac.createGain()
 src.buffer=noise;src.loop=true;filter.type='bandpass';filter.frequency.value=freq;filter.Q.value=q
 gain.gain.value=0;src.connect(filter).connect(gain).connect(master)
 src.start(ac.currentTime,Math.random()*noise.duration)
 return {src,gain}
}
function unlock(){
 if(!sound||!window.AudioContext)return
 if(!ac){
 ac=new AudioContext()
 master=ac.createGain();master.gain.value=.8
 master.connect(ac.createDynamicsCompressor()).connect(ac.destination)
 noise=ac.createBuffer(1,ac.sampleRate*5,ac.sampleRate)
 let data=noise.getChannelData(0)
 for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
 windBed=hiss(270).gain;surfBed=hiss(980,.46).gain;airBed=hiss(600,.55).gain
 nextBird=ac.currentTime+2
 }
 if(ac.state==='suspended')ac.resume().catch(()=>{})
}
function toggleSound(){
 sound=!sound
 try{localStorage.setItem('ridgewater.sound',sound?'on':'off')}catch{}
 unlock()
 if(master)level(master,sound?.8:0,.012)
}
for(let event of ['click','keydown'])document.addEventListener(event,unlock,true)
document.addEventListener('visibilitychange',()=>{
 if(master)level(master,sound&&!document.hidden?.8:0,.015)
})
function envelope(src,gain,vol,dur,delay,attack){
 let t=ac.currentTime+delay
 gain.gain.setValueAtTime(0,t)
 gain.gain.linearRampToValueAtTime(vol,t+attack)
 gain.gain.exponentialRampToValueAtTime(.00001,t+dur)
 src.stop(t+dur+.01)
}
function burst(freq,vol,dur,delay=0,attack=.003){
 let {src,gain}=hiss(freq)
 envelope(src,gain,vol,dur,delay,attack)
}
function tone(freq,vol,dur,delay=0,end=freq,attack=.001){
 let src=ac.createOscillator(),gain=ac.createGain(),t=ac.currentTime+delay
 src.frequency.setValueAtTime(freq,t);src.frequency.exponentialRampToValueAtTime(end,t+dur)
 src.connect(gain).connect(master);src.start(t)
 envelope(src,gain,vol,dur,delay,attack)
}
function ambience(){
 if(!master||!sound||document.hidden||!h)return
 let t=ac.currentTime
 if(t<nextMix)return
 nextMix=t+.12
 let coastal=[0,1,2,3,4,5,10,11,12,16,17].includes(pilot?idx:n)
 let swell=(1+sin(t*.84+.38*sin(t*.32)))*.5
 level(windBed,(.045+.006*abs(wind))*(1+.27*sin(t*1.42)+.18*sin(t*.48)),.45)
 level(surfBed,coastal?.014+.084*swell**2:.004,.65)
 let flying=phase==='flight'&&elapsed<flight.touch
 level(airBed,flying?.15*min(1,elapsed*4,(flight.touch-elapsed)*3):0,.075)
 if(t>nextBird&&phase==='ready'){
 let f=1650+Math.random()*800
 tone(f,.014,.21,0,f*1.42,.04);tone(f*1.36,.012,.18,.15,f*.88,.025)
 tone(f,.009,.14,.43,f*1.25,.02)
 nextBird=t+9+Math.random()*14
 }
}
function effect(type){
 if(!master||!sound||document.hidden)return
 switch(type){
 case 'Branches':
 burst(1900,.33,.52,0,.03)
 for(let j=0;j<10;j++)burst(2300+Math.random()*4100,.19,.085,j*.039)
 tone(930,.1,.04,.055,270);burst(3600,.42,.04,.055);break
 case 'Trunk':
 burst(800,.65,.095);tone(350,.32,.18,0,232);tone(612,.15,.115,.004,530);break
 case 'Sand':
 tone(135,.17,.14,0,58);burst(780,.43,.22);burst(3900,.24,.48,.016,.03);break
 case 'Water':
 burst(620,.52,.6,0,.025);burst(3100,.26,.72,.045,.08)
 for(let j=0;j<6;j++)tone(210+j*61,.056,.095,j*.05,480+j*95);break
 case 'Cup':
 for(let [delay,f,v] of [[0,1360,.17],[.064,910,.14],[.116,1540,.1],[.19,690,.09],[.229,1220,.05]]){
 tone(f,v,.113,delay,f*.94);tone(f*.44,v*.62,.08,delay);burst(2400,v,.05,delay)}
 break
 case 'Turf':burst(520,.21,.16);tone(150,.08,.09,0,82);break
 }
}
function soundFX(){
 cueIndex=0
 if(!master||!sound)return
 let c=flight.club
 if(c===13){tone(730,.102,.09);tone(1560,.043,.06);burst(2900,.095,.055);return}
 let [f,v,d]=c<3?[2640,.16,.34]:c<9?[1750,.12,.19]:[1160,.09,.11]
 burst(c<3?2100:3200,.54,.105);tone(f,v,d);tone(f*1.56,v*.48,d*.63)
 tone(420,.21,.096,0,120)
 if(flight.lie==='Sand')effect('Sand')
}
function shotAudio(){
 while(cueIndex<flight.cues.length&&flight.cues[cueIndex].time<=elapsed){
 let cue=flight.cues[cueIndex++]
 if(elapsed-cue.time<.12)effect(cue.type)
 }
}
function begin(){elapsed=0;phase='swing';since=performance.now();ui()}
function strike(p,e){flight=simulate(max(.01,p),e);begin()}
function wave(){return 1-abs(1-(performance.now()-since)/1350%2)}
let lock
function hit(){
 unlock()
 if(phase==='flight'){elapsed=flight.track.length/120;return}
 if(phase==='fly'){phase='ready';ui();return}
 if(phase==='ready'&&!addressed){
   if(chosen){addressed=true;ui()}
   return
 }
 if(phase==='ready'){if(mode===2)strike(power/100,0);else if(!mode){phase='power';since=performance.now();ui()}}
 else if(phase==='power'){lock=wave();phase='strike';since=performance.now();ui()}
 else if(phase==='strike')strike(lock,wave()*2-1)}
let s=$('swing')
s.onclick=hit
s.onpointerdown=e=>{if(!addressed||mode!==1||phase!=='ready')return;unlock();s.setPointerCapture(e.pointerId);pull={x:e.clientX,y:e.clientY,b:e.clientY,t:performance.now()}}
s.onpointermove=e=>{if(!pull)return;if(e.clientY>pull.b){pull.b=e.clientY;pull.t=performance.now()}$('meter').value=(pull.b-pull.y)/.29}
s.onpointerup=e=>{if(!pull)return;let {x,y,b,t}=pull;pull=null;if(b-e.clientY>8&&b-y>2)strike(min(1,(b-y)/29)*clamp((b-e.clientY)*4/max(1,performance.now()-t),.5,1),clamp((e.clientX-x)/55,-1,1));else ui()}
s.onpointercancel=()=>pull=null
onkeydown=e=>{if(panel.open||e.target.matches('select,input'))return;let k=e.key.toLowerCase()
 if(pilot&&'wasdqe'.includes(k)){auto=null;keys.add(k)}
 if(k===' '&&!e.repeat){e.preventDefault();if(pilot)auto=!auto;else hit()}
 if(!pilot&&k.startsWith('arrow'))setAim(aim+(k==='arrowleft'?-.5:.5))}
onkeyup=e=>keys.delete(e.key.toLowerCase())
onblur=()=>keys.clear()
function animate(t){
 ambience()
 let dt=min(.1,(t-last)/1000);last=t
 if(pilot){if(!panel.open)aerial(dt)}
 else{
 if(['power','strike'].includes(phase))$('meter').value=100*(phase==='power'?wave():1-wave())
 if(phase==='fly'&&t-since>=6100){phase='ready';ui()}
 if(phase==='swing'&&t-since>650){phase='flight';soundFX();ui()}
 if(phase==='flight'){elapsed+=dt*(elapsed<flight.touch?.5:1);shotAudio();if(elapsed*120>=flight.track.length){
 if(airBed)level(airBed,0,.02)
 finish()}}
 if(dirty||['flight','swing','fly'].includes(phase)){draw(t);dirty=false}}
 requestAnimationFrame(animate)}
let idleSheet
Promise.all(['idle.png','ridge.jpg','trees.png','turf.jpg','coast.png','p0.png','p1.png','p2.png','p3.png'].map(src=>new Promise((ok,no)=>{let im=new Image;im.onload=()=>ok(im);im.onerror=no;im.src=src}))).then(images=>{
 ;[idleSheet,sky,trees,turf,coast,...players]=images;build();onresize=resize;resize();hole(0);panel.close()
 let params=new URLSearchParams(location.search)
 if(location.pathname.endsWith('drone.html')||params.has('map')){tour(clamp(+params.get('hole')-1||0,0,17));if(params.has('map'))$('overview').click()}else picker()
 requestAnimationFrame(animate)
}).catch(e=>{panel.textContent='Could not load Ridgewater.';console.error(e)})
