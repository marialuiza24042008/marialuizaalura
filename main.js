const botoes = document.querySelectorAll(".botao");
const textos = document.querySelectorAll(".aba-conteudo");

// Alterna abas ao clicar nos botões
for (let i = 0; i < botoes.length; i++) {
    botoes[i].onclick = function () {
        for (let j = 0; j < botoes.length; j++) {
            botoes[j].classList.remove("ativo");
            textos[j].classList.remove("ativo");
        }
        botoes[i].classList.add("ativo");
        textos[i].classList.add("ativo");
    }
}

// Define as datas corretas para cada objetivo
const tempos = [
    new Date("2026-12-18T23:59:59"), // Concluir ensino médio
    new Date("2027-03-01T23:59:59"), // Começar faculdade
    new Date("2031-12-01T23:59:59"), // Formar e começar a trabalhar
    new Date("2035-06-01T23:59:59")  // Casar e construir família
];

const contadores = [
    { dias: "dias0", horas: "horas0", min: "min0", seg: "seg0" },
    { dias: "dias1", horas: "horas1", min: "min1", seg: "seg1" },
    { dias: "dias2", horas: "horas2", min: "min2", seg: "seg2" },
    { dias: "dias3", horas: "horas3", min: "min3", seg: "seg3" }
];

// Calcula o tempo restante
function calculaTempo(tempoObjetivo) {
    let tempoAtual = new Date();
    let tempoFinal = tempoObjetivo - tempoAtual;

    if (tempoFinal <= 0) return [0, 0, 0, 0];

    let segundos = Math.floor(tempoFinal / 1000);
    let minutos = Math.floor(segundos / 60);
    let horas = Math.floor(minutos / 60);
    let dias = Math.floor(horas / 24);

    segundos %= 60;
    minutos %= 60;
    horas %= 24;

    return [dias, horas, minutos, segundos];
}

// Atualiza todos os cronômetros
function atualizaCronometro() {
    for (let i = 0; i < tempos.length; i++) {
        const [dias, horas, minutos, segundos] = calculaTempo(tempos[i]);
        document.getElementById(contadores[i].dias).textContent = dias;
        document.getElementById(contadores[i].horas).textContent = horas;
        document.getElementById(contadores[i].min).textContent = minutos;
        document.getElementById(contadores[i].seg).textContent = segundos;
    }
}

// Começa o cronômetro
function comecaCronometro() {
    atualizaCronometro();
    setInterval(atualizaCronometro, 1000);
}

comecaCronometro();