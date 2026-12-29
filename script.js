(() => {
  "use strict";
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.classList.add("js-ready");
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: .12 });
  document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));
  const progress = document.querySelector(".progress");
  const hero = document.querySelector(".hero-image");
  const heroImg = hero.querySelector("img");
  let queued = false;
  function onScroll(){
    const total = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (total > 0 ? 100*window.scrollY/total : 0) + "%";
    if(!reduced){const rect=hero.getBoundingClientRect(); if(rect.bottom>0 && rect.top<innerHeight){heroImg.style.transform="translateY("+ Math.max(-18, Math.min(20, (innerHeight/2-rect.top)/35))+"px) scale(1.075)";}}
    queued=false;
  }
  window.addEventListener("scroll",()=>{if(!queued){queued=true;requestAnimationFrame(onScroll);}}, {passive:true}); onScroll();
  const menuToggle = document.querySelector(".menu-toggle"), nav = document.getElementById("nav");
  function closeMenu(){menuToggle.setAttribute("aria-expanded","false");nav.classList.remove("open")}
  menuToggle.addEventListener("click",()=>{const open=menuToggle.getAttribute("aria-expanded")==="true"; if(open)closeMenu();else{menuToggle.setAttribute("aria-expanded","true");nav.classList.add("open");}});
  nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu));
  window.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu();});
  const sectionObserver = new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){nav.querySelectorAll("a").forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+entry.target.id))}})}, {rootMargin:"-15% 0px -65% 0px"});
  ["about","process","work","experience","contact"].forEach(id=>sectionObserver.observe(document.getElementById(id)));

  // An original architectural diagram, drawn live from simple geometry.
  const canvas = document.getElementById("drawing"), ctx = canvas.getContext("2d");
  let stage=0, frame;
  const labels=["TECHNICAL BLUEPRINT","WIREFRAME","3D MASSING","VISUALIZATION"];
  const codes=["PLAN / 01","AXONOMETRIC / 02","MODEL / 03","CONCEPT / 04"];
  const stages=[
    ["Clarity begins on paper.","Translate the brief into an architectural plan. Organize circulation, proportion and the relationship between spaces."],
    ["Geometry in three dimensions.","Translate the plan into a spatial framework, exploring volume, height, structure and the connections between spaces."],
    ["Form takes shape.","Study the relationships between solid and void, massing, sun exposure and the scale of the building against its context."],
    ["A space to experience.","Bring materials, atmosphere and light together to communicate the intended experience of the design."]
  ];
  function line(a,b,color="#b2c8bc",width=1){ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()}
  function rect(x,y,w,h,color="#adc7ba",lw=2){ctx.strokeStyle=color;ctx.lineWidth=lw;ctx.strokeRect(x,y,w,h)}
  function txt(t,x,y,size=12,color="#b4c9bd"){ctx.font=size+"px monospace";ctx.fillStyle=color;ctx.fillText(t,x,y)}
  function poly(points,color,fill=false,lw=1){ctx.beginPath();points.forEach((v,i)=>i?ctx.lineTo(v[0],v[1]):ctx.moveTo(v[0],v[1]));ctx.closePath();ctx.lineWidth=lw;ctx.strokeStyle=color;if(fill){ctx.fillStyle=fill;ctx.fill()}ctx.stroke()}
  function background(){ctx.clearRect(0,0,1000,700);ctx.fillStyle="#233c32";ctx.fillRect(0,0,1000,700);for(let x=0;x<=1000;x+=25)line([x,0],[x,700],x%100===0?"#456052":"#2d473c",.7);for(let y=0;y<=700;y+=25)line([0,y],[1000,y],y%100===0?"#456052":"#2d473c",.7);rect(32,32,936,636,"#648173",1);txt("RESIDENTIAL STUDY",56,64,15);txt("CONCEPT DRAWING  /  NOT FOR CONSTRUCTION",56,85,11,"#809e8d");line([56,100],[944,100],"#698476",1)}
  function dimension(x1,y1,x2,y2,label){ctx.save();ctx.setLineDash([6,5]);line([x1,y1],[x2,y2],"#89aa97",1);ctx.restore();const horizontal=Math.abs(x1-x2)>Math.abs(y1-y2);if(horizontal){line([x1,y1-9],[x1,y1+9]);line([x2,y2-9],[x2,y2+9]);txt(label,(x1+x2)/2-label.length*3.4,y1-9)}else{line([x1-9,y1],[x1+9,y1]);line([x2-9,y2],[x2+9,y2]);ctx.save();ctx.translate(x1-9,(y1+y2)/2+label.length*3);ctx.rotate(-Math.PI/2);txt(label,0,0);ctx.restore()}}
  function plan(p){background();ctx.save();ctx.globalAlpha=p;const wall="#d2e0d4",inner="#88af99";
    rect(190,165,620,370,wall,3);rect(201,176,598,348,wall,1);rect(465,285,150,155,"#9abb9f",2);ctx.fillStyle="#345647";ctx.fillRect(467,287,146,151);txt("COURT",516,369,13);
    [[345,176,345,285],[345,285,465,285],[345,355,345,524],[201,355,345,355],[615,285,799,285],[615,440,799,440],[690,440,690,524],[465,440,465,524]].forEach(v=>line(v.slice(0,2),v.slice(2),wall,3));
    rect(220,192,109,138,inner,1);rect(225,198,85,48,inner,1);rect(234,204,29,25,inner);rect(266,204,29,25,inner);rect(216,377,90,120,inner);rect(224,385,75,25,inner);rect(224,467,75,25,inner);
    rect(633,307,142,108,inner);rect(642,319,35,74,inner);rect(731,320,35,73,inner);rect(686,338,40,44,inner);
    rect(366,198,78,50,inner);rect(366,252,78,12,inner);rect(482,193,118,73,inner);for(let i=0;i<8;i++)line([494+i*12,198],[494+i*12,261],inner,.8);
    rect(635,195,145,65,inner);rect(647,203,75,38,inner);rect(727,203,43,38,inner);
    rect(482,460,95,52,inner);rect(626,461,50,50,inner);rect(708,460,72,49,inner);
    [[361,287,361,318],[466,301,466,332],[618,449,649,449],[690,475,690,507],[345,325,345,355]].forEach(v=>line(v.slice(0,2),v.slice(2),"#233c32",5));
    txt("ENTRY",365,337,13);txt("LIVING",682,365,13);txt("PRIVATE",246,338,11);txt("KITCHEN",372,231,11);txt("SERVICE",711,496,11);
    dimension(190,144,810,144,"18.60 m");dimension(166,165,166,535,"11.10 m");dimension(190,566,345,566,"4.65");dimension(345,566,615,566,"8.10");dimension(615,566,810,566,"5.85");for(const x of [190,345,615,810])line([x,536],[x,577],"#759783",.8);
    ctx.beginPath();ctx.arc(540,335,25,0,Math.PI*2);ctx.strokeStyle=inner;ctx.stroke();for(let i=0;i<10;i++){let a=i*Math.PI/5;line([540,335],[540+Math.cos(a)*25,335+Math.sin(a)*25],"#6d9980",.7)};txt("N",900,145,15);line([906,195],[906,153],wall,2);poly([[906,150],[899,166],[913,166]],wall,wall);line([868,622],[940,622],wall,2);for(let i=0;i<4;i++){rect(868+i*18,617,18,10,wall,.7)}txt("SCALE STUDY",861,644,10);ctx.restore();}
  function wireframe(p){background();ctx.save();ctx.globalAlpha=p;const iso=(x,y,z)=>[500+(x-y)*2.12,418+(x+y)*.91-z*2.15];
    function block(x,y,z,w,d,h,fillColor){const vs=[[x,y,z],[x+w,y,z],[x+w,y+d,z],[x,y+d,z],[x,y,z+h],[x+w,y,z+h],[x+w,y+d,z+h],[x,y+d,z+h]].map(v=>iso(...v));const c="#b5cbbb";for(const face of [[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7],[4,5,6,7]])poly(face.map(i=>vs[i]),c,fillColor||false,1.3);for(let i=0;i<4;i++)line(vs[i],vs[i+4],c,1.7);}
    for(let i=-135;i<=135;i+=15){line(iso(i,-115,0),iso(i,115,0),"#698d78",.7);line(iso(-135,i,0),iso(135,i,0),"#698d78",.7);}
    block(-120,-65,0,220,130,6,"#314e40");block(-114,-49,6,68,101,43,"#375346");block(-44,-49,6,132,31,43,"#395c4b");block(45,-18,6,43,70,43,"#375346");block(-114,-49,49,159,36,26,"#496454");
    for(let i=-110;i<35;i+=12){line(iso(i,-13,49),iso(i,-13,75),"#e0e8d9",1);line(iso(i,-13,53),iso(i,-13,70),"#8fae9a",.8)}for(let i=-10;i<50;i+=10)line(iso(88,i,9),iso(88,i,48),"#d0decc",1);
    poly([iso(-40,-6,6),iso(36,-6,6),iso(36,48,6),iso(-40,48,6)],"#b8d5be","#29483a",1.3);
    const a=iso(-114,-49,75);line(a,[180,160],"#93ac9a",1);txt("CANTILEVERED VOLUME",180,150,12);
    const b=iso(5,20,6);line(b,[775,560],"#93ac9a",1);txt("OPEN COURTYARD",770,582,12);txt("AXONOMETRIC STUDY",60,642,13);ctx.restore();}
  function drawStage(n){cancelAnimationFrame(frame);const start=performance.now();function render(now){const p=reduced?1:Math.min(1,(now-start)/650);const ease=1-Math.pow(1-p,3);if(n===0)plan(ease);else wireframe(ease);if(p<1)frame=requestAnimationFrame(render)}frame=requestAnimationFrame(render)}
  const steps=[...document.querySelectorAll(".steps button")];
  const model=document.getElementById("stage-model"),final=document.getElementById("stage-final");
  function setStage(n){stage=(n+4)%4;steps.forEach((b,i)=>{b.setAttribute("aria-selected",String(i===stage));b.tabIndex=i===stage?0:-1;b.querySelector(".step-indicator").textContent=i===stage?"−":"+"});model.classList.toggle("show",stage===2);final.classList.toggle("show",stage===3);canvas.style.opacity=stage<2?"1":"0";canvas.setAttribute("aria-hidden",stage>=2?"true":"false");model.setAttribute("aria-hidden",stage!==2?"true":"false");final.setAttribute("aria-hidden",stage!==3?"true":"false");document.getElementById("visual-label").textContent=labels[stage];document.getElementById("visual-code").textContent=codes[stage];const detail=document.getElementById("stage-detail");detail.setAttribute("aria-labelledby","step-"+stage);detail.querySelector("h3").textContent=stages[stage][0];detail.querySelector("p").textContent=stages[stage][1];document.getElementById("step-count").textContent="0"+(stage+1)+" / 04";if(stage<2)drawStage(stage)}
  steps.forEach((b,i)=>{b.addEventListener("click",()=>setStage(i));b.addEventListener("keydown",e=>{if(["ArrowDown","ArrowRight","ArrowUp","ArrowLeft","Home","End"].includes(e.key)){e.preventDefault();let next=e.key==="Home"?0:e.key==="End"?3:i+(/Down|Right/.test(e.key)?1:-1);setStage(next);steps[stage].focus()}})});
  document.getElementById("next-stage").addEventListener("click",()=>setStage(stage+1));setStage(0);

  const data=[
    {title:"Courtyard residence",category:"Architecture · Materiality",image:"hero.webp",description:"A visual investigation of a courtyard typology, where limestone volumes, generous glazing and a sheltered outdoor room create a dialogue between privacy and openness."},
    {title:"Quiet interiors",category:"Interior design · Spatial planning",image:"interior.webp",description:"An exploration of tactile natural materials, carefully controlled daylight and calm indoor spaces arranged around a planted courtyard."},
    {title:"Architecture & nature",category:"Sustainable design · Landscape",image:"sustainability.webp",description:"A concept study in passive environmental design, considering shading, vegetation and material choices in a Mediterranean architectural setting."},
    {title:"Form in development",category:"Concept design · 3D modeling",image:"model.webp",description:"A physical-model visual study exploring architectural proportions, building volumes, site relationships and how concepts evolve through iteration."}
  ];
  const modal=document.getElementById("project-modal");let activeProject=0,origin;
  function showProject(i){activeProject=(i+data.length)%data.length;const d=data[activeProject];document.getElementById("modal-image").src="assets/"+d.image;document.getElementById("modal-image").alt=d.title+" conceptual imagery";document.getElementById("modal-title").textContent=d.title;document.getElementById("modal-category").textContent=d.category;document.getElementById("modal-description").textContent=d.description;document.getElementById("modal-count").textContent="0"+(activeProject+1)+" / 04";}
  document.querySelectorAll(".project").forEach(b=>b.addEventListener("click",()=>{origin=b;showProject(Number(b.dataset.project));modal.showModal();document.body.style.overflow="hidden";modal.querySelector(".modal-close").focus();}));
  modal.querySelector(".modal-close").addEventListener("click",()=>modal.close());
  modal.addEventListener("click",e=>{if(e.target===modal)modal.close()});
  modal.addEventListener("close",()=>{document.body.style.overflow="";origin?.focus()});
  document.getElementById("prev-project").addEventListener("click",()=>showProject(activeProject-1));document.getElementById("next-project").addEventListener("click",()=>showProject(activeProject+1));
  modal.addEventListener("keydown",e=>{if(e.key==="ArrowLeft")showProject(activeProject-1);if(e.key==="ArrowRight")showProject(activeProject+1)});
  document.getElementById("year").textContent=String(new Date().getFullYear());
})();
