// ========================
// 🎴 CARTAS BASE
// ========================
const cartasBase = [
  "v2k.png",
  "dew.png",
  "slander.png",
  "detector.png",
  "zersetzung.png"
];

// ========================
// 🧠 VARIÁVEIS
// ========================
let deck = [];
let mao = [];

let campoJogador = [null, null, null];
let campoInimigo = [null, null, null];

let vidaJogador = 100;
let vidaInimigo = 100;

let turnoJogador = true;

// ========================
// 🚀 INICIAR JOGO
// ========================
function iniciarJogo() {
  deck = criarDeck();

  for (let i = 0; i < 3; i++) {
    comprarCarta();
  }

  ativarDrop();
  atualizarTela();
}

// ========================
// 🧱 CRIAR DECK
// ========================
function criarDeck() {
  return cartasBase.map(nome => ({
    imagem: "assets/" + nome,
    dano: Math.floor(Math.random() * 10) + 10,
    habilidade: nome
  }));
}

// ========================
// 🎴 COMPRA CARTA
// ========================
function comprarCarta() {
  if (deck.length > 0 && mao.length < 5) {
    mao.push(deck.pop());
  }
}

// ========================
// 🖐️ RENDER MÃO
// ========================
function renderizarMao() {
  const container = document.querySelector(".mao");
  container.innerHTML = "";

  mao.forEach((carta, index) => {
    const div = document.createElement("div");
    div.className = "card";
    div.draggable = true;

    div.innerHTML = `<img src="${carta.imagem}">`;

    div.addEventListener("dragstart", (e) => {
      e.dataTransfer.setData("index", index);
    });

    container.appendChild(div);
  });
}

// ========================
// 🧲 DRAG & DROP
// ========================
function ativarDrop() {
  const slots = document.querySelectorAll(".slot");

  slots.forEach((slot, i) => {

    slot.ondragover = (e) => e.preventDefault();

    slot.ondrop = (e) => {
      e.preventDefault();

      const index = e.dataTransfer.getData("index");
      const carta = mao[index];

      if (!carta || !turnoJogador) return;

      campoJogador[i] = carta;

      // 🎴 animação de entrada
      slot.innerHTML = `<img src="${carta.imagem}" class="card-entrando">`;

      mao.splice(index, 1);

      turnoJogador = false;

      atualizarTela();
      turnoInimigo();
    };

  });
}

// ========================
// 🤖 INIMIGO JOGA
// ========================
function jogarInimigo() {
  for (let i = 0; i < 3; i++) {
    if (!campoInimigo[i] && deck.length > 0) {
      campoInimigo[i] = deck.pop();
    }
  }
}

// ========================
// ⚔️ COMBATE
// ========================
function resolverCombate() {
  console.log("COMBATE DISPAROU");

  for (let i = 0; i < 3; i++) {

    let p = campoJogador[i];
    let e = campoInimigo[i];

    // ⚔️ combate direto
    if (p && e) {

      if (p.dano > e.dano) {
        campoInimigo[i] = null;
        vidaInimigo -= (p.dano - e.dano);
      }

      else if (e.dano > p.dano) {
        campoJogador[i] = null;
        vidaJogador -= (e.dano - p.dano);
      }

      else {
        campoJogador[i] = null;
        campoInimigo[i] = null;
      }

      efeitoRaio(i);
      efeitoImpacto(i);
    }

    // ⚡ ataque direto
    else if (p) {
      vidaInimigo -= p.dano;

      efeitoRaio(i);
      efeitoImpacto(i);
    }

    else if (e) {
      vidaJogador -= e.dano;

      efeitoRaio(i);
      efeitoImpacto(i);
    }
  }

  atualizarTela();
  verificarFim();
}

// ========================
// 🔄 TURNO INIMIGO
// ========================
function turnoInimigo() {
  setTimeout(() => {

    jogarInimigo();
    resolverCombate();
    comprarCarta();

    turnoJogador = true;

  }, 800);
}

// ========================
// 🎯 RENDER CAMPO
// ========================
function renderizarCampo() {
  const slots = document.querySelectorAll(".slot");

  slots.forEach((slot, i) => {

    const carta = campoJogador[i];

    if (carta) {
      slot.innerHTML = `<img src="${carta.imagem}">`;
    } else {
      slot.innerHTML = "";
    }

  });
}

// ========================
// 🖥️ ATUALIZAR TELA
// ========================
function atualizarTela() {
  renderizarMao();
  renderizarCampo();

  vidaJogador = Math.max(0, vidaJogador);
  vidaInimigo = Math.max(0, vidaInimigo);

  document.getElementById("vidaJogador").innerText = vidaJogador;
  document.getElementById("vidaInimigo").innerText = vidaInimigo;
}

// ========================
// 🏁 FIM DE JOGO
// ========================
function verificarFim() {
  if (vidaInimigo <= 0) {
    setTimeout(() => alert("🔥 Vitória!"), 300);
  }

  if (vidaJogador <= 0) {
    setTimeout(() => alert("💀 Derrota!"), 300);
  }
}

// ========================
// 💥 EFEITO IMPACTO
// ========================
function efeitoImpacto(slotIndex) {
  const slot = document.querySelectorAll(".slot")[slotIndex];
  if (!slot) return;

  const impacto = document.createElement("div");
  impacto.className = "impacto";

  slot.appendChild(impacto);

  setTimeout(() => impacto.remove(), 300);
}

// ========================
// ⚡ EFEITO RAIO
// ========================
function efeitoRaio(slotIndex) {
  const slot = document.querySelectorAll(".slot")[slotIndex];
  if (!slot) return;

  const raio = document.createElement("div");
  raio.className = "raio";

  slot.appendChild(raio);

  setTimeout(() => raio.remove(), 300);
}

// ========================
window.onload = iniciarJogo;