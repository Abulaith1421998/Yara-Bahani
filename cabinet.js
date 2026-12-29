(()=>{
const q=s=>document.querySelector(s),cab=q('.cabinet'),open=q('#openCab'),shelf=q('#models'),surface=q('.surface'),lamp=q('#light'),sound=q('.sound');
let inside=false,lit=true,enabled=false,audio;
function fx(door=false){
 if(!enabled)return;
 try{
 audio=audio||new (window.AudioContext||window.webkitAudioContext)();
 audio.resume();
 const knock=(delay,rate,duration,level)=>{
 const buf=audio.createBuffer(1,Math.ceil(audio.sampleRate*duration),audio.sampleRate), samples=buf.getChannelData(0);
 for(let i=0;i<samples.length;i++){const t=i/audio.sampleRate;samples[i]=(Math.random()*2-1)*Math.exp(-5*t/duration)*Math.min(1,t*900)}
 const source=audio.createBufferSource(),filter=audio.createBiquadFilter(),gain=audio.createGain();
 filter.type='lowpass';filter.frequency.value=rate;filter.Q.value=3;gain.gain.value=level;source.buffer=buf;source.connect(filter).connect(gain).connect(audio.destination);source.start(audio.currentTime+delay)
 };
 knock(0,door?700:1750,.11,.38);
 if(door){knock(.065,350,.38,.55);knock(.12,680,1.22,.11);knock(1.05,310,.27,.54)}
 }catch{enabled=false;sound.hidden=true}
}
sound.onclick=()=>{enabled=!enabled;sound.setAttribute('aria-pressed',String(enabled));sound.querySelector('span').textContent=enabled?'Sound on':'Sound off';fx()};
function toggle(){
 if(inside && matchMedia('(max-aspect-ratio:1/1)').matches && scrollY>0)window.scrollTo({top:0,behavior:'instant'});
 inside=!inside;fx(true);
 cab.classList.toggle('opened',inside);shelf.inert=!inside;surface.disabled=inside;open.setAttribute('aria-expanded',String(inside));open.textContent=inside?'Close cabinet':'Open cabinet';lamp.hidden=!inside;
 if(!inside){shelf.scrollTop=0;open.focus({preventScroll:true})}
 else if(open.matches(':focus-visible'))shelf.querySelector('button').focus({preventScroll:true})
}
surface.onclick=open.onclick=toggle;
lamp.onclick=()=>{fx();lit=!lit;cab.classList.toggle('dim',!lit);lamp.setAttribute('aria-pressed',String(lit));lamp.querySelector('span').textContent=lit?'Lights on':'Lights off'};
document.querySelectorAll('[data-study]').forEach(btn=>btn.onclick=()=>{fx();btn.focus({preventScroll:true});q('.project[data-project="'+btn.dataset.study+'"]').click()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&inside&&!q('dialog').open&&cab.getBoundingClientRect().bottom>100&&!q('#nav').classList.contains('open'))toggle()});
new IntersectionObserver(([e])=>document.body.classList.toggle('at-cab',e.isIntersecting),{rootMargin:'-90px 0px 0px'}).observe(cab);
})();
