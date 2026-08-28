function initIntro(gsap) {
  const intro = document.querySelector('.intro');
  const atTop = window.scrollY < 20 && !location.hash;
  const timeline = gsap.timeline({defaults:{ease:'power3.out'}});
  if (atTop) {
    intro.classList.add('active');
    timeline.fromTo('.intro span',{opacity:0,clipPath:'inset(0 100% 0 0)'},{opacity:1,clipPath:'inset(0 0% 0 0)',duration:.35})
      .to(intro,{clipPath:'inset(0 0 100% 0)',duration:.6,onComplete:()=>intro.classList.remove('active')},.4)
      .from('.hero-photo',{clipPath:'inset(0 0 0 100%)',duration:1},.6)
      .from('.hero .line-inner',{yPercent:110,rotate:2,stagger:.1,duration:.9},.7)
      .from('.hero .eyebrow, .hero-description, .hero-actions, .hero-caption',{opacity:0,stagger:.09,duration:.6},1);
  }
  return () => { timeline.kill(); intro.classList.remove('active'); };
}
function initServices(gsap, ScrollTrigger) {
  const story = document.querySelector('.services-story');
  const visual = story.querySelector('.service-visual');
  const figures = [...visual.querySelectorAll('figure')];
  const chapters = [...story.querySelectorAll('.service-chapter')];
  const progress = [...story.querySelectorAll('.visual-progress span')];
  story.classList.add('motion-services');
  figures.forEach((figure,index) => gsap.set(figure,{zIndex:index,clipPath:index ? 'inset(100% 0 0 0)' : 'inset(0% 0 0 0)'}));
  ScrollTrigger.create({trigger:story,start:'top 110px',end:()=>`+=${Math.max(0,story.offsetHeight-visual.offsetHeight)}`,pin:visual,pinSpacing:false,invalidateOnRefresh:true});
  chapters.forEach((chapter,index) => {
    if (index) gsap.fromTo(figures[index],{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0% 0 0 0)',ease:'none',scrollTrigger:{trigger:chapter,start:'top 75%',end:'top 30%',scrub:.5,invalidateOnRefresh:true}});
    ScrollTrigger.create({trigger:chapter,start:'top 50%',end:'bottom 50%',onToggle:self=>{if(self.isActive) progress.forEach((bar,i)=>bar.classList.toggle('active',i===index));}});
    gsap.fromTo(figures[index].querySelector('img'),{scale:1.08},{scale:1,ease:'none',scrollTrigger:{trigger:chapter,start:'top bottom',end:'bottom top',scrub:true}});
  });
  return () => { story.classList.remove('motion-services'); progress.forEach((bar,i)=>bar.classList.toggle('active',i===0)); };
}
function initEditorialMotion(gsap, desktop) {
  gsap.fromTo('.manifesto-title',{color:'#77736c'},{color:'#f3efe7',scrollTrigger:{trigger:'.manifesto',start:'top 75%',end:'center 45%',scrub:1}});
  gsap.from('.prevention .section-title',{scale:desktop?1.1:1.025,transformOrigin:'left center',scrollTrigger:{trigger:'.prevention',start:'top bottom',end:'center center',scrub:1}});
  gsap.from('.prevention-topics span',{clipPath:'inset(0 100% 0 0)',stagger:.08,duration:.7,scrollTrigger:{trigger:'.prevention-topics',start:'top 85%',once:true}});
  gsap.from('.about-photo',{clipPath:'inset(0 100% 0 0)',duration:1.1,ease:'power3.inOut',scrollTrigger:{trigger:'.about-photo',start:'top 80%',once:true}});
  gsap.from('.credentials p',{x:15,opacity:0,stagger:.15,duration:.6,scrollTrigger:{trigger:'.credentials',start:'top 90%',once:true}});
  gsap.from('.process-line',{scaleX:0,ease:'none',scrollTrigger:{trigger:'.process-track',start:'top 80%',end:'bottom 55%',scrub:1}});
  gsap.from('.process-step>span',{color:'#77736c',stagger:.12,scrollTrigger:{trigger:'.process-track',start:'top 80%',end:'bottom 45%',scrub:true}});
  gsap.from('.map-frame',{clipPath:'inset(0 0 0 100%)',duration:1,ease:'power3.inOut',scrollTrigger:{trigger:'.map-frame',start:'top 90%',once:true}});
  if (desktop) {
    gsap.to('.hero-photo img',{scale:1.06,y:25,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:1}});
    gsap.to('.hero-watermark',{y:90,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:1}});
    gsap.to('.hero h1',{y:-35,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:1}});
  }
}
function initMagneticButtons(gsap) {
  const cleanups = [];
  document.querySelectorAll('.hero .button').forEach(button => {
    const move = event => { const box=button.getBoundingClientRect(); gsap.to(button,{x:(event.clientX-box.left-box.width/2)*.04,y:(event.clientY-box.top-box.height/2)*.08,duration:.4,overwrite:'auto'}); };
    const reset = () => gsap.to(button,{x:0,y:0,duration:.4});
    button.addEventListener('pointermove',move); button.addEventListener('pointerleave',reset);
    cleanups.push(()=>{button.removeEventListener('pointermove',move);button.removeEventListener('pointerleave',reset);gsap.set(button,{clearProps:'transform'});});
  });
  return () => cleanups.forEach(cleanup=>cleanup());
}
export function initAnimations() {
  if (!window.gsap || !window.ScrollTrigger) return;
  const {gsap, ScrollTrigger} = window;
  gsap.registerPlugin(ScrollTrigger);
  const mm = gsap.matchMedia();
  mm.add({desktop:'(min-width:1024px)', mobile:'(max-width:1023px)', reduce:'(prefers-reduced-motion:reduce)'}, context => {
    if(context.conditions.reduce) return;
    const introCleanup=initIntro(gsap);
    initEditorialMotion(gsap,context.conditions.desktop);
    const serviceCleanup=context.conditions.desktop ? initServices(gsap,ScrollTrigger) : () => {};
    return () => {introCleanup();serviceCleanup();};
  });
  mm.add('(pointer:fine) and (min-width:1024px) and (prefers-reduced-motion:no-preference)',()=>initMagneticButtons(gsap));
  document.fonts?.ready.then(()=>ScrollTrigger.refresh());
  window.addEventListener('load',()=>ScrollTrigger.refresh(),{once:true});
}
