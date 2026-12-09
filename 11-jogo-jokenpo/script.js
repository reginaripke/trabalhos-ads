// Jogo de Jokenpô
// Disciplina: Desenvolvimento em JavaScript - U3_A4 Eventos em Nível de Página

const OPCOES = ["pedra", "papel", "tesoura"];

const EMOJIS = {
  pedra: "✊",
  papel: "✋",
  tesoura: "✌️",
};

// Regras do jogo: a chave vence o valor listado em "vence"
const REGRAS = {
  pedra: { vence: "tesoura" },
  papel: { vence: "pedra" },
  tesoura: { vence: "papel" },
};

let vitorias = 0;
let empates = 0;
let derrotas = 0;

// document.addEventListener("DOMContentLoaded", ...) é um evento em nível de página:
// garante que o script só manipule os elementos depois que o HTML estiver
// completamente carregado no DOM.
document.addEventListener("DOMContentLoaded", function () {
  const botoesOpcao = document.querySelectorAll(".opcao");
  const botaoReiniciar = document.getElementById("btnReiniciar");

  // Evento de clique em cada botão de escolha (pedra, papel ou tesoura)
  botoesOpcao.forEach(function (botao) {
    botao.addEventListener("click", function () {
      const escolhaJogador = botao.getAttribute("data-escolha");
      jogarRodada(escolhaJogador, botoesOpcao);
    });
  });

  // Evento de clique no botão de reiniciar a partida
  botaoReiniciar.addEventListener("click", reiniciarJogo);
});

function escolhaAleatoriaComputador() {
  const indice = Math.floor(Math.random() * OPCOES.length);
  return OPCOES[indice];
}

function definirResultado(escolhaJogador, escolhaComputador) {
  if (escolhaJogador === escolhaComputador) {
    return "empate";
  }
  if (REGRAS[escolhaJogador].vence === escolhaComputador) {
    return "vitoria";
  }
  return "derrota";
}

function jogarRodada(escolhaJogador, botoesOpcao) {
  const escolhaComputador = escolhaAleatoriaComputador();
  const resultado = definirResultado(escolhaJogador, escolhaComputador);

  // Destaca visualmente o botão selecionado pelo jogador
  botoesOpcao.forEach(function (botao) {
    botao.classList.toggle("selecionada", botao.getAttribute("data-escolha") === escolhaJogador);
  });

  exibirCartas(escolhaJogador, escolhaComputador);
  atualizarPlacar(resultado);
  exibirMensagemResultado(resultado, escolhaJogador, escolhaComputador);
}

function exibirCartas(escolhaJogador, escolhaComputador) {
  const cartaJogador = document.getElementById("escolhaJogador");
  const cartaComputador = document.getElementById("escolhaComputador");

  cartaJogador.textContent = EMOJIS[escolhaJogador];
  cartaComputador.textContent = EMOJIS[escolhaComputador];

  // Reinicia a animação CSS a cada rodada, removendo e reaplicando a classe
  [cartaJogador, cartaComputador].forEach(function (carta) {
    carta.classList.remove("animar");
    void carta.offsetWidth; // força o navegador a recalcular o estilo antes de reanimar
    carta.classList.add("animar");
  });
}

function atualizarPlacar(resultado) {
  if (resultado === "vitoria") {
    vitorias += 1;
  } else if (resultado === "empate") {
    empates += 1;
  } else {
    derrotas += 1;
  }

  document.getElementById("placarVitorias").textContent = vitorias;
  document.getElementById("placarEmpates").textContent = empates;
  document.getElementById("placarDerrotas").textContent = derrotas;
}

function exibirMensagemResultado(resultado, escolhaJogador, escolhaComputador) {
  const elementoResultado = document.getElementById("resultado");
  const nomes = { pedra: "Pedra", papel: "Papel", tesoura: "Tesoura" };

  let mensagem;
  if (resultado === "empate") {
    mensagem = `Empate! Ambos escolheram ${nomes[escolhaJogador]}.`;
  } else if (resultado === "vitoria") {
    mensagem = `Você venceu! ${nomes[escolhaJogador]} vence ${nomes[escolhaComputador]}.`;
  } else {
    mensagem = `Você perdeu! ${nomes[escolhaComputador]} vence ${nomes[escolhaJogador]}.`;
  }

  elementoResultado.textContent = mensagem;
  elementoResultado.className = "resultado " + resultado;
}

function reiniciarJogo() {
  vitorias = 0;
  empates = 0;
  derrotas = 0;

  document.getElementById("placarVitorias").textContent = "0";
  document.getElementById("placarEmpates").textContent = "0";
  document.getElementById("placarDerrotas").textContent = "0";

  document.getElementById("escolhaJogador").textContent = "?";
  document.getElementById("escolhaComputador").textContent = "?";

  const elementoResultado = document.getElementById("resultado");
  elementoResultado.textContent = "Faça sua escolha para começar.";
  elementoResultado.className = "resultado";

  document.querySelectorAll(".opcao").forEach(function (botao) {
    botao.classList.remove("selecionada");
  });
}
