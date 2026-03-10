function ordenar(producto){

let numero="593000000000"

let mensaje="Hola, quiero pedir esta gorra: "+producto

let url="https://wa.me/"+numero+"?text="+encodeURIComponent(mensaje)

window.open(url,"_blank")

}

/* DARK MODE */

let modo=document.getElementById("modo")

modo.onclick=()=>{

document.body.classList.toggle("dark")

}

/* ANIMACION SCROLL */

const reveals=document.querySelectorAll(".reveal")

function reveal(){

for(let i=0;i<reveals.length;i++){

let windowHeight=window.innerHeight

let elementTop=reveals[i].getBoundingClientRect().top

let visible=100

if(elementTop<windowHeight-visible){

reveals[i].classList.add("active")

}

}

}

window.addEventListener("scroll",reveal)