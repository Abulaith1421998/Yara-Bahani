import {useEffect,useRef} from 'react'
import gsap from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger';import Lenis from 'lenis'
import Sequence from './Sequence'
import hero from './assets/hero.jpg';import band from './assets/band.jpg'
gsap.registerPlugin(ScrollTrigger)
const JOBS=[['2023 — now','Senior Architect','We BuildLB','Extensions, alterations, restoration and conservation, from first 3D concept to handover.'],['2023','Head of Department of Architects','Raed Reda Architects','Residential, commercial and institutional projects, construction documents and consultant coordination. January to November.'],['2022 — 23','Junior Architect','Hashem Consulting Associates','Drawing sets, renderings and construction administration.'],['2022 — 23','Interior Architect','Private Projects','Private interiors: early design, plans and 3D shots.'],['2021 — 23','Architect','Freelance','Plans, sections, elevations; plumbing and electrical in Revit.'],['2021 — 22','Project Architect','Baydoun Design','One-month contract on an African development project, led remotely.'],['2021 — 22','3D Designer','Remote','Interior shots for a wood design company.']]
const SKILLS=['Architectural design','Sustainable architecture','3D visualization','Shop drawings','Revit','SketchUp','Rhino','Autodesk programs','AI design tools','Interior design','Spatial planning']
const TB=[['Education','Near East University, Architecture','2019 — 21'],['','Siblin Training Center, Assistant Architect','2017 — 19'],['Training','Revit Course','2025'],['','Social Media Marketing','2021'],['','Biophilic Design','2020'],['','Nonviolent Communication','2019'],['','Microsoft Office Tools','2019'],['','Life Skills','2018'],['','Scout Leader','2017'],['Languages','Arabic, English, Turkish','']]
// Add a project: set img and title
const WORKS:{img?:string;title?:string;c:string}[]=[{c:'md:col-span-7 aspect-[4/3]'},{c:'md:col-span-4 md:col-start-9 aspect-[3/4] md:mt-40'},{c:'md:col-span-4 md:col-start-2 aspect-square md:-mt-24'},{c:'md:col-span-6 md:col-start-7 aspect-[16/9] md:mt-24'}]
export default function App(){
 const root=useRef<HTMLDivElement>(null),cur=useRef<HTMLDivElement>(null)
 useEffect(()=>{
  const move=(e:PointerEvent)=>{cur.current!.style.opacity='1';gsap.to(cur.current,{x:e.clientX,y:e.clientY,duration:.25});cur.current!.classList.toggle('big',!!(e.target as Element).closest('a,.hov'))}
  addEventListener('pointermove',move)
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return()=>removeEventListener('pointermove',move)
  const l=new Lenis({anchors:true});l.on('scroll',ScrollTrigger.update)
  const tick=(t:number)=>l.raf(t*1000);gsap.ticker.add(tick)
  const c=gsap.context(()=>{
   gsap.from('.rise>span',{yPercent:110,duration:1.3,stagger:.15,ease:'power4.out'})
   gsap.from('.open',{clipPath:'inset(100% 0 0 0)',duration:1.6,ease:'power4.inOut'})
   gsap.utils.toArray<HTMLElement>('.clip').forEach(e=>gsap.from(e,{clipPath:'inset(0 100% 0 0)',duration:1.2,ease:'power4.inOut',scrollTrigger:{trigger:e,start:'top 85%'}}))
   gsap.utils.toArray<HTMLElement>('.par').forEach(e=>gsap.fromTo(e,{yPercent:-7},{yPercent:7,ease:'none',scrollTrigger:{trigger:e.parentElement,scrub:true}}))
  },root)
  return()=>{c.revert();gsap.ticker.remove(tick);l.destroy();removeEventListener('pointermove',move)}
 },[])
 return <div ref={root}>
  <div ref={cur} className="cursor" aria-hidden/>
  <header className="pad fixed inset-x-0 top-0 z-30 flex justify-between items-center bg-paper border-b border-ink/20 h-14">
   <a href="#top" className="font-serif text-2xl whitespace-nowrap">YB</a>
   <nav className="note flex gap-3 sm:gap-8">{[['process','Process'],['about','About'],['experience','Experience'],['work','Work'],['contact','Contact']].map(([h,n])=><a key={h} href={'#'+h} className="py-3 hover:underline underline-offset-4">{n}</a>)}</nav>
  </header>
  <main>
  <section id="top" className="h-svh min-h-[34rem] pt-14 flex flex-col">
   <h1 className="sr-only">Yara Bahani, Architectural Engineer</h1>
   <div aria-hidden className="pad flex items-end justify-between pt-3"><p className="rise overflow-hidden font-serif text-[31vw] md:text-[24vw] leading-[.8] pt-[.06em]"><span className="block">YARA</span></p><p className="note hidden md:block pb-3 text-right">33.27° N, 35.20° E<br/>Tyre, Lebanon<br/>Architectural Engineer</p></div>
   <div className="open relative flex-1 min-h-0 mt-3 overflow-hidden bg-ink">
    <img src={hero} alt="Concrete and glass building beside reflecting pools at sunset" className="photo par absolute inset-x-0 -top-[8%] w-full h-[116%] object-cover brightness-75"/>
    <p className="note pad absolute top-4 inset-x-0 text-paper flex justify-between gap-4"><span className="md:hidden">33.27° N, 35.20° E<br/>Architectural Engineer</span><span className="hidden md:block bg-ink px-2">Designing spaces. Shaping experiences.</span></p>
    <p aria-hidden className="rise pad absolute bottom-0 inset-x-0 overflow-hidden text-right pb-2 font-serif text-paper text-[23vw] md:text-[19vw] leading-[.8] pt-2"><span className="block">BAHANI</span></p>
   </div>
  </section>
  <Sequence/>
  <section id="about" className="pad py-28 grid md:grid-cols-12 gap-x-6 gap-y-14 bg-sage">
   <h2 className="md:col-span-12">Architecture is more than designing buildings.</h2>
   <div className="md:col-span-6"><p className="font-serif text-3xl md:text-4xl lg:text-5xl !leading-tight">Senior-level architectural designer and sustainable architect, 6+ years across the full design lifecycle.</p><p className="mt-8 max-w-md">Designs that are high-performance and resource-responsible, taken from the first brief to documentation.</p></div>
   <ul className="md:col-span-5 md:col-start-8 border-t-2 border-ink">{['Spatial organization','Architectural planning','Sustainable design','CAD and 3D modeling','Shop drawings','Visualization','AI-assisted design tools'].map(x=><li key={x} className="border-b border-ink/30 py-3 font-serif text-2xl">{x}</li>)}</ul>
  </section>
  <section id="experience" className="pad py-32">
   <h2 className="md:text-right">Experience</h2>
   <ol className="mt-16 border-t-2 border-ink">{JOBS.map(([y,r,w,t])=><li key={w} className="hov grid md:grid-cols-12 gap-x-6 gap-y-2 py-8 border-b border-ink/30 transition-colors duration-500 hover:bg-ink hover:text-paper md:px-4">
    <p className="md:col-span-3 font-serif text-4xl md:text-3xl lg:text-5xl whitespace-nowrap">{y}</p><div className="md:col-span-5"><h3 className="text-3xl">{w}</h3><p className="note mt-2">{r}</p></div><p className="md:col-span-4 max-w-md">{t}</p></li>)}</ol>
  </section>
  <section aria-label="Architecture" className="relative h-[85vh] overflow-hidden"><img src={band} alt="Cantilevered concrete house above a dark pool" className="photo par absolute w-full h-[116%] -top-[8%] object-cover"/></section>
  <section id="skills" className="pad py-32 bg-ink text-paper"><h2 className="sr-only">Expertise</h2>
   <ul className="font-serif text-[clamp(2.4rem,7vw,7.5rem)] leading-[1.1] flex flex-wrap items-baseline gap-x-8">{SKILLS.map((s,i)=><li key={s} className={'hov transition-colors hover:text-sage '+(i%3===1?'text-stone':'')}>{s}<span aria-hidden className="text-sage"> /</span></li>)}</ul>
  </section>
  <section id="work" className="pad py-32">
   <h2>Selected works</h2>
   <div className="mt-16 grid md:grid-cols-12 gap-6">{WORKS.map((w,i)=><figure key={i} className={'clip hov group relative overflow-hidden bg-stone/50 '+w.c}>
     {w.img?<img src={w.img} alt={w.title} className="size-full object-cover transition-transform duration-700 group-hover:scale-105"/>:<svg aria-hidden className="size-full transition-transform duration-700 group-hover:scale-110" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" stroke="#242522" strokeOpacity=".35"><path vectorEffect="non-scaling-stroke" d="M0 0L100 100M100 0L0 100M8 8H92V92H8Z"/></svg>}
     <figcaption className="note absolute left-0 bottom-0 bg-paper px-3 py-2">{w.title??`Placeholder ${i+1}: project photo to be added`}</figcaption></figure>)}</div>
  </section>
  <section className="pad pb-32"><h2 className="!text-[clamp(2.4rem,5vw,5rem)] mb-10">Education and training</h2>
   <dl className="border-2 border-ink">{TB.map(([k,v,y])=><div key={v} className="grid grid-cols-[1fr_auto] md:grid-cols-[1fr_3fr_1fr] border-b border-ink/30 last:border-0"><dt className="note max-md:col-span-2 px-4 pt-3 md:border-r border-ink/30">{k}</dt><dd className="px-4 py-3">{v}</dd><dd className="note px-4 py-3 text-right">{y}</dd></div>)}</dl>
  </section>
  </main>
  <footer id="contact" className="pad pt-32 pb-8 bg-ink text-paper">
   <h2 className="!text-[clamp(3rem,11vw,11rem)]">Have a space in mind? Let’s design it.</h2>
   <a href="mailto:ybahani99@gmail.com" className="block mt-16 border-y border-sage py-6 font-serif text-[clamp(1.5rem,6vw,5rem)] break-all hover:bg-sage hover:text-ink transition-colors">ybahani99@gmail.com</a>
   <div className="note mt-8 flex flex-wrap justify-between gap-6"><a className="py-3" href="tel:+96181781121">+961 81 781 121</a><a className="py-3" href="tel:+96181565198">+961 81 565 198</a><p className="py-3">Borj Al-Chemali, Tyre, Lebanon</p><a className="py-3" href="#top">Back to top</a></div>
  </footer>
 </div>
}
