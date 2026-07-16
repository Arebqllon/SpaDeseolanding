gsap.registerPlugin(ScrollTrigger);

const lenis = new Lenis({

duration:1.2,

smoothWheel:true,

wheelMultiplier:1,

touchMultiplier:2,

infinite:false

});

function raf(time){

lenis.raf(time);

requestAnimationFrame(raf);

}

requestAnimationFrame(raf);

gsap.from(".hero-text",{

opacity:0,

y:120,

duration:1.5,

ease:"power4.out"

});

gsap.from(".hero-image",{

opacity:0,

scale:.6,

rotation:15,

duration:1.8,

delay:.2,

ease:"expo.out"

});

gsap.from(".badge",{

opacity:0,

y:-50,

duration:1,

delay:.5

});

gsap.from(".hero-buttons",{

opacity:0,

y:50,

duration:1,

delay:.9

});

gsap.from(".hero-info div",{

opacity:0,

y:80,

duration:1,

stagger:.2,

delay:1

});
gsap.utils.toArray("section").forEach(section=>{

gsap.from(section.querySelectorAll("h2,h3,p,.service-card,.gallery-item,.testimonial-card"),{

scrollTrigger:{

trigger:section,

start:"top 75%"

},

opacity:0,

y:80,

stagger:.15,

duration:1.2,

ease:"power3.out"

});

});
VanillaTilt.init(

document.querySelectorAll(".service-card"),{

max:15,

speed:400,

glare:true,

"max-glare":.25,

scale:1.03

}

);

VanillaTilt.init(

document.querySelectorAll(".gallery-item"),{

max:8,

speed:300,

glare:true,

"max-glare":.18

}

);

VanillaTilt.init(

document.querySelectorAll(".testimonial-card"),{

max:10,

speed:350,

glare:true,

"max-glare":.20

}

);
gsap.to(".circle",{

scale:1.15,

repeat:-1,

yoyo:true,

duration:4,

ease:"sine.inOut"

});

gsap.to(".circle2",{

rotation:360,

duration:30,

repeat:-1,

ease:"none"

});

gsap.to(".hero-image img",{

y:-20,

repeat:-1,

yoyo:true,

duration:4,

ease:"sine.inOut"

});

gsap.to(".glow1",{

x:100,

y:60,

repeat:-1,

yoyo:true,

duration:12,

ease:"none"

});

gsap.to(".glow2",{

x:-120,

y:-70,

repeat:-1,

yoyo:true,

duration:16,

ease:"none"

});

gsap.to(".glow3",{

x:80,

y:-100,

repeat:-1,

yoyo:true,

duration:14,

ease:"none"

});
const cursor=document.createElement("div");

cursor.classList.add("cursor-light");

document.body.appendChild(cursor);

document.addEventListener("mousemove",(e)=>{

cursor.style.left=e.clientX+"px";

cursor.style.top=e.clientY+"px";

});

document.querySelectorAll("a,button,.service-card,.gallery-item").forEach(item=>{

item.addEventListener("mouseenter",()=>{

cursor.classList.add("active");

});

item.addEventListener("mouseleave",()=>{

cursor.classList.remove("active");

});

});