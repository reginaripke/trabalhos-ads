// Animação usando <canvas>
// Disciplina: Desenvolvimento em JavaScript - U2_A2 APIs de Navegador - Manipulando Áudio e Gráfico

// Acesso ao elemento canvas e aos demais elementos da página via métodos de manipulação do DOM
const canvas = document.getElementById("canvasAnimacao");
const contexto = canvas.getContext("2d"); // getContext("2d") retorna o contexto usado para desenhar no canvas
const botaoPausar = document.getElementById("btnPausar");
const botaoReiniciar = document.getElementById("btnReiniciar");
const contadorObjetos = document.getElementById("contadorObjetos");

const LARGURA = canvas.width;
const ALTURA = canvas.height;
const QUANTIDADE_CIRCULOS = 8;

// Paleta de cores que os círculos podem assumir ao longo da animação
const PALETA_CORES = ["#2563eb", "#16a34a", "#f97316", "#e11d48", "#9333ea", "#eab308", "#06b6d4"];

function corAleatoria() {
  return PALETA_CORES[Math.floor(Math.random() * PALETA_CORES.length)];
}

function numeroAleatorioEntre(minimo, maximo) {
  return Math.random() * (maximo - minimo) + minimo;
}

// Cria um objeto gráfico (círculo) com posição, velocidade, raio e cor iniciais aleatórias
function criarCirculo() {
  const raio = numeroAleatorioEntre(16, 30);
  return {
    x: numeroAleatorioEntre(raio, LARGURA - raio),
    y: numeroAleatorioEntre(raio, ALTURA - raio),
    raio: raio,
    velocidadeX: numeroAleatorioEntre(-2, 2) || 1,
    velocidadeY: numeroAleatorioEntre(-2, 2) || 1,
    cor: corAleatoria(),
    trocaCor: Math.floor(numeroAleatorioEntre(60, 160)), // quantidade de quadros até a próxima troca de cor
  };
}

let circulos = [];
let idAnimacao = null;
let animando = true;

function inicializarCirculos() {
  circulos = [];
  for (let i = 0; i < QUANTIDADE_CIRCULOS; i++) {
    circulos.push(criarCirculo());
  }
  contadorObjetos.textContent = circulos.length;
}

// Desenha um círculo preenchido no canvas, usando os métodos do contexto 2D
function desenharCirculo(circulo) {
  contexto.beginPath();
  contexto.arc(circulo.x, circulo.y, circulo.raio, 0, Math.PI * 2);
  contexto.fillStyle = circulo.cor; // define a cor do objeto antes de preenchê-lo
  contexto.fill();
}

// Atualiza a posição do círculo e inverte a velocidade quando ele atinge a borda do canvas
function atualizarPosicao(circulo) {
  circulo.x += circulo.velocidadeX;
  circulo.y += circulo.velocidadeY;

  if (circulo.x - circulo.raio <= 0 || circulo.x + circulo.raio >= LARGURA) {
    circulo.velocidadeX *= -1;
  }
  if (circulo.y - circulo.raio <= 0 || circulo.y + circulo.raio >= ALTURA) {
    circulo.velocidadeY *= -1;
  }

  // Controla a mudança gradual de cor do círculo ao longo do tempo
  circulo.trocaCor -= 1;
  if (circulo.trocaCor <= 0) {
    circulo.cor = corAleatoria();
    circulo.trocaCor = Math.floor(numeroAleatorioEntre(60, 160));
  }
}

// Função principal do laço de animação: limpa o quadro, atualiza e redesenha cada objeto
function animar() {
  contexto.fillStyle = "#0f172a"; // repinta o fundo a cada quadro, criando o efeito de movimento
  contexto.fillRect(0, 0, LARGURA, ALTURA);

  circulos.forEach(function (circulo) {
    atualizarPosicao(circulo);
    desenharCirculo(circulo);
  });

  // requestAnimationFrame solicita ao navegador a execução do próximo quadro da animação
  if (animando) {
    idAnimacao = requestAnimationFrame(animar);
  }
}

// Interatividade opcional: clicar em um círculo muda sua cor imediatamente
canvas.addEventListener("click", function (evento) {
  const retangulo = canvas.getBoundingClientRect();
  const cliqueX = evento.clientX - retangulo.left;
  const cliqueY = evento.clientY - retangulo.top;

  circulos.forEach(function (circulo) {
    const distancia = Math.hypot(cliqueX - circulo.x, cliqueY - circulo.y);
    if (distancia <= circulo.raio) {
      circulo.cor = corAleatoria();
    }
  });
});

// Botão de pausar/retomar a animação
botaoPausar.addEventListener("click", function () {
  animando = !animando;
  botaoPausar.textContent = animando ? "Pausar" : "Retomar";
  if (animando) {
    idAnimacao = requestAnimationFrame(animar);
  } else {
    cancelAnimationFrame(idAnimacao);
  }
});

// Botão de reiniciar: recria os círculos em novas posições e cores, retomando a animação se estiver pausada
botaoReiniciar.addEventListener("click", function () {
  inicializarCirculos();
  cancelAnimationFrame(idAnimacao);
  animando = true;
  botaoPausar.textContent = "Pausar";
  idAnimacao = requestAnimationFrame(animar);
});

// Inicializa os objetos gráficos e inicia o laço de animação
inicializarCirculos();
animar();
