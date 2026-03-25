var opciones = ['piedra', 'papel', 'tijera'];
var emojis = { piedra: '✊', papel: '✋', tijera: '✌️' };
var puntajeTu = 0;
var puntajeCPU = 0;

function jugar(eleccion) {
  var cpu = opciones[Math.floor(Math.random() * 3)];

  document.getElementById('emojiTu').textContent = emojis[eleccion];
  document.getElementById('emojiCPU').textContent = emojis[cpu];

  var resultado = '';

  if (eleccion === cpu) {
    resultado = '¡Empate! 🤝';
  } else if (
    (eleccion === 'piedra' && cpu === 'tijera') ||
    (eleccion === 'papel'  && cpu === 'piedra') ||
    (eleccion === 'tijera' && cpu === 'papel')
  ) {
    puntajeTu++;
    resultado = '¡Ganaste! 🎉';
  } else {
    puntajeCPU++;
    resultado = 'Perdiste 😬';
  }

  document.getElementById('resultado').textContent = resultado;
  document.getElementById('puntajeTu').textContent = puntajeTu;
  document.getElementById('puntajeCPU').textContent = puntajeCPU;

  if (puntajeTu === 4) {
  alert('🏆 ¡Ganaste la partida! Volvemos a empezar...');
  reiniciar();
} else if (puntajeCPU === 4) {
  alert('😵 La CPU ganó la partida. Volvemos a empezar...');
  reiniciar();
}
}


function reiniciar() {
  puntajeTu = 0;
  puntajeCPU = 0;
  document.getElementById('puntajeTu').textContent = 0;
  document.getElementById('puntajeCPU').textContent = 0;
  document.getElementById('emojiTu').textContent = '❓';
  document.getElementById('emojiCPU').textContent = '❓';
  document.getElementById('resultado').textContent = 'Elige una opción 👇';
}