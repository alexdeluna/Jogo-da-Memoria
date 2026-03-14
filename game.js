const emojis = ['🚀', '🍕', '🎮', '⚽', '💎', '🦊', '🎈', '⚡', '🌮', '🎸'];
let tempoTotal = 0
let intervaloTempo = null

let cartas = [...emojis, ...emojis];
let escolhas = [];
let tentativas = 0;
let limiteTentativas = 0;
let paresEncontrados = 0;
let bloqueado = false;

function iniciarJogo() {

const tempo = parseInt(document.getElementById('tempo-memorizacao').value)
limiteTentativas = parseInt(document.getElementById('max-tentativas').value)
tempoTotal = parseInt(document.getElementById('modo-jogo').value)

document.getElementById('setup-screen').classList.add('hidden')
document.getElementById('game-screen').classList.remove('hidden')

document.getElementById('tentativas-limite').innerText = limiteTentativas

prepararTabuleiro()
mostrarCartas(tempo)

if (tempoTotal > 0) iniciarTimer()

}


function prepararTabuleiro() {
    const tabuleiro = document.getElementById('tabuleiro');
    tabuleiro.innerHTML = '';
    cartas.sort(() => Math.random() - 0.5);
    
    cartas.forEach((emoji, index) => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.emoji = emoji;
        card.innerHTML = `
            <div class="card-front">?</div>
            <div class="card-back">${emoji}</div>
        `;
        card.addEventListener('click', virarCarta);
        tabuleiro.appendChild(card);
    });
}

function mostrarCartas(segundos) {
    bloqueado = true;
    const cards = document.querySelectorAll('.card');
    cards.forEach(c => c.classList.add('flipped'));
    
    let timer = segundos;
    const display = document.getElementById('timer-display');
    
    const intervalo = setInterval(() => {
        display.innerText = `Memorize: ${timer}s`;
        if (timer <= 0) {
            clearInterval(intervalo);
            cards.forEach(c => c.classList.remove('flipped'));
            display.innerText = "Valendo!";
            bloqueado = false;
        }
        timer--;
    }, 1000);
}

function virarCarta() {
    if (bloqueado || this.classList.contains('flipped') || this.classList.contains('matched')) return;

    this.classList.add('flipped');
    escolhas.push(this);

    if (escolhas.length === 2) {
        tentativas++;
        document.getElementById('tentativas-atual').innerText = tentativas;
        checarPar();
    }
}

function checarPar() {
    bloqueado = true;
    const [c1, c2] = escolhas;

    if (c1.dataset.emoji === c2.dataset.emoji) {
        c1.classList.add('matched');
        c2.classList.add('matched');
        paresEncontrados++;
        escolhas = [];
        bloqueado = false;
        if (paresEncontrados === 10) finalizar("VOCÊ VENCEU! 🎉");
    } else {
        setTimeout(() => {
            c1.classList.remove('flipped');
            c2.classList.remove('flipped');
            escolhas = [];
            bloqueado = false;
        }, 1000);
    }

    if (tentativas >= limiteTentativas && paresEncontrados < 10) {
        setTimeout(() => finalizar("GAME OVER! Acabaram as tentativas. ❌"), 500);
    }
}

function finalizar(msg){

if(intervaloTempo) clearInterval(intervaloTempo)

const score = (paresEncontrados * 100) - (tentativas * 5)

const tela = document.createElement("div")
tela.className = "result-screen"

tela.innerHTML = `
<div class="result-box">
<h2>${msg}</h2>
<p>Pontuação: <b>${score}</b></p>
<p>Tentativas: ${tentativas}</p>
<button onclick="location.reload()">Jogar novamente</button>
</div>
`

document.body.appendChild(tela)

}



function resetar() {
    location.reload();
}

function iniciarTimer(){

const display = document.getElementById("timer-display")

intervaloTempo = setInterval(()=>{

tempoTotal--

const minutos = Math.floor(tempoTotal/60)
const segundos = tempoTotal%60

display.innerText = `Tempo: ${minutos}:${segundos.toString().padStart(2,"0")}`

if(tempoTotal <= 0){

clearInterval(intervaloTempo)
finalizar("⏰ Tempo acabou!")

}

},1000)

}
