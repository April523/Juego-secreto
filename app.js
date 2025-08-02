let numeroSecreto = 0;
let intentos = 0;
let listtaNumerosSorteados = [];
let numeroMaximo = 10; 

function asignarTextoelemento( elemento, texto) {
let titulo = document.querySelector(elemento);
titulo.innerHTML = texto;
return;
}

function verificarIntento(){
   let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
   if (numeroDeUsuario === numeroSecreto) {
asignarTextoelemento('p', `Acertaste el número ${intentos} ${(intentos === 1) ? 'vez' : 'veces' }`);
  document.getElementById('reiniciar').removeAttribute('disabled');
   } else { 
    //EL usuario no acertó
    if (numeroDeUsuario > numeroSecreto) { 
     asignarTextoelemento('p', 'El número secreto es menor');
   } else {
     asignarTextoelemento('p', 'El número secreto es mayor');
   }

   intentos++;
   limpiarCaja();
   }
    return;
}

function generarNumeroSecreto() {
   let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
   
   console.log(numeroGenerado);
   console.log(listtaNumerosSorteados);
   //Si ya sorteamos todos los números 
   if (listtaNumerosSorteados.length ==  numeroMaximo ) {
    asignarTextoelemento('p', 'Ya se sortearon todos los números posibles')
   } else {
   //Si el numero generado está incluido en la lista 
   if (listtaNumerosSorteados.includes(numeroGenerado)) {
    return generarNumeroSecreto();
   } else {
    listtaNumerosSorteados.push(numeroGenerado);
    return numeroGenerado;
   }
}
}
function limpiarCaja() {
  document.querySelector('#valorUsuario').value = '';
}

function condicionesIniciales() {
asignarTextoelemento('h1', 'Juego del número secreto');
asignarTextoelemento('p',`Indicar un número del 1 al ${numeroMaximo}`);
numeroSecreto = generarNumeroSecreto();
intentos = 1;

}

function reiniciarJuego() {
  //limpiar caja
  limpiarCaja();
  //Indicar mensaje de intervalo de número
  //Generar el número aleatorio
  //Inicializar el número intentos
  condicionesIniciales();
  //Deshabilitar el botón de nuevo juego
  document.querySelector('#reiniciar').setAttribute('disabled','true');

}


condicionesIniciales();