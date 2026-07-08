/* ===================================
   SCRIPT PREMIUM
   PARTE 1
=================================== */

"use strict";

// ==============================
// VARIABLES
// ==============================

const body = document.body;
const loader = document.querySelector(".loader");
const menuBtn = document.querySelector(".menu-btn");
const menu = document.querySelector(".menu");
const audio = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
const scrollTopBtn = document.getElementById("scrollTop");

// ==============================
// LOADER
// ==============================

window.addEventListener("load", () => {

    if(loader){

        setTimeout(() => {

            loader.classList.add("hide");

            setTimeout(() => {
                loader.remove();
            },700);

        },1200);

    }

});

// ==============================
// MENÚ RESPONSIVE
// ==============================

if(menuBtn){

    menuBtn.addEventListener("click",()=>{

        menu.classList.toggle("show");

        menuBtn.classList.toggle("active");

    });

}

// ==============================
// SCROLL SUAVE
// ==============================

document.querySelectorAll('a[href^="#"]').forEach(link=>{

    link.addEventListener("click",e=>{

        e.preventDefault();

        const destino=document.querySelector(link.getAttribute("href"));

        if(destino){

            destino.scrollIntoView({

                behavior:"smooth"

            });

        }

        if(menu){

            menu.classList.remove("show");

        }

    });

});

// ==============================
// BOTÓN SUBIR
// ==============================

window.addEventListener("scroll",()=>{

    if(!scrollTopBtn) return;

    if(window.scrollY>400){

        scrollTopBtn.classList.add("visible");

    }else{

        scrollTopBtn.classList.remove("visible");

    }

});

if(scrollTopBtn){

    scrollTopBtn.addEventListener("click",()=>{

        window.scrollTo({

            top:0,
            behavior:"smooth"

        });

    });

}
/* ===================================
   SCRIPT PREMIUM
   PARTE 2
=================================== */

// ==============================
// MÚSICA DE FONDO
// ==============================

if(audio && musicBtn){

    audio.volume = 0.35;

    musicBtn.addEventListener("click",()=>{

        if(audio.paused){

            audio.play();

            musicBtn.classList.add("playing");
            musicBtn.innerHTML="⏸️";

        }else{

            audio.pause();

            musicBtn.classList.remove("playing");
            musicBtn.innerHTML="🎵";

        }

    });

}

// ==============================
// ANIMACIÓN AL HACER SCROLL
// ==============================

const observer=new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show-card");

        }

    });

},{
    threshold:.15
});

document.querySelectorAll(".card").forEach(card=>{

    observer.observe(card);

});

// ==============================
// EFECTO PARALLAX
// ==============================

const hero=document.querySelector(".hero");

window.addEventListener("scroll",()=>{

    if(hero){

        hero.style.backgroundPositionY=window.scrollY*0.4+"px";

    }

});

// ==============================
// EFECTO BRILLO EN BOTONES
// ==============================

document.querySelectorAll("button,.secret-btn").forEach(btn=>{

    btn.addEventListener("mouseenter",()=>{

        btn.classList.add("shine");

    });

    btn.addEventListener("mouseleave",()=>{

        btn.classList.remove("shine");

    });

});
/* ===================================
   SCRIPT PREMIUM
   PARTE 3
=================================== */

// ==============================
// CONTADOR DESDE UNA FECHA
// ==============================

const contador = document.getElementById("contador");

if (contador) {

    const fechaInicio = new Date("2021-04-18 18:30");

    function actualizarContador() {

        const ahora = new Date();

        const diferencia = ahora - fechaInicio;

        const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));

        const horas = Math.floor((diferencia / (1000 * 60 * 60)) % 24);

        const minutos = Math.floor((diferencia / (1000 * 60)) % 60);

        const segundos = Math.floor((diferencia / 1000) % 60);

        document.getElementById("days").textContent = dias;
document.getElementById("hours").textContent = horas;
document.getElementById("minutes").textContent = minutos;
document.getElementById("seconds").textContent = segundos;
           

    }

    actualizarContador();

    setInterval(actualizarContador, 1000);

}

