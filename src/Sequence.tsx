import {useEffect,useRef,useState} from 'react'
import gsap from 'gsap'
import villa from './assets/villa.jpg';import edges from './assets/edges.png'
// traced on the photograph (1456x819): [points, massing fill]
const F=[['912,10 1456,262 1456,489 964,393','#B9B7AF'],['912,10 506,478 562,477 900,62','#77776f'],['900,62 964,393 912,10','#8d8c84'],['643,398 912,180 938,348 643,495','#A9B99F'],['506,566 940,338 964,393 640,556 570,580 506,584','#cbc9c0'],['506,584 964,393 1456,489 1390,520 964,456 655,560','#66665f'],['655,560 964,456 966,718 655,685','#A9B99F'],['964,456 1018,458 1020,722 966,720','#d8d6ce'],['1018,470 1358,516 1358,698 1020,718','#8fa085'],['570,580 642,578 642,676 570,678','#9b9a92']]
const G=['M0 678H570','M410 668L0 790','M410 668V682L0 815','M643 398V495M688 366V475M715 345V464M747 320V450M790 285V420M842 250V390M905 196V356','M685 550V690M713 540V692M750 528V695M805 505V698M880 485V710M1115 480V715M1210 495V708M1278 505V702']
const STAGES=['Technical blueprint','Wireframe','3D massing','Visualization']
export default function Sequence(){
 const ref=useRef<HTMLElement>(null),[s,set]=useState(0),[narrow,setN]=useState(innerWidth<700)
 useEffect(()=>{const f=()=>setN(innerWidth<700);addEventListener('resize',f);return()=>removeEventListener('resize',f)},[])
 useEffect(()=>{
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){set(3);return}
  const c=gsap.context(()=>{
   gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:ref.current,start:'top top',end:'bottom bottom',scrub:.4,onUpdate:x=>set(x.progress<.27?0:x.progress<.5?1:x.progress<.74?2:3)}})
    .fromTo('.ln',{strokeDashoffset:1},{strokeDashoffset:0,duration:2.4,stagger:.08})
    .fromTo('.wire',{attr:{width:0}},{attr:{width:1456},duration:2},2.4)
    .fromTo('.mass',{opacity:0,y:60},{opacity:.95,y:0,duration:1,stagger:.12},4.6)
    .fromTo('.real',{attr:{height:0,y:819}},{attr:{height:819,y:0},duration:2.4},7)
    .to({},{duration:.8})
  },ref)
  return()=>c.revert()
 },[])
 return <section ref={ref} id="process" className="h-[420vh] motion-reduce:h-svh">
  <div className="sticky top-0 h-svh flex flex-col bg-paper pt-16">
   <div className="pad flex flex-wrap items-end justify-between gap-2"><h2 className="!text-[clamp(2.4rem,6vw,6rem)]">Line becomes place</h2></div>
   <svg className="flex-1 min-h-0 w-full my-4" viewBox={narrow?'490 0 966 819':'0 0 1456 819'} preserveAspectRatio={narrow?'xMidYMid meet':'xMidYMid slice'} role="img" aria-label="A building shown as blueprint, wireframe, massing model and photograph as you scroll">
    <defs><pattern id="gr" width="52" height="52" patternUnits="userSpaceOnUse"><path d="M52 0H0V52" fill="none" stroke="#B9B7AF" strokeWidth=".7"/></pattern><clipPath id="w"><rect className="wire" width="1456" height="819"/></clipPath><clipPath id="r"><rect className="real" width="1456" height="819"/></clipPath></defs>
    <rect width="1456" height="819" fill="url(#gr)"/>
    <image href={edges} width="1456" height="819" clipPath="url(#w)" style={{mixBlendMode:'multiply'}} opacity=".75"/>
    {F.map(([p,f])=><polygon key={p} className="mass" points={p} fill={f}/>)}
    <g fill="none" stroke="#242522" strokeWidth="1.6">{F.map(([p])=><path key={p} className="ln" pathLength={1} strokeDasharray="1" d={'M'+p+'Z'}/>)}{G.map(d=><path key={d} className="ln" pathLength={1} strokeDasharray="1" d={d}/>)}
     <path className="ln" pathLength={1} strokeDasharray="1" stroke="#7d9070" d="M506 760H1456M506 748v24M966 748v24M1455 748v24M480 10V678M468 10h24M468 678h24"/></g>
    <image href={villa} width="1456" height="819" clipPath="url(#r)"/>
   </svg>
   <ol className="pad grid grid-cols-4 gap-2 pb-4">{STAGES.map((t,i)=><li key={t} aria-current={s===i?'step':undefined} className={'note border-t-4 pt-2 '+(i<=s?'border-ink':'border-stone')}>{t}</li>)}</ol>
  </div>
 </section>
}
