
const email = document.querySelector("#email");
const patron = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const formulario = document.querySelector("#formulario");
formulario.addEventListener("submit", enviar);

function enviar (e){
e.preventDefault();

try{ 
// el if evalua si el email tiene el formato correcto
if(!patron.test(email.value)){
//si es incorrecto se crea el error y se detiene la ejecucuín del try
throw new Error ("El email no tiene el formato correcto");
} 
//  lo ejecuta  el try cuando el email es correcto
alert("El email tiene el formato correcto");

// se ejecuta  el error creado en try cuando el email es incorrecto
}catch(error) {
alert(error.message);
}}