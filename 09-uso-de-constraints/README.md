# Uso de Constraints (Restrições) em SQL

Disciplina: Programação e Desenvolvimento de Banco de Dados
Tecnologias: SQL (MySQL)

## O que foi pedido

A partir da tabela `funcionarios` da atividade anterior, praticar inserção, atualização e exclusão de dados, além de modificação da estrutura da tabela (adicionar/remover colunas, alterar tipos) e aplicação de uma constraint `UNIQUE`.

## Como foi resolvido (`script.sql`)

- Inserção de novos funcionários.
- Atualização de dados: aumento de 10% no salário de um funcionário específico (`UPDATE` com `WHERE`).
- Exclusão de dados: remoção dos funcionários de um departamento (`DELETE` com `WHERE`).
- Modificação de estrutura: adição da coluna `email` (`ALTER TABLE ... ADD`), alteração do tipo da coluna `salario` de `DECIMAL` para `FLOAT` (`MODIFY COLUMN`), e remoção da coluna `data_admissao` (`DROP COLUMN`).
- Preenchimento dos e-mails e aplicação de uma constraint `UNIQUE` sobre a coluna `email`.

## Resposta à questão avaliativa

**Pergunta:** Durante o processo de inserção, atualização, exclusão de dados e alteração da estrutura da tabela `funcionarios`, incluindo a adição de constraints como `UNIQUE`, por que é importante compreender e aplicar corretamente esses comandos em um sistema de banco de dados?

**Resposta:** Compreender e aplicar corretamente os comandos de inserção, atualização e exclusão de dados é essencial porque são eles que mantêm o banco de dados fiel à realidade do negócio ao longo do tempo. Um `UPDATE` mal escrito, sem a cláusula `WHERE` adequada, pode alterar o salário de todos os funcionários em vez de apenas um; da mesma forma, um `DELETE` sem o critério certo pode apagar registros que deveriam ser mantidos. Por isso, dominar esses comandos envolve não apenas conhecer a sintaxe, mas entender o impacto de cada instrução antes de executá-la em um ambiente real.

A alteração da estrutura da tabela, por meio de `ALTER TABLE`, e a aplicação de constraints como `UNIQUE` são o que garantem que o banco continue consistente mesmo quando as necessidades do sistema mudam. A constraint `UNIQUE`, especificamente, impede que dois funcionários sejam cadastrados com o mesmo endereço de e-mail, evitando duplicidades que, sem essa restrição, teriam que ser identificadas e corrigidas manualmente depois. Em um sistema de gestão de dados real, esse tipo de cuidado é o que diferencia um banco de dados confiável de um banco sujeito a inconsistências.
