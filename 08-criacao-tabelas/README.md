# Criação de Tabelas em SQL

Disciplina: Programação e Desenvolvimento de Banco de Dados
Tecnologias: SQL (MySQL)

## O que foi pedido

Criar uma tabela `funcionarios` (id, nome, departamento, salário, data de admissão), populá-la com dados fictícios e escrever consultas de seleção, filtro, agregação, manipulação de strings, ordenação e agrupamento.

## Como foi resolvido (`script.sql`)

- Criação do banco `empresa` e da tabela `funcionarios`, com chave primária autoincrementada.
- Inserção de seis funcionários fictícios, em três departamentos e faixas salariais diferentes.
- Consulta simples com `WHERE` (funcionários do departamento de TI).
- Renomeação de colunas e manipulação de string com `UPPER` e `AS`.
- Agrupamento e ordenação: total de salários por departamento, do maior para o menor (`GROUP BY` + `ORDER BY`).
- Consulta com `LIKE` (funcionários cujo nome começa com uma letra específica).

## Evidência de execução

Saída real do `script.sql` executado em um banco MariaDB/MySQL local:

```text
+----+-----------------+--------------+---------+---------------+
| id | nome            | departamento | salario | data_admissao |
+----+-----------------+--------------+---------+---------------+
|  2 | Bruno Alves     | TI           | 6200.00 | 2019-07-01    |
|  3 | Rafael Teixeira | TI           | 5800.00 | 2020-01-10    |
+----+-----------------+--------------+---------+---------------+
+----------------------+--------------------+
| Nome do Funcionário | Área de Atuação |
+----------------------+--------------------+
| CARLA LOPES          | Financeiro         |
| BRUNO ALVES          | TI                 |
| RAFAEL TEIXEIRA      | TI                 |
| DEBORA SANTOS        | Marketing          |
| AMANDA CABRAL        | Financeiro         |
| CAROL ELIESE         | Marketing          |
+----------------------+--------------------+
+--------------+----------------+
| departamento | total_salarios |
+--------------+----------------+
| TI           |       12000.00 |
| Financeiro   |        9700.00 |
| Marketing    |        9400.00 |
+--------------+----------------+
+----+---------------+--------------+---------+---------------+
| id | nome          | departamento | salario | data_admissao |
+----+---------------+--------------+---------+---------------+
|  5 | Amanda Cabral | Financeiro   | 4700.00 | 2022-02-14    |
+----+---------------+--------------+---------+---------------+
```

## Resposta à questão avaliativa

**Pergunta:** Durante o desenvolvimento da tabela `funcionarios` e das consultas relacionadas (seleções, filtros condicionais, funções de agregação, manipulação de strings, ordenação e agrupamento), por que é importante dominar esses tipos de consultas em sistemas de gestão de dados como o proposto nesta atividade?

**Resposta:** Saber utilizar bem esses tipos de consulta é essencial porque, na prática, dificilmente um banco de dados é consultado de forma genérica: a maior parte das necessidades reais de um sistema de gestão exige recuperar apenas uma parte específica das informações, já organizada e resumida de uma forma que faça sentido para quem vai utilizá-la. Comandos como `SELECT` combinado a filtros com `WHERE` permitem isolar com precisão os dados relevantes, economizando tempo e evitando análise manual de um volume de informação maior do que o necessário. As funções de agregação, como `SUM` combinado a `GROUP BY`, são o que possibilita relatórios gerenciais, como o total de salários por departamento obtido nesta atividade: sem esse tipo de consulta, qualquer cálculo agregado precisaria ser feito fora do banco, manualmente e sujeito a erros.

A ordenação com `ORDER BY` e a manipulação de strings com `UPPER` e `LIKE` contribuem diretamente para a qualidade da informação entregue ao usuário final, seja padronizando a apresentação dos dados, seja destacando os registros mais relevantes para uma análise. Em um sistema de gestão real, a combinação dessas ferramentas é o que transforma um simples conjunto de registros em informação útil para a tomada de decisão.
