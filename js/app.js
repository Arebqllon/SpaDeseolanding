gsap.registerPlugin(ScrollTrigger);



//=========================
// CURSOR GLOW
//=========================

const glow = document.querySelector(".cursor-glow");

window.addEventListener("mousemove", (e) => {

    gsap.to(glow, {

        x: e.clientX,
        y: e.clientY,

        duration: .4,

        ease: "power2.out"

    });

});

//=========================
// HERO ENTRANCE
//=========================

const tl = gsap.timeline();

tl.from(".navbar", {

    y: -80,

    opacity:0,

    duration:1,

    ease:"power4.out"

})

.from(".mini-title",{

    y:40,

    opacity:0,

    duration:.7

})

.from("h1",{

    y:70,

    opacity:0,

    duration:1,

    ease:"power3.out"

},"-=0.3")

.from(".hero-text",{

    y:40,

    opacity:0,

    duration:.8

},"-=0.5")

.from(".hero-buttons a",{

    y:40,

    opacity:0,

    stagger:.2,

    duration:.8

},"-=0.4")

.from(".hero-image",{

    scale:.8,

    opacity:0,

    rotate:5,

    duration:1.4,

    ease:"power4.out"

},"-=1");

//=========================
// FLOAT HERO IMAGE
//=========================

gsap.to(".hero-image",{

    y:-15,

    repeat:-1,

    yoyo:true,

    duration:3,

    ease:"sine.inOut"

});

//=========================
// FLOAT CIRCLES
//=========================

gsap.utils.toArray(".background-circles span").forEach((circle,index)=>{

    gsap.to(circle,{

        y:index % 2 ===0 ? -40 : 40,

        duration:5 + index,

        repeat:-1,

        yoyo:true,

        ease:"sine.inOut"

    });

});

//=========================
// VANILLA TILT
//=========================

VanillaTilt.init(document.querySelector(".hero-image"),{

    max:10,

    speed:600,

    glare:true,

    "max-glare":0.25,

    perspective:1400

});

//=========================
// PARALLAX
//=========================

window.addEventListener("mousemove",(e)=>{

    let x=(window.innerWidth/2-e.clientX)/40;

    let y=(window.innerHeight/2-e.clientY)/40;

    gsap.to(".hero-image",{

        x,

        y,

        duration:1.5,

        ease:"power3.out"

    });

});

//=========================
// SCROLL INDICATOR
//=========================

gsap.to(".scroll",{

    y:15,

    repeat:-1,

    yoyo:true,

    duration:1.2,

    ease:"sine.inOut"

});

//=========================
// HERO PARALLAX
//=========================

gsap.to(".hero-image",{

    yPercent:-10,

    ease:"none",

    scrollTrigger:{

        trigger:".hero",

        start:"top top",

        end:"bottom top",

        scrub:true

    }

});

gsap.to(".hero-left",{

    yPercent:10,

    ease:"none",

    scrollTrigger:{

        trigger:".hero",

        start:"top top",

        end:"bottom top",

        scrub:true

    }

});

//=========================
// BUTTON EFFECT
//=========================

document.querySelectorAll(".btn-primary,.btn-nav").forEach(btn=>{

    btn.addEventListener("mouseenter",()=>{

        gsap.to(btn,{

            scale:1.05,

            duration:.3

        });

    });

    btn.addEventListener("mouseleave",()=>{

        gsap.to(btn,{

            scale:1,

            duration:.3

        });

    });

});
//=========================
// DISEÑOS ALEATORIOS
//=========================

const designs = [

{

image:"img/diseños/diseno1.jpg",

title:"Elegancia Rosa",

description:"Un acabado brillante en tonos pastel perfecto para cualquier ocasión."

},

{

image:"img/diseños/diseno2.jpg",

title:"Lavanda Glam",

description:"Inspirado en flores y detalles delicados con acabado premium."

},

{

image:"img/diseños/diseno3.jpg",

title:"French Deluxe",

description:"La manicura francesa reinventada con un estilo moderno y elegante."

},

{

image:"img/diseños/diseno4.jpg",

title:"Pink Gold",

description:"Rosa pastel combinado con detalles dorados para un look exclusivo."

},

{

image:"img/diseños/diseno5.jpg",

title:"Nude Luxury",

description:"Diseño minimalista con un toque sofisticado y femenino."

},

{

image:"img/diseños/diseno6.jpg",

title:"Crystal Shine",

description:"Acabado brillante con efecto cristal y tonos suaves."

}

];

const btn=document.getElementById("randomBtn");

const image=document.getElementById("designImage");

const title=document.getElementById("designName");

const description=document.getElementById("designDescription");

btn.addEventListener("click",()=>{

    let random = Math.floor(Math.random()*designs.length);

    gsap.to(".random-card",{

        opacity:0,

        duration:.25,

        onComplete:()=>{

            image.src = designs[random].image;

            title.textContent = designs[random].title;

            description.textContent = designs[random].description;

            gsap.to(".random-card",{

                opacity:1,

                duration:.35

            });

        }

    });

});

VanillaTilt.init(document.querySelector(".random-card"),{

max:6,

speed:500,

glare:true,

"max-glare":0.15

});
//=========================
// SERVICIOS
//=========================

/*
VanillaTilt.init(document.querySelectorAll(".service-card"),{
    max:8,
    speed:500,
    glare:true,
    "max-glare":0.12,
    perspective:1500
});

gsap.from(".service-card",{
    scrollTrigger:{
        trigger:".services",
        start:"top 70%"
    },
    opacity:0,
    y:80,
    stagger:.15,
    duration:.8,
    ease:"power3.out"
});
*/
//=========================
// FORMULARIO
//=========================

const form = document.getElementById("bookingForm");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const nombre=document.getElementById("nombre").value.trim();

    const correo=document.getElementById("correo").value.trim();

    const telefono=document.getElementById("telefono").value.trim();

    const servicio=document.getElementById("servicio").value;

    const fecha=document.getElementById("fecha").value;

    const hora=document.getElementById("hora").value;

    if(

        nombre==="" ||

        correo==="" ||

        telefono==="" ||

        servicio==="" ||

        fecha==="" ||

        hora===""

    ){

        alert("Completa todos los campos.");

        return;

    }

    alert("🎉 Tu solicitud fue enviada correctamente. Muy pronto confirmaremos tu cita.");

    form.reset();

});

gsap.from(".booking-left",{

    scrollTrigger:{

        trigger:".booking",

        start:"top 70%"

    },

    x:-100,

    opacity:0,

    duration:1

});

gsap.from("#bookingForm",{

    scrollTrigger:{

        trigger:".booking",

        start:"top 70%"

    },

    x:100,

    opacity:0,

    duration:1

});
//=========================
// FOOTER
//=========================

gsap.from(".footer-container > div",{

    scrollTrigger:{

        trigger:".footer",

        start:"top 80%"

    },

    opacity:0,

    y:60,

    duration:.8,

    stagger:.2,

    ease:"power3.out"

});