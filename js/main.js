const preloader = document.getElementById("preloader");

window.addEventListener("load", () => {

    setTimeout(() => {

        preloader.style.opacity = "0";
        preloader.style.visibility = "hidden";

    }, 1800);

});

const header = document.getElementById("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 80){

        header.classList.add("active");

    }else{

        header.classList.remove("active");

    }

});

const menu = document.querySelector(".menu");

const navLinks = document.querySelector(".nav-links");

menu.addEventListener("click",()=>{

    navLinks.classList.toggle("active");

});

document.querySelectorAll(".nav-links a").forEach(link=>{

    link.addEventListener("click",()=>{

        navLinks.classList.remove("active");

    });

});

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

    anchor.addEventListener("click",function(e){

        e.preventDefault();

        const target=document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{

    threshold:.2

});

document.querySelectorAll(".fade-up,.fade-left,.fade-right").forEach(el=>{

    observer.observe(el);

});
const counters = document.querySelectorAll(".stat-box h2");

const speed = 80;

const counterObserver = new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            const counter = entry.target;

            const target = +counter.innerText.replace(/\D/g,'');

            let count = 0;

            const update = ()=>{

                const increment = target / speed;

                if(count < target){

                    count += increment;

                    counter.innerText = Math.ceil(count) + "+";

                    requestAnimationFrame(update);

                }else{

                    counter.innerText = target + "+";

                }

            }

            update();

            counterObserver.unobserve(counter);

        }

    });

});

counters.forEach(counter=>{

    counterObserver.observe(counter);

});

const cards = document.querySelectorAll(".service-card");

cards.forEach(card=>{

    card.addEventListener("mousemove",(e)=>{

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;

        const y = e.clientY - rect.top;

        const rotateX = (y - rect.height/2) / 12;

        const rotateY = (rect.width/2 - x) / 12;

        card.style.transform =

        `perspective(900px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translateY(-12px)`;

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="";

    });

});
const heroImage = document.querySelector(".hero-image");

document.addEventListener("mousemove",(e)=>{

    if(!heroImage) return;

    const x = (window.innerWidth/2 - e.clientX)/40;

    const y = (window.innerHeight/2 - e.clientY)/40;

    heroImage.style.transform=

    `rotateY(${-x}deg)
     rotateX(${y}deg)`;

});

const glow1 = document.querySelector(".glow1");

const glow2 = document.querySelector(".glow2");

const glow3 = document.querySelector(".glow3");

document.addEventListener("mousemove",(e)=>{

    let x=e.clientX/window.innerWidth;

    let y=e.clientY/window.innerHeight;

    glow1.style.transform=

    `translate(${x*40}px,${y*40}px)`;

    glow2.style.transform=

    `translate(${-x*50}px,${-y*50}px)`;

    glow3.style.transform=

    `translate(${x*25}px,${-y*25}px)`;

});

window.addEventListener("scroll",()=>{

    const scroll=window.pageYOffset;

    document.querySelector(".background").style.transform=

    `translateY(${scroll*0.25}px)`;

});
const button=document.createElement("div");

button.className="scroll-top";

button.innerHTML='<i class="fa-solid fa-arrow-up"></i>';

document.body.appendChild(button);

window.addEventListener("scroll",()=>{

    if(window.scrollY>500){

        button.classList.add("active");

    }else{

        button.classList.remove("active");

    }

});

button.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

const reveal=document.querySelectorAll("section");

const revealObserver=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

},{

threshold:.15

});

reveal.forEach(section=>{

section.style.opacity="0";

section.style.transform="translateY(80px)";

section.style.transition="1s";

revealObserver.observe(section);

});
