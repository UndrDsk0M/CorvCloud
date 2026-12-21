(() => {
 const reduce = matchMedia("(prefers-reduced-motion: reduce)");
 const rotor = document.querySelector("#rotor");
 const dial = document.querySelector("#dial");
 const lock = document.querySelector("#lock");
 const hero = document.querySelector(".hero");
 const steps = [...document.querySelectorAll(".guide-step")];
 const links = [...document.querySelectorAll(".step-nav a")];
 let pending = false;
 const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
 function render(){
   pending = false;
   const position = window.scrollY;
   const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
   if (!reduce.matches) document.documentElement.style.setProperty("--page", clamp(position / max, 0, 1));
   if (rotor && dial && lock && hero) {
     const t = reduce.matches ? 0 : clamp(position / Math.max(1, hero.offsetHeight), 0, 1);
     rotor.setAttribute("transform", "rotate(" + (t * 108) + ")");
     dial.setAttribute("transform", "rotate(" + (t * -42) + ")");
     lock.setAttribute("transform", "translate(0 " + (t * 9) + ")");
   }
   if (steps.length) {
     let current = 0;
     steps.forEach((step, i) => { if(step.getBoundingClientRect().top < innerHeight * .36) current = i; });
     links.forEach((link,i) => { if(i === current) link.setAttribute("aria-current","step"); else link.removeAttribute("aria-current"); });
   }
 }
 function schedule(){if(!pending){pending=true;requestAnimationFrame(render);}}
 addEventListener("scroll", schedule, {passive:true});
 addEventListener("resize", schedule);
 addEventListener("load", schedule, {once:true});
 document.addEventListener("toggle", schedule, true);
 reduce.addEventListener("change",schedule);
 schedule();
})();