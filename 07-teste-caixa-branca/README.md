# Teste de Caixa Branca - Grafo de Fluxo de Controle

Disciplina: Qualidade e Automação de Testes
Tecnologias: Python, Graphviz (grafo de fluxo de controle)

## O que foi pedido

Compreender e aplicar a técnica de teste de caixa branca para validar o comportamento lógico de um trecho de código: construir o Grafo de Fluxo de Controle (CFG) de uma função de saque bancário e, em seguida, escrever casos de teste que cubram todos os caminhos de execução identificados no grafo (técnica de cobertura de código).

## Como foi resolvido

A função `saque()` recebe o valor solicitado, o saldo disponível e o limite de crédito, e tenta, nesta ordem: (1) retirar o valor do saldo disponível; (2) se o saldo não for suficiente, usar o limite de crédito; (3) se nenhuma das duas opções cobrir o valor, o saque falha.

- `cfg.dot` / `cfg_grafo_fluxo.png`: Grafo de Fluxo de Controle construído a partir da função, com um nó de início, um nó de sequência (inicialização de `status`), dois nós de decisão (`if`/`elif`), os blocos executados em cada caminho, um nó de convergência e um nó de término.
- `saque.py`: implementação da função com três casos de teste, um para cada caminho identificado no grafo (saque pelo saldo, saque pelo limite de crédito, saque não realizado), cobrindo todas as instruções ao menos uma vez.
- `saida_testes.txt`: saída da execução dos três casos de teste, confirmando que cada caminho produz exatamente o resultado esperado.

## Resultados de aprendizagem

Elaborar o grafo de fluxo de controle tornou mais evidente cada caminho que o programa pode percorrer, ajudando a enxergar com clareza os pontos em que a lógica se ramifica (`if`/`elif`), os blocos executados em cada ramificação e o momento em que as diferentes rotas voltam a se encontrar antes do retorno da função. Foi essa representação visual que serviu de base para a definição dos casos de teste: cada ramo mapeado no grafo correspondia a uma situação que precisava ser testada para que a cobertura do código fosse completa.

Comparando, em cada um dos três testes, o resultado produzido pelo programa com o previsto, foi possível validar que a função se comporta corretamente nos três cenários: saque coberto pelo saldo, saque dependente do limite de crédito, e nenhuma das duas alternativas suficiente. Essa etapa deixou claro o valor do teste de caixa branca: ele obriga quem testa a considerar cada desvio lógico do código, e não apenas a situação mais óbvia ou o fluxo principal do programa.
