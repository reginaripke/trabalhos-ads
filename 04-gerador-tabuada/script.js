// Gerador de Tabuada Interativo
// Disciplina: Desenvolvimento em JavaScript - U1_A3 Estruturas de Repetição

// document.getElementById("id") busca, dentro do HTML, o elemento que tem aquele
// id e devolve uma referência a ele. Essa referência é guardada em uma constante
// para que o restante do código possa ler ou alterar o elemento sem precisar
// buscá-lo de novo a cada uso. Isso é chamado de manipulação do DOM (Document
// Object Model), a representação em árvore da página que o JavaScript consegue
// ler e modificar.
const inputNumero = document.getElementById("numeroInput");   // campo onde o usuário digita o número
const botaoGerar = document.getElementById("btnGerar");       // botão "Gerar Tabuada"
const areaResultado = document.getElementById("resultado");   // <section> vazia onde a tabuada será inserida
const mensagemErro = document.getElementById("mensagemErro"); // <p> vazio onde o erro será exibido

// Função responsável por calcular e exibir a tabuada do número informado.
// Ela é chamada toda vez que o usuário clica no botão ou pressiona Enter
// (ver os dois addEventListener no final do arquivo).
function gerarTabuada() {
  // Antes de um novo cálculo, limpa a mensagem de erro e o resultado da
  // geração anterior, para que a tela não acumule tabuadas antigas.
  mensagemErro.textContent = "";
  areaResultado.innerHTML = "";

  // input.value sempre devolve um texto (string), mesmo em um campo numérico.
  // parseInt converte esse texto para um número inteiro; a base 10 garante que
  // a conversão seja sempre decimal.
  const numero = parseInt(inputNumero.value, 10);

  // Validação da entrada do usuário: isNaN(numero) é verdadeiro quando o campo
  // estava vazio ou continha algo que não pôde virar um número. As outras duas
  // condições garantem que o valor esteja dentro do intervalo pedido (1 a 10).
  // Se qualquer uma das três condições for verdadeira, a função exibe a
  // mensagem de erro e usa "return" para encerrar a execução imediatamente,
  // sem chegar até o laço de repetição.
  if (isNaN(numero) || numero < 1 || numero > 10) {
    mensagemErro.textContent = "Por favor, informe um número inteiro entre 1 e 10.";
    return;
  }

  // Cria em memória um novo elemento <h2> (document.createElement) e define
  // seu texto antes de inseri-lo na página, usando appendChild para
  // adicioná-lo como último filho da área de resultado.
  const titulo = document.createElement("h2");
  titulo.textContent = "Tabuada do " + numero;
  areaResultado.appendChild(titulo);

  // Estrutura de repetição for, com suas três partes entre parênteses:
  //   1) let multiplicador = 1        -> valor inicial da variável de controle
  //   2) multiplicador <= 10          -> condição verificada antes de cada volta;
  //                                       enquanto for verdadeira, o laço continua
  //   3) multiplicador++               -> incremento executado ao final de cada volta
  // Com isso, o bloco interno é executado uma vez para cada valor de
  // multiplicador entre 1 e 10, sem a necessidade de repetir o código manualmente.
  for (let multiplicador = 1; multiplicador <= 10; multiplicador++) {
    // Multiplicação correspondente à linha atual da tabuada
    const resultadoMultiplicacao = numero * multiplicador;

    // Para cada volta do laço, cria-se dinamicamente um novo <div> (manipulação
    // do DOM) que representa uma linha da tabuada.
    const linha = document.createElement("div");
    linha.classList.add("linha-tabuada"); // aplica o estilo definido em style.css

    // innerHTML monta o conteúdo interno do <div> a partir de uma concatenação
    // de texto: dois elementos <span>, um com a operação (ex: "7 x 3") e outro
    // com o resultado, já destacado pela classe "resultado-valor".
    linha.innerHTML =
      "<span>" + numero + " x " + multiplicador + "</span>" +
      "<span class='resultado-valor'>" + resultadoMultiplicacao + "</span>";

    // Insere a linha recém-criada dentro da área de resultado, logo após a
    // linha anterior, formando a lista completa ao final das dez repetições.
    areaResultado.appendChild(linha);
  }
}

// addEventListener registra uma função para ser executada quando um evento
// específico acontece no elemento. Aqui, o evento "click" no botão aciona a
// função gerarTabuada definida acima.
botaoGerar.addEventListener("click", gerarTabuada);

// Permite gerar a tabuada também ao pressionar Enter no campo de entrada,
// sem precisar clicar no botão. O evento "keyup" dispara a cada tecla
// solta; o "if" verifica se a tecla foi especificamente o Enter antes de
// chamar gerarTabuada().
inputNumero.addEventListener("keyup", function (evento) {
  if (evento.key === "Enter") {
    gerarTabuada();
  }
});
