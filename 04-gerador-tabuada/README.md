# Gerador de Tabuada Interativo

Disciplina: Desenvolvimento em JavaScript
Tecnologias: HTML, CSS, JavaScript (estruturas de repetição)

**Demo ao vivo:** https://reginaripke.github.io/trabalhos-ads/04-gerador-tabuada/

## O que foi pedido

Compreender e aplicar a estrutura de repetição `for` em JavaScript, utilizando-a para calcular e exibir dinamicamente a tabuada de um número escolhido pelo usuário, entre 1 e 10.

## Como foi resolvido

Uma página web (`index.html`, `style.css`, `script.js`) na qual o usuário informa um número em um campo de entrada e, ao clicar no botão ou pressionar Enter, a tabuada completa é gerada dinamicamente:

- Validação da entrada antes de qualquer cálculo: campo vazio ou número fora do intervalo de 1 a 10 exibe uma mensagem de erro e interrompe a execução com `return`.
- A estrutura `for` percorre os multiplicadores de 1 a 10, calculando o produto a cada repetição.
- Cada linha da tabuada é criada dinamicamente com `document.createElement()` e inserida na página com `appendChild()`, sem necessidade de recarregar a página.

## Resposta à questão avaliativa

> Nota: a pergunta do roteiro usado para gerar este relatório estava trocada com a de outra atividade (um cenário de "Gerador de Tabuada Interativo" que, nesse caso, é exatamente a atividade certa). A questão abaixo é a que de fato se aplica a este projeto.

**Pergunta:** Durante o desenvolvimento da página web "Gerador de Tabuada Interativo", que utiliza JavaScript para calcular e exibir os resultados com base no número informado pelo usuário, por que é importante compreender e aplicar estruturas de repetição, como o laço `for`, em sistemas interativos como o proposto nesta atividade?

**Resposta:** O laço `for` é o que evita repetir manualmente a mesma lógica de cálculo dez vezes: com apenas uma estrutura de repetição, controlada por uma variável que vai de 1 a 10, é possível calcular e exibir todas as linhas da tabuada de forma consistente, sem duplicação de código e sem risco de esquecer ou errar algum multiplicador. Compreender como a variável de controle é inicializada, testada e incrementada a cada volta do laço é o que garante que o número correto de repetições seja executado, nem a mais, nem a menos. Em sistemas interativos como este, onde a entrada do usuário determina o que será processado, dominar estruturas de repetição é essencial para construir funcionalidades que escalam com o dado de entrada, em vez de depender de código fixo e repetitivo.
