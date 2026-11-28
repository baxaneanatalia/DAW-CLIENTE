
//salta un mensaje en la consola cuando carga la pagina
window.onload = function(){
    console.log ("La página ha cargado");
}

//boton que cambia el color de la pagina

// dos constantes para el boton y el body
const botonColor = document.querySelector("#cambioColor");
const body = document.body;

//añadimos un evento "clock" al boton y la funcion
botonColor.addEventListener("click",cambiarColor);

//creamos la funcion que cambia la clase del body y cambia el texto del interior del boton.
function cambiarColor() { 

body.classList.toggle("switchColor");
if(body.classList.contains("switchColor")){
botonColor.innerText ="Cambiar a modo día";
} else 
botonColor.innerText ="Cambiar a modo noche";
}

//mostrar texto en tiempo real
const formEvent = document.querySelector("#textInput");
const parrafo = document.querySelector("#abajo");

/*creamos el evento usando input como desencadenante y la funcion que va a mostrar
el valor del text imput en el parrafo en el momento que se escribe algo dentro de 
la caja.*/

formEvent.addEventListener("input",function() {

    parrafo.textContent= formEvent.value;

});

// creamos los eventos para los tres botones con funciones manjeadoras separadas
const botonUno = document.querySelector("#boton1");
const botonDos = document.querySelector("#boton2");
const botonTres = document.querySelector("#boton3");

botonUno.addEventListener("click", mostrarBotonUno);
function mostrarBotonUno (){
    console.log ( "Has hecho clic en el boton uno");
}

botonDos.addEventListener("click", mostrarBotonDos);
function mostrarBotonDos(){
    console.log("Has hecho clicl en el boton dos");
}

botonTres.addEventListener("click", mostrarBotonTres);
function mostrarBotonTres(){
    console.log("Has hecho click en el boton tres");
}