function playSonido(idElementoAudio) {
    document.querySelector(idElementoAudio).play();
}

const listaDeTeclas = document.querySelectorAll('.tecla');


// **************Metodo for**************
for (let contador = 0; contador < listaDeTeclas.length; contador++) {
    const tecla = listaDeTeclas[contador];
    const instrumento = tecla.classList[1];

    const idAudio = `#sonido_${instrumento}`;
    console.log(idAudio);

    tecla.onclick = function(){
        playSonido(idAudio);
    }
    // Efecto visual al presionar la tecla
    tecla.onkeydown = function(evento) {
        if (evento.code === 'Space' || evento.code === 'Enter'){
            tecla.classList.add('activa');
        }
    }
    tecla.onkeyup = function() {
        tecla.classList.remove('activa');
    }
}


// **************Metodo While**************
// let contador = 0;
// while (contador < 9) {
//     const tecla = listaDeTeclas[contador];
//     const instrumento = tecla.classList[1];

//     const idAudio = `#sonido_${instrumento}`;
//     console.log(idAudio);

//     tecla.onclick = function(){
//         playSonido(idAudio);
//     };
//     contador = contador + 1;
// }












// const listaDeTeclas = document.querySelectorAll('input[type=button]');
// console.log(listaDeTeclas);

function playSonidoPom() {
    document.querySelector('#sonido_tecla_pom').play();
}

// document.querySelector('.tecla_pom').onclick = playSonidoPom;
