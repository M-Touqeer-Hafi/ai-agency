window.addEventListener("DOMContentLoaded", () => {
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    gsap.timeline({delay:.45})
      .to(".page-loader", {opacity:0,duration:.8,ease:"power2.inOut",onComplete:()=>document.querySelector(".page-loader").classList.add("loaded")})
      .from(".hero-reveal", {y:35,opacity:0,duration:.9,stagger:.12,ease:"power3.out"}, "-=.25")
      .from(".navbar", {y:-20,opacity:0,duration:.7,ease:"power3.out"}, "-=.8");

    gsap.utils.toArray(".reveal").forEach(element => {
      gsap.from(element, {
        scrollTrigger:{trigger:element,start:"top 88%",once:true},
        y:45, opacity:0, duration:.9, ease:"power3.out"
      });
    });

    gsap.utils.toArray(".service-card").forEach((card,index) => {
      gsap.from(card, {scrollTrigger:{trigger:card,start:"top 90%",once:true},y:70,opacity:0,duration:.8,delay:index*.08,ease:"power3.out"});
    });

    gsap.utils.toArray(".process-step").forEach((step,index) => {
      gsap.from(step, {scrollTrigger:{trigger:".process-track",start:"top 75%",once:true},y:40,opacity:0,duration:.7,delay:index*.16,ease:"power3.out"});
    });
    gsap.to(".process-line span", {scrollTrigger:{trigger:".process-track",start:"top 75%",end:"bottom 80%",scrub:1},width:"100%",ease:"none"});

    gsap.utils.toArray("[data-count]").forEach(counter => {
      const end = Number(counter.dataset.count);
      gsap.to(counter,{innerText:end,duration:1.8,scrollTrigger:{trigger:".stats-row",start:"top 85%",once:true},snap:{innerText:1},ease:"power2.out"});
    });

    gsap.to(".hero-glow-a",{y:80,x:-30,scrollTrigger:{trigger:"#home",start:"top top",end:"bottom top",scrub:1}});
    gsap.to(".hero-glow-b",{y:-60,x:40,scrollTrigger:{trigger:"#home",start:"top top",end:"bottom top",scrub:1}});
  }

  if (window.Lenis) {
    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = new Lenis({duration:reduceMotion ? 0 : 1.05,smoothWheel:!reduceMotion,wheelMultiplier:.9});
    function raf(time){lenis.raf(time);requestAnimationFrame(raf)}
    requestAnimationFrame(raf);
  }
});
