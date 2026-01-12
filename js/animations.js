/* ===== GSAP animations ===== */

export function animatePeriodSwap(){
  if (!window.gsap) return;

  const tl = gsap.timeline({ defaults:{ duration:0.55, ease:"power3.out" }});
  tl.to("#nowCard", { y: 12, filter:"blur(6px)", opacity:0.55 })
    .to("#nowCard", { y: 0, filter:"blur(0px)", opacity:1 }, 0.20)
    .fromTo("#nowSubject",  { y: 10, opacity:0 }, { y:0, opacity:1, duration:0.45 }, 0.35)
    .fromTo("#nextSubject", { y: 10, opacity:0 }, { y:0, opacity:1, duration:0.45 }, 0.45);
}

export function animateDaySwitch(){
  if (!window.gsap) return;

  const tl = gsap.timeline({ defaults:{ ease:"power4.out" }});
  tl.to("#listCard", { x: -14, opacity:0.55, duration:0.25 })
    .to("#listCard", { x: 0, opacity:1, duration:0.45 })
    .fromTo("#periodList .row", { y: 10, opacity:0 }, { y:0, opacity:1, duration:0.35, stagger:0.03 }, 0.20);
}

export function animateIntro(){
  if (!window.gsap) return;

  gsap.fromTo("#app", { y: 12, opacity:0 }, { y:0, opacity:1, duration:0.8, ease:"power3.out" });
  gsap.fromTo(".blob", { scale: 0.96 }, { scale: 1.04, duration: 6, yoyo:true, repeat:-1, ease:"sine.inOut", stagger: 0.4 });
}
