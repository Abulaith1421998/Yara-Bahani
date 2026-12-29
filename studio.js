(()=>{
const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const pit=q('#pit'),tip=q('.info'),clamp=(n,a,b)=>Math.max(a,Math.min(n,b));
const palette=['#244e3e','#d1a26d','#f7eed9','#923f2e','#63806a','#38434a'];
const items=['Revit|R|Coordinating architectural drawings and building systems.','SketchUp|S|Testing volumes and spatial arrangements in 3D.','Rhino|Rh|Exploring complex surfaces and geometry.','CAD|C|Drawing precise plans, elevations and details.','Interiors|In|Planning circulation, finishes and furniture.','Models|M|Examining proportion and structure.','Light|L|Studying sunlight and shade.','Details|D|Preparing shop drawings for construction.','Arabic|ع|Communication in Arabic.','English|En|Communication in English.','Turkish|Tr|Communication in Turkish.','Planning|P|Organizing rooms, routes and open space.'];
let w,h,b,cols,active=false,started=false,tick=0,prev=0,until=0,grab=null;
const blocks=items.map((str,i)=>{
 const [name,letter,desc]=str.split('|'),el=document.createElement('button');
 el.className='cube';el.innerHTML='<strong aria-hidden="true">'+letter+'</strong>'+name;el.style.setProperty('--tone',palette[i%6]);el.style.setProperty('--fg',[1,2].includes(i%6)?'#2a3229':'#fff9ec');pit.append(el);
 const obj={el,x:0,y:0,vx:0,vy:0,a:0,delay:0};
 el.onclick=()=>tip.textContent=name+' — '+desc;
 el.onpointerdown=e=>{
 if(grab||(e.pointerType==='touch'&&!pit.classList.contains('touch-enabled')))return;el.setPointerCapture(e.pointerId);grab={obj,id:e.pointerId,x:e.clientX,y:e.clientY,t:performance.now()};obj.delay=0;obj.vx=obj.vy=0;el.click();wake()};
 el.onpointermove=e=>{if(grab?.obj!==obj||grab.id!==e.pointerId)return;const now=performance.now(),dt=Math.max(9,now-grab.t),dx=e.clientX-grab.x,dy=e.clientY-grab.y;obj.x=clamp(obj.x+dx,0,w-b);obj.y=clamp(obj.y+dy,0,h-b);obj.vx=clamp(dx*1000/dt,-1200,1200);obj.vy=clamp(dy*1000/dt,-1400,900);Object.assign(grab,{x:e.clientX,y:e.clientY,t:now})};
 el.onlostpointercapture=()=>{if(grab?.obj===obj){if(performance.now()-grab.t>90)obj.vx=obj.vy=0;grab=null;wake()}};
 el.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();obj.vx=e.key==='ArrowLeft'?-380:e.key==='ArrowRight'?380:0;obj.vy=e.key==='ArrowDown'?260:-510;wake()}};
 return obj
});
function render(){for(const o of blocks)o.el.style.transform='translate3d('+o.x+'px,'+o.y+'px,0) rotate('+o.a+'deg)'}
function size(){w=pit.clientWidth;h=pit.clientHeight;cols=w<610?4:6;b=Math.min(142,Math.floor(w/(cols+.55)),Math.floor(h/(12/cols+1.15)));for(const o of blocks)o.el.style.width=o.el.style.height=b+'px';if(started)arrange()}
function arrange(){grab=null;blocks.forEach((o,i)=>{Object.assign(o,{x:(w-cols*b)/2+i%cols*b,y:h-b*(1+Math.floor(i/cols)),vx:0,vy:0,a:0,delay:0})});until=0;render()}
function rain(){grab=null;blocks.forEach((o,i)=>{Object.assign(o,{x:clamp((i%cols+.5)*w/cols-b/2+Math.random()*18-9,0,w-b),y:-b,vx:(Math.random()-.5)*410,vy:50,a:(Math.random()-.5)*48,delay:i*.115})});render();wake()}
function wake(){until=4.5;if(active&&!tick){prev=performance.now();tick=requestAnimationFrame(loop)}}
function bound(o){if(o===grab?.obj)return;if(o.x<0||o.x>w-b){o.x=clamp(o.x,0,w-b);o.vx*=-.55}if(o.y>h-b){o.y=h-b;o.vy=o.vy>85?-o.vy*.31:0;o.vx*=.93}if(o.y<0&&o.vy<0){o.vy*=-.45}}
function step(dt){
 for(const o of blocks){if(o===grab?.obj)continue;if(o.delay>0){o.delay-=dt;continue}o.vy+=1770*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.a+=(clamp(o.vx/24,-15,15)-o.a)*dt*8;bound(o)}
 for(let pass=0;pass<6;pass++){
 for(let i=0;i<blocks.length;i++)for(let j=i+1;j<blocks.length;j++){
 const u=blocks[i],v=blocks[j];if(u.delay>0||v.delay>0)continue;
 const dx=v.x-u.x,dy=v.y-u.y,px=b-Math.abs(dx),py=b-Math.abs(dy);if(px<=0||py<=0)continue;
 const side=px<py,k=side?'x':'y',speed=side?'vx':'vy',sign=(side?dx:dy)>=0?1:-1,depth=side?px:py,m=u===grab?.obj?0:1,n=v===grab?.obj?0:1;
 u[k]-=sign*depth*m/(m+n);v[k]+=sign*depth*n/(m+n);
 const closing=(u[speed]-v[speed])*sign;
 if(closing>0){let force=sign*closing*(closing>100?1.32:1)/(m+n);u[speed]-=m*force;v[speed]+=n*force}
 if(!side&&pass===0){if(m)u.vx*=.95;if(n)v.vx*=.95}bound(u);bound(v)
 }}
}
function loop(t){tick=0;if(!active)return;let dt=Math.min(.10,(t-prev)/1000);prev=t;for(let i=0,n=Math.ceil(dt*160);i<n;i++)step(dt/n);render();until=Math.max(0,until-dt);if(grab||until>0)tick=requestAnimationFrame(loop);else if(blocks.some(o=>o.y<0))arrange()}
size();new ResizeObserver(()=>{if(w!==pit.clientWidth||h!==pit.clientHeight)size()}).observe(pit);
new IntersectionObserver(([e])=>{active=e.isIntersecting;if(!active){cancelAnimationFrame(tick);tick=0}else{if(!started){started=true;reduce?arrange():rain()}else if(until)wake()}},{threshold:.08}).observe(pit);
q('#shake').onclick=()=>{started=true;active=true;rain()};q('#tidy').onclick=()=>{started=true;arrange()};
all('[data-go]').forEach(btn=>btn.onclick=()=>{btn.focus({preventScroll:true});q('.project[data-project="'+btn.dataset.go+'"]').click();q('#project-modal').addEventListener('close',()=>btn.focus({preventScroll:true}),{once:true})});
const pad=q('#pad'),ctx=pad.getContext('2d');ctx.strokeStyle='#294437';ctx.lineWidth=4;ctx.lineCap='round';
function point(e){let r=pad.getBoundingClientRect();return [(e.clientX-r.left)*1000/r.width,(e.clientY-r.top)*650/r.height]}
pad.onpointerdown=e=>{if(e.pointerType==='touch'&&!pad.classList.contains('touch-enabled'))return;pad.setPointerCapture(e.pointerId);ctx.beginPath();ctx.moveTo(...point(e))};
pad.onpointermove=e=>{if(pad.hasPointerCapture(e.pointerId)){ctx.lineTo(...point(e));ctx.stroke()}};
q('#erase').onclick=()=>ctx.clearRect(0,0,1000,650);
q('#draw').onclick=()=>{q('#erase').click();ctx.stroke(new Path2D('M75 515H940 M165 515V265L530 110L845 230V515 M165 265L535 345L845 230 M535 345V515 M530 110L530 180L840 275 M165 310L535 380L845 275 M245 515V330 M330 515V345 M425 515V360 M615 515V355 M710 515V325 M770 515V300 M125 550H860 M95 585H885'))};q('#draw').click();
q('#lamp').onclick=()=>q('#lamp').setAttribute('aria-pressed',String(!q('.desk').classList.toggle('dark')));
all('.dismiss').forEach(el=>el.onclick=()=>el.closest('dialog').close());
function touchMode(el,button,offLabel){
 const set=on=>{el.classList.toggle('touch-enabled',on);button.setAttribute('aria-pressed',String(on));button.textContent=on?'Done':offLabel};
 button.onclick=()=>set(!el.classList.contains('touch-enabled'));
 new IntersectionObserver(([e])=>{if(!e.isIntersecting)set(false)}).observe(el);
}
touchMode(pad,q('#inkMode'),'Draw by touch');touchMode(pit,q('#dragMode'),'Drag blocks');
const film=q('#film');let slide=0,clock;
function show(){const el=all('.project')[slide%4];q('#film img').src=el.querySelector('img').src;q('#film p').textContent=el.querySelector('h3').textContent;if(!reduce)q('#film img').animate([{opacity:.3,transform:'scale(.96)'},{opacity:1,transform:'scale(1)'}],{duration:900});slide++}
function play(){clock=setInterval(show,3200);q('#pauseFilm').textContent='Pause'}
q('#watch').onclick=()=>{film.showModal();slide=0;show();play()};film.onclose=()=>{clearInterval(clock);clock=null};
q('#pauseFilm').onclick=()=>{if(clock){clearInterval(clock);clock=null;q('#pauseFilm').textContent='Play'}else play()};
const tower=q('#tower'),tc=q('#tower canvas').getContext('2d');let floors,x,end,start,raf;
function game(t){const base=floors.at(-1),width=base[1];x=(1+Math.sin((t-start)*(.002+floors.length*.00027)))*(320-width)/2;tc.clearRect(0,0,320,350);floors.forEach(([l,w],i)=>{tc.fillStyle=palette[i%2?1:0];tc.fillRect(l,328-i*23,w,22)});tc.fillStyle='#a95439';tc.fillRect(x,328-floors.length*23,width,22);if(!end)raf=requestAnimationFrame(game)}
function reset(){floors=[[85,150]];start=performance.now();end=false;q('#drop').textContent='Place floor';q('#tower p').textContent='Align each floor with the one below.';game(start)}
q('#game').onclick=()=>{tower.showModal();reset()};tower.onclose=()=>cancelAnimationFrame(raf);
q('#drop').onclick=()=>{if(end)return reset();let [l,w]=floors.at(-1),overlap=w-Math.abs(l-x);if(overlap>0)floors.push([Math.max(l,x),overlap]);end=overlap<=0||floors.length>=15;q('#tower p').textContent=(end?'Final height: ':'Height: ')+(floors.length-1)+(floors.length===2?" floor":" floors");if(end){cancelAnimationFrame(raf);q('#drop').textContent='Play again'}};
let page=0;const cards=all('.timeline .job');function select(n){page=(n+cards.length)%cards.length;cards.forEach((el,i)=>el.hidden=i!==page);q('#fileCount').textContent=(page+1)+' / '+cards.length;if(!reduce)cards[page].animate([{transform:'rotateX(-55deg)',opacity:.15},{transform:'rotateX(0)',opacity:1}],{duration:450})}select(0);q('#nextFile').onclick=()=>select(page+1);q('#backFile').onclick=()=>select(page-1);
q('#copy').onclick=async()=>{try{await navigator.clipboard.writeText('ybahani99@gmail.com');q('#copy').textContent='Email copied'}catch{q('#copy').textContent='ybahani99@gmail.com'}};
})();
