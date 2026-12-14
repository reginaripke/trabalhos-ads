# Jogo de Jokenpô (Pedra, Papel, Tesoura)

Disciplina: Desenvolvimento em JavaScript
Tecnologias: HTML5, CSS (animações e eventos), JavaScript (eventos em nível de página)

**Demo ao vivo:** https://reginaripke.github.io/trabalhos-ads/11-jogo-jokenpo/

## O que foi pedido

Desenvolver um projeto interativo que utilize eventos de CSS e HTML5 para criar uma experiência dinâmica e envolvente: um jogo de Jokenpô no qual o usuário escolhe entre pedra, papel ou tesoura para competir contra o computador.

## Como foi resolvido

- `document.addEventListener("DOMContentLoaded", ...)` como evento em nível de página: garante que os botões de escolha e o botão de reiniciar só recebam seus eventos de clique depois que o HTML estiver completamente carregado no DOM.
- Clique em cada botão de escolha dispara `jogarRodada()`, que sorteia a jogada do computador, aplica as regras do Jokenpô (pedra vence tesoura, tesoura vence papel, papel vence pedra), atualiza o placar de vitórias/empates/derrotas e exibe a mensagem de resultado.
- Uma animação `@keyframes revelarCarta` no CSS é reiniciada a cada rodada alternando a classe `animar` nas cartas (removendo e reaplicando, com `void carta.offsetWidth` para forçar o reflow), dando retorno visual imediato sem precisar escrever a lógica da animação em JavaScript.
- Botão de reiniciar com seu próprio evento de clique, que zera o placar e retorna a interface ao estado inicial.

Testado com Playwright, forçando `Math.random` para produzir deterministicamente os três resultados possíveis (vitória, empate, derrota) e capturar cada estado do jogo.

## Resposta à questão avaliativa

> Nota: a pergunta do roteiro usado para gerar este relatório estava trocada com a de outra atividade (um cenário de "Gerador de Tabuada Interativo"). A questão abaixo é a que de fato se aplica a este projeto.

**Pergunta:** Durante o desenvolvimento da página web "Jogo de Jokenpô", que utiliza eventos de CSS e HTML5 para capturar as escolhas do usuário e animar as interações, por que é importante compreender e aplicar eventos em nível de página em sistemas interativos como o proposto nesta atividade?

**Resposta:** Eventos em nível de página, como o `DOMContentLoaded`, disparam no momento em que o navegador termina de carregar e interpretar todo o HTML da página. Aplicá-lo é importante porque garante que os botões de escolha e o botão de reiniciar só recebam seus eventos de clique depois que esses elementos já existem no DOM, evitando erros de referência a elementos ainda não carregados.

Já os eventos de clique nos botões de escolha são o que tornam o jogo realmente interativo: cada clique dispara a função responsável por sortear a jogada do computador, aplicar as regras do Jokenpô e atualizar o placar, sem que o usuário precise recarregar a página ou executar qualquer ação manual além de escolher pedra, papel ou tesoura.

Os eventos de CSS, por sua vez, complementam essa interatividade de forma visual: ao alternar a classe "animar" nas cartas a cada rodada, a animação em quadros-chave definida no arquivo `style.css` é reiniciada automaticamente, dando um retorno imediato ao jogador sobre o resultado da jogada, sem que seja necessário escrever a lógica da animação em JavaScript.

É justamente essa combinação de eventos de página, de clique e de CSS que transforma a página de um conjunto estático de elementos em um jogo realmente jogável e responsivo às ações do usuário.
