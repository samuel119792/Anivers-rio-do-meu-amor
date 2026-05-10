// CORAÇÕES
const hearts = document.querySelector('.hearts');

function criarCoracao() {

  const heart = document.createElement('div');

  heart.classList.add('heart');

  heart.innerHTML = '❤';

  heart.style.left = Math.random() * 100 + 'vw';

  heart.style.animationDuration = (Math.random() * 4 + 4) + 's';

  heart.style.fontSize = (Math.random() * 20 + 15) + 'px';

  hearts.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 8000);
}

setInterval(criarCoracao, 250);


// VALORES INICIAIS
let dias = 401;
let horas = 9642;
let minutos = 578563;


// MOSTRA NA TELA
function atualizarTela() {

  document.getElementById('dias').innerText = dias;

  document.getElementById('horas').innerText =
    horas.toLocaleString('pt-BR');

  document.getElementById('minutos').innerText =
    minutos.toLocaleString('pt-BR');
}


// INICIA
atualizarTela();


// RELÓGIO
setInterval(() => {

  minutos++;

  if (minutos % 60 === 0) {
    horas++;
  }

  if (horas % 24 === 0) {
    dias++;
  }

  atualizarTela();

}, 60000);