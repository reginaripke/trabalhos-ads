# Calculadora de Salário Líquido com Flask

Disciplina: Frameworks para Desenvolvimento de Software
Tecnologias: Python, Flask

## O que foi pedido

Desenvolver uma aplicação web interativa utilizando o framework Flask, aplicando regras de negócio e validações de entrada: uma calculadora de salário líquido com base em regras simplificadas da CLT, reforçando a importância do tratamento de erros em aplicações web.

## Como foi resolvido

A aplicação Flask (`app.py`) expõe duas rotas: `/` exibe o formulário (`templates/form.html`) com campos para o salário bruto e o número de dependentes, e `/resultado` recebe os dados por `POST`, converte e valida os valores, e calcula o salário líquido:

- INSS: 8% do salário bruto
- Imposto de Renda: 15% do salário bruto, apenas quando este é maior que R$ 2.500,00
- Acréscimo de R$ 200,00 por dependente informado
- Validações: entrada não numérica, salário negativo e número de dependentes negativo são rejeitados com uma mensagem de erro, sem chegar a calcular nada

Os testes confirmaram o cálculo correto em três casos válidos (com e sem incidência de IR) e a rejeição correta nos três casos inválidos (entrada não numérica, salário negativo e dependentes negativos).

## Respostas às questões

**1. Qual a vantagem de validar os dados do formulário no backend?**

A validação no backend garante que as regras de negócio sejam aplicadas de forma confiável, porque o servidor não depende do que acontece no navegador do usuário. Uma validação feita apenas no front-end pode ser contornada com facilidade (JavaScript desativado, HTML editado no navegador, requisição enviada diretamente à rota). Além da segurança, o backend é o único lugar que tem acesso às regras completas de cálculo, então validar ali evita duplicar essa lógica em outra camada e mantém a aplicação consistente quando existir mais de um cliente consumindo a mesma rota (um app mobile, por exemplo).

**2. O que seria mais indicado para facilitar futuras atualizações da regra de cálculo?**

A função `resultado()`, do jeito que está, mistura três responsabilidades: ler os dados do formulário, validar as entradas e calcular o salário líquido. Isso funciona para uma regra simples, mas dificulta a manutenção se a alíquota do INSS mudar ou o IR passar a ter faixas progressivas. O mais indicado é separar a regra de negócio da camada de apresentação, movendo o cálculo para um módulo próprio (por exemplo, `calculo_salario.py`, com uma função `calcular_liquido(salario, dependentes)` que a rota apenas chama), com as alíquotas centralizadas em constantes ou configuração. Isso também torna possível testar a regra de cálculo isoladamente, sem depender de subir o servidor Flask. Se o projeto crescer e ganhar mais regras, um framework mais estruturado como o Django, que já separa Model, View e Template, passa a fazer mais sentido.
