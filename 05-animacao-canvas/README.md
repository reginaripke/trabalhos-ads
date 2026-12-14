# Animação usando &lt;canvas&gt;

Disciplina: Desenvolvimento em JavaScript
Tecnologias: HTML5 Canvas, CSS, JavaScript (requestAnimationFrame)

**Demo ao vivo:** https://reginaripke.github.io/trabalhos-ads/05-animacao-canvas/

## O que foi pedido

Desenvolver um projeto interativo que utilize APIs do navegador para manipular gráficos, aplicando o elemento `<canvas>` em conjunto com `requestAnimationFrame()` para criar uma animação.

## Como foi resolvido

Uma página (`index.html`, `style.css`, `script.js`) com círculos que se movem e mudam de cor ao longo do tempo dentro de um `<canvas>`, com interatividade por clique:

- `getContext("2d")` obtém o contexto de desenho bidimensional do canvas.
- Cada círculo é desenhado com `beginPath()`, `arc()` e `fillStyle`.
- A cada quadro, `requestAnimationFrame()` solicita ao navegador a próxima atualização: a posição de cada círculo é recalculada, a direção é invertida ao atingir as bordas do canvas, e a cor é alterada periodicamente.
- Um listener de clique (`addEventListener("click", ...)`) verifica se o ponto clicado está dentro de algum círculo e, em caso positivo, muda sua cor imediatamente.
- Botões de pausar/retomar e reiniciar controlam o laço de animação com `cancelAnimationFrame()` / `requestAnimationFrame()`.

## Resposta à questão avaliativa

> Nota: a pergunta do roteiro usado para gerar este relatório estava trocada com a de outra atividade (um cenário de "Gerador de Tabuada Interativo"). A questão abaixo é a que de fato se aplica a este projeto.

**Pergunta:** Durante o desenvolvimento da página web "Animação usando &lt;canvas&gt;", que utiliza JavaScript para desenhar, mover e alterar a cor de objetos gráficos ao longo do tempo, por que é importante compreender e aplicar o elemento canvas em conjunto com o método `requestAnimationFrame()` em aplicações interativas como a proposta nesta atividade?

**Resposta:** O elemento `<canvas>` surgiu no HTML5 justamente para permitir a criação de objetos gráficos, formas geométricas e animações diretamente na página web, funcionando como uma área em branco na qual é possível desenhar por meio de métodos de JavaScript, como `getContext()`, `fillStyle`, `fillRect()` e `arc()`. Sem esse recurso, seria muito mais difícil criar elementos gráficos que se movimentam e mudam de aparência, já que HTML e CSS, sozinhos, não oferecem esse controle dinâmico.

Já o método `requestAnimationFrame()` é o que torna possível transformar um desenho estático em uma animação fluida. A cada quadro, ele solicita ao navegador que execute novamente a função responsável por atualizar e redesenhar a cena, de forma sincronizada com a taxa de atualização da tela, evitando desperdício de processamento e produzindo um movimento mais suave.

Compreender esses dois recursos em conjunto é o que permite construir a lógica da animação: a cada chamada de `requestAnimationFrame()`, a posição de cada círculo é recalculada, a direção do movimento é invertida ao atingir as bordas do canvas e a cor pode ser atualizada, enquanto o canvas é limpo e redesenhado para refletir esse novo estado. Essa mesma lógica possibilita ainda a interatividade, como alterar a cor de um objeto ao clique do mouse.

Vale destacar que essa lógica, embora sem um laço `for` tradicional, também constitui uma estrutura de repetição: cada chamada de `requestAnimationFrame()` atualiza e redesenha a cena em um ciclo contínuo, tornando o domínio do canvas e do `requestAnimationFrame()` essencial para aplicações web com gráficos dinâmicos e interativos.
