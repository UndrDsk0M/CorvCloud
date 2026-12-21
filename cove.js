(() => {
 const root=document.documentElement;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const hero=document.querySelector('.hero');
 const inner=document.querySelector('.hero-inner');
 const sea=document.querySelector('#sea-tide');
 const folder=document.querySelector('#sea-folder');
 const wake=document.querySelector('#folder-wake');
 const shadow=document.querySelector('#folder-shadow');
 const steps=[...document.querySelectorAll('.guide-step')];
 const links=[...document.querySelectorAll('.step-nav a')];
 const clip=(v)=>Math.max(0,Math.min(1,v));
 const smooth=(v)=>{const t=clip(v);return t*t*(3-2*t);};
 if(sea) root.classList.add('has-tide');
 function frame(t){
   const swell=smooth(t/.43);
   const retreat=smooth((t-.47)/.53);
   const shore=-127*swell+162*retreat;
   const float=smooth((t-.34)/.63);
   const fade=1-smooth((t-.77)/.22);
   const x=219+362*float, y=238-82*float+7*Math.sin(17*float)*Math.sin(Math.PI*float);
   const angle=-11+26*float+7*Math.sin(11*float)*Math.sin(Math.PI*float);
   const location='translate('+x.toFixed(2)+' '+y.toFixed(2)+')';
   sea.setAttribute('transform','translate('+shore.toFixed(2)+' 0)');
   folder.setAttribute('transform',location+' rotate('+angle.toFixed(2)+')');
   folder.setAttribute('opacity',fade.toFixed(3));
   wake.setAttribute('transform',location+' rotate(-11)');
   wake.setAttribute('opacity',(smooth((t-.41)/.20)*fade*.82).toFixed(3));
   shadow.setAttribute('opacity',(.19*(1-smooth((t-.29)/.21))).toFixed(3));
 }
 let scheduled=false;
 function draw(){
   scheduled=false;
   root.style.setProperty('--page',clip(scrollY/Math.max(1,root.scrollHeight-innerHeight)));
   if(sea){
     const r=hero.getBoundingClientRect();
     const pin=parseFloat(getComputedStyle(inner).top)||0;
     const length=Math.max(1,hero.offsetHeight-inner.offsetHeight);
     frame(reduce.matches?0:clip((pin-r.top)/length));
   }
   if(steps.length){
     let n=0;
     steps.forEach((step,i)=>{if(step.getBoundingClientRect().top<innerHeight*.36)n=i;});
     links.forEach((a,i)=>{if(i===n)a.setAttribute('aria-current','step');else a.removeAttribute('aria-current');});
   }
 }
 function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(draw);}}
 addEventListener('scroll',schedule,{passive:true});
 addEventListener('resize',schedule);
 addEventListener('load',schedule,{once:true});
 document.addEventListener('toggle',schedule,true);
 reduce.addEventListener('change',schedule);
 schedule();
})();