// ==============================
// CARTA SECRETA
// ==============================

const abrirCarta = document.getElementById("abrirCarta");
const carta = document.getElementById("carta");

if (abrirCarta && carta) {

    abrirCarta.addEventListener("click", () => {

        carta.classList.toggle("mostrar");

        if (carta.classList.contains("mostrar")) {

            abrirCarta.textContent = "💌 Cerrar carta";

        } else {

            abrirCarta.textContent = "💌 Abrir carta";

        }

    });

}

// ==============================
// EFECTO ESCRITURA
// ==============================

const escribir = document.querySelector(".typing");

if (escribir) {

    const texto = escribir.textContent;

    escribir.textContent = "";

    let i = 0;

    function maquina() {

        if (i < texto.length) {

            escribir.textContent += texto.charAt(i);

            i++;

            setTimeout(maquina, 70);

        }

    }

    maquina();

}/* ===================================
   SCRIPT PREMIUM
   PARTE 4
=================================== */

// ==============================
// CORAZONES FLOTANTES
// ==============================

function crearCorazon(){

    const corazon = document.createElement("div");

    corazon.className = "heart";

    corazon.innerHTML = "💙";

    corazon.style.left = Math.random() * 100 + "vw";

    corazon.style.fontSize = (15 + Math.random() * 20) + "px";

    corazon.style.animationDuration = (4 + Math.random() * 4) + "s";

    document.body.appendChild(corazon);

    setTimeout(() => {

        corazon.remove();

    },8000);

}

setInterval(crearCorazon,1200);


// ==============================
// ESTRELLAS BRILLANTES
// ==============================

function crearEstrella(){

    const estrella = document.createElement("span");

    estrella.className = "star";

    estrella.innerHTML = "✦";

    estrella.style.left = Math.random()*100+"vw";

    estrella.style.top = Math.random()*100+"vh";

    estrella.style.animationDuration = (2+Math.random()*3)+"s";

    document.body.appendChild(estrella);

    setTimeout(()=>{

        estrella.remove();

    },5000);

}

setInterval(crearEstrella,900);


// ==============================
// EFECTO RIPPLE EN BOTONES
// ==============================

document.querySelectorAll("button,.secret-btn").forEach(btn=>{

    btn.addEventListener("click",function(e){

        const ripple=document.createElement("span");

        ripple.className="ripple";

        ripple.style.left=e.offsetX+"px";

        ripple.style.top=e.offsetY+"px";

        this.appendChild(ripple);

        setTimeout(()=>{

            ripple.remove();

        },700);

    });

});


// ==============================
// MENSAJE DE BIENVENIDA
// ==============================

window.addEventListener("load",()=>{

    console.log("💙 Bienvenida a Nuestro Mundo.");

    console.log("✨ Proyecto Premium iniciado correctamente.");

});
/* ===================================
   SCRIPT PREMIUM
   PARTE 5
=================================== */

// ==============================
// REVELAR ELEMENTOS AL SCROLL
// ==============================

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("active");

            revealObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.2
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});

// ==============================
// EFECTO CONTADOR NUMÉRICO
// ==============================

const numeros = document.querySelectorAll("[data-count]");

numeros.forEach(numero => {

    const objetivo = Number(numero.dataset.count);

    let actual = 0;

    const velocidad = Math.max(10, Math.floor(1500 / (objetivo || 1)));

    const intervalo = setInterval(() => {

        actual++;

        numero.textContent = actual;

        if (actual >= objetivo) {

            numero.textContent = objetivo;

            clearInterval(intervalo);

        }

    }, velocidad);

});

// ==============================
// EFECTO DE IMAGEN
// ==============================

document.querySelectorAll(".photo").forEach(foto => {

    foto.addEventListener("click", () => {

        foto.classList.toggle("zoom");

    });

});

// ==============================
// MENSAJE SECRETO
// ==============================

const secreto = document.getElementById("secretMessage");
const botonSecreto = document.getElementById("secretBtn");

if (secreto && botonSecreto) {

    botonSecreto.addEventListener("click", () => {

        secreto.classList.toggle("show");

        botonSecreto.textContent = secreto.classList.contains("show")
            ? "💙 Ocultar mensaje"
            : "✨ Ver mensaje secreto";

    });

}

// ==============================
// AÑO AUTOMÁTICO
// ==============================

const year = document.getElementById("year");

if (year) {

    year.textContent = new Date().getFullYear();

}
/* ===================================
   SCRIPT PREMIUM
   PARTE 6
=================================== */

// ==============================
// CAMBIO AUTOMÁTICO DE TEMA
// ==============================

const hora = new Date().getHours();

if (hora >= 19 || hora < 6) {
    document.body.classList.add("night-mode");
} else {
    document.body.classList.add("day-mode");
}

// ==============================
// EFECTO DE BRILLO EN TARJETAS
// ==============================

document.querySelectorAll(".card").forEach(card => {

    card.addEventListener("mousemove", e => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.setProperty("--x", x + "px");
        card.style.setProperty("--y", y + "px");

    });

});

// ==============================
// EFECTO DE APARICIÓN EN TÍTULOS
// ==============================

document.querySelectorAll("h1,h2,h3").forEach((titulo, i) => {

    titulo.style.opacity = "0";

    setTimeout(() => {

        titulo.style.transition = "all .8s ease";

        titulo.style.opacity = "1";

        titulo.style.transform = "translateY(0)";

    }, i * 180);

});

// ==============================
// FRASE ALEATORIA
// ==============================

const frases = [

    "Cada detalle fue hecho con mucho cariño. 💙",

    "Gracias por visitar este pequeño mundo. ✨",

    "Los mejores recuerdos viven para siempre. 🌙",

    "Nunca dejes de creer en la magia. ⭐",

    "Cada día puede ser un nuevo comienzo. 💫"

];

const frase = document.getElementById("randomPhrase");

if (frase) {

    frase.textContent =
        frases[Math.floor(Math.random() * frases.length)];

}

// ==============================
// FIN DE LA PARTE 6
// ==============================
/* ===================================
   SCRIPT PREMIUM
   PARTE 7
=================================== */

// ==============================
// EFECTO DE ESCRITURA EN FRASES
// ==============================

document.querySelectorAll(".typing-effect").forEach(element => {

    const texto = element.textContent;

    element.textContent = "";

    let i = 0;

    function escribir() {

        if (i < texto.length) {

            element.textContent += texto.charAt(i);

            i++;

            setTimeout(escribir, 60);

        }

    }

    escribir();

});

// ==============================
// SONIDO AL PASAR EL CURSOR
// ==============================

document.querySelectorAll("button,.card").forEach(item => {

    item.addEventListener("mouseenter", () => {

        item.classList.add("hovering");

    });

    item.addEventListener("mouseleave", () => {

        item.classList.remove("hovering");

    });

});

// ==============================
// EFECTO DE CURSOR
// ==============================

const cursor = document.querySelector(".custom-cursor");

if (cursor) {

    document.addEventListener("mousemove", e => {

        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";

    });

}

// ==============================
// EFECTO DE CARGA EN IMÁGENES
// ==============================

document.querySelectorAll("img").forEach(img => {

    img.addEventListener("load", () => {

        img.classList.add("loaded");

    });

});

// ==============================
// MENSAJE FINAL
// ==============================

console.log("%c💙 Proyecto creado con mucho cariño.",
"color:#7ec8ff;font-size:16px;font-weight:bold;");

console.log("%c✨ Gracias por visitar esta página.",
"color:#ffffff;font-size:14px;");
/* ===================================
   SCRIPT PREMIUM
   PARTE 8
=================================== */

// ==============================
// SALUDO SEGÚN LA HORA
// ==============================

const saludo = document.getElementById("saludo");

if (saludo) {

    const horaActual = new Date().getHours();

    let mensaje = "";

    if (horaActual < 12) {

        mensaje = "🌅 Buenos días";

    } else if (horaActual < 18) {

        mensaje = "☀️ Buenas tardes";

    } else {

        mensaje = "🌙 Buenas noches";

    }

    saludo.textContent = mensaje;

}

// ==============================
// EFECTO EN ENLACES
// ==============================

document.querySelectorAll("a").forEach(link => {

    link.addEventListener("mouseenter", () => {

        link.style.transition = ".3s";

        link.style.transform = "translateY(-3px)";

    });

    link.addEventListener("mouseleave", () => {

        link.style.transform = "translateY(0)";

    });

});

// ==============================
// GUARDAR POSICIÓN DEL SCROLL
// ==============================

window.addEventListener("beforeunload", () => {

    localStorage.setItem("scrollPosition", window.scrollY);

});

window.addEventListener("load", () => {

    const posicion = localStorage.getItem("scrollPosition");

    if (posicion) {

        window.scrollTo(0, posicion);

    }

});

// ==============================
// DOBLE CLIC EN LOGO
// ==============================

const logo = document.querySelector(".logo");

if (logo) {

    logo.addEventListener("dblclick", () => {

        alert("💙 ¡Encontraste un pequeño secreto!");

    });

}

// ==============================
// ANIMAR BARRA DE NAVEGACIÓN
// ==============================

const navbar = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (!navbar) return;

    if (window.scrollY > 50) {

        navbar.classList.add("header-scroll");

    } else {

        navbar.classList.remove("header-scroll");

    }

});
/* ===================================
   SCRIPT PREMIUM
   PARTE 9
=================================== */

// ==============================
// RELOJ EN TIEMPO REAL
// ==============================

const reloj = document.getElementById("clock");

if (reloj) {

    function actualizarReloj() {

        const ahora = new Date();

        const h = String(ahora.getHours()).padStart(2, "0");
        const m = String(ahora.getMinutes()).padStart(2, "0");
        const s = String(ahora.getSeconds()).padStart(2, "0");

        reloj.textContent = `${h}:${m}:${s}`;

    }

    actualizarReloj();

    setInterval(actualizarReloj, 1000);

}

// ==============================
// DESTELLO EN TARJETAS
// ==============================

document.querySelectorAll(".card").forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.classList.add("glow");

    });

    card.addEventListener("mouseleave", () => {

        card.classList.remove("glow");

    });

});

// ==============================
// ANIMACIÓN DE IMÁGENES
// ==============================

document.querySelectorAll(".photo img").forEach(img => {

    img.addEventListener("click", () => {

        img.classList.toggle("photo-active");

    });

});

// ==============================
// CAMBIO DE TÍTULO
// ==============================

const tituloOriginal = document.title;

window.addEventListener("blur", () => {

    document.title = "💙 ¡Vuelve pronto!";

});

window.addEventListener("focus", () => {

    document.title = tituloOriginal;

});

// ==============================
// MENSAJE DE DESPEDIDA
// ==============================

window.addEventListener("beforeunload", () => {

    console.log("💙 Gracias por visitar Nuestro Mundo.");

});
/* ===================================
   SCRIPT PREMIUM
   PARTE 10
=================================== */

// ==============================
// EFECTO DE CONFETI
// ==============================

function crearConfeti() {

    const confeti = document.createElement("div");

    confeti.className = "confetti";

    confeti.style.left = Math.random() * 100 + "vw";
    confeti.style.background = `hsl(${Math.random()*360},80%,70%)`;
    confeti.style.animationDuration = (3 + Math.random() * 3) + "s";
    confeti.style.transform =
        `rotate(${Math.random()*360}deg)`;

    document.body.appendChild(confeti);

    setTimeout(() => {

        confeti.remove();

    },6000);

}

// ==============================
// BOTÓN SORPRESA
// ==============================

const surpriseBtn = document.getElementById("surpriseBtn");

if(surpriseBtn){

    surpriseBtn.addEventListener("click",()=>{

        for(let i=0;i<35;i++){

            setTimeout(()=>{

                crearConfeti();

            },i*70);

        }

        alert("🎉 ¡Sorpresa! Gracias por estar aquí. 💙");

    });

}

// ==============================
// EFECTO DE PULSO
// ==============================

document.querySelectorAll(".pulse").forEach(item=>{

    setInterval(()=>{

        item.classList.toggle("pulse-active");

    },1800);

});

// ==============================
// SCROLL ACTIVO EN MENÚ
// ==============================

const sections=document.querySelectorAll("section");
const navLinks=document.querySelectorAll(".menu a");

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

        const top=section.offsetTop-150;

        if(window.scrollY>=top){

            current=section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")==="#" + current){

            link.classList.add("active");

        }

    });

});

// ==============================
// FIN PARTE 10
// ==============================
/* ===================================
   SCRIPT PREMIUM
   PARTE 11
=================================== */

// ==============================
// FRASES MOTIVADORAS
// ==============================

const quotes = [

    "✨ Todo gran sueño comienza con un pequeño paso.",

    "💙 Nunca dejes de creer en ti.",

    "🌙 Los recuerdos más bonitos viven para siempre.",

    "⭐ Cada día es una nueva oportunidad.",

    "💫 Sonríe, hoy puede ser un gran día."

];

const quoteBox = document.getElementById("quote");

if (quoteBox) {

    let index = 0;

    quoteBox.textContent = quotes[index];

    setInterval(() => {

        quoteBox.style.opacity = "0";

        setTimeout(() => {

            index++;

            if (index >= quotes.length) {

                index = 0;

            }

            quoteBox.textContent = quotes[index];

            quoteBox.style.opacity = "1";

        }, 500);

    }, 5000);

}

// ==============================
// EFECTO EN LAS TARJETAS
// ==============================

document.querySelectorAll(".card").forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transition = ".4s";

        card.style.transform = "translateY(-12px) scale(1.03)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "";

    });

});

// ==============================
// COPIAR TEXTO
// ==============================

document.querySelectorAll("[data-copy]").forEach(item => {

    item.addEventListener("click", async () => {

        try {

            await navigator.clipboard.writeText(item.dataset.copy);

            alert("📋 Texto copiado correctamente.");

        } catch {

            console.log("No se pudo copiar.");

        }

    });

});

// ==============================
// DETECTAR CONEXIÓN
// ==============================

window.addEventListener("offline", () => {

    alert("📡 Parece que no tienes conexión a Internet.");

});

window.addEventListener("online", () => {

    alert("🌐 ¡Conexión restablecida!");

});
/* ===================================
   SCRIPT PREMIUM
   PARTE 12 - FINAL
=================================== */

// ==============================
// EFECTO DE BIENVENIDA
// ==============================

window.addEventListener("load", () => {

    setTimeout(() => {

        document.body.classList.add("page-ready");

    }, 300);

});

// ==============================
// DESACTIVAR ARRASTRAR IMÁGENES
// ==============================

document.querySelectorAll("img").forEach(img => {

    img.setAttribute("draggable", "false");

});

// ==============================
// MENSAJE EN CONSOLA
// ==============================

console.clear();

console.log("%c💙 Bienvenido a Nuestro Mundo",
"font-size:22px;font-weight:bold;color:#7ecbff;");

console.log("%cEste proyecto fue desarrollado con dedicación y mucho cariño.",
"font-size:14px;color:white;");

console.log("%c✨ Gracias por visitar esta página.",
"font-size:14px;color:#ffd166;");

// ==============================
// RENDIMIENTO
// ==============================

window.addEventListener("pageshow", () => {

    document.body.classList.add("loaded");

});

// ==============================
// ATAJOS DE TECLADO
// ==============================

document.addEventListener("keydown", e => {

    if (e.key === "Escape") {

        document.querySelectorAll(".show,.active,.open").forEach(item => {

            item.classList.remove("show");
            item.classList.remove("active");
            item.classList.remove("open");

        });

    }

});

// ==============================
// CRÉDITOS
// ==============================

console.log("%c────────────────────────────",
"color:#7ecbff;");

console.log("%cProyecto Premium Finalizado ✔",
"font-size:16px;color:#7ef29a;font-weight:bold;");

console.log("%cHecho con HTML • CSS • JavaScript",
"font-size:13px;color:#cccccc;");

console.log("%c────────────────────────────",
"color:#7ecbff;");

// ==============================
// FIN DEL SCRIPT
// ==============================

Object.freeze(console);

console.log("Fin.");