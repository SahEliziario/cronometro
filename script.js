
let tempo = 0;
let intervalo = null;

const minutos = document.getElementById("minutos");
const segundos = document.getElementById("segundos");
const milesimos = document.getElementById("milesimos");

const iniciar = document.getElementById("iniciar");
const pausar = document.getElementById("pausar");
const zerar = document.getElementById("zerar");

// Atualiza o tempo na tela
function atualizarTempo() {

    let min = Math.floor(tempo / 60000);
    let seg = Math.floor((tempo % 60000) / 1000);
    let mil = Math.floor((tempo % 1000) / 10);

    minutos.textContent = String(min).padStart(2, "0");
    segundos.textContent = String(seg).padStart(2, "0");
    milesimos.textContent = String(mil).padStart(2, "0");
}

// Inicia o cronômetro
iniciar.addEventListener("click", function () {

    if (intervalo !== null) {
        return;
    }

    let inicio = Date.now() - tempo;

    intervalo = setInterval(function () {
        tempo = Date.now() - inicio;
        atualizarTempo();
    }, 10);

});

// Pausa o cronômetro
pausar.addEventListener("click", function () {

    clearInterval(intervalo);
    intervalo = null;

});

// Zera o cronômetro
zerar.addEventListener("click", function () {

    clearInterval(intervalo);
    intervalo = null;

    tempo = 0;
    atualizarTempo();

});
