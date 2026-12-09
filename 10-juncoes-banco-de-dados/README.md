# Junções com Banco de Dados (SQL)

Disciplina: Programação e Desenvolvimento de Banco de Dados
Tecnologias: SQL (MySQL)

## O que foi pedido

A partir de um Diagrama Entidade-Relacionamento (DER) fornecido no roteiro, criar o banco de dados `Loja` com suas tabelas relacionadas, popular com dados fictícios e construir uma `VIEW` que integre informações de diferentes tabelas por meio de junções (`JOIN`).

## Como foi resolvido

- `criar_banco.sql`: criação do banco `Loja` e das quatro tabelas do DER — `Estado`, `Municipio` (N:1 com Estado), `Cliente` (N:1 com Municipio) e `ContaReceber` (N:1 com Cliente) — com chaves primárias autoincrementadas e chaves estrangeiras.
- `inserir.sql`: inserção de dados fictícios respeitando a ordem de dependência entre as chaves estrangeiras.
- `consulta.sql`: criação da `VIEW vw_contas_a_receber`, que junta (`INNER JOIN`) as tabelas `ContaReceber` e `Cliente` para retornar apenas as contas ainda não pagas, exibindo o identificador da conta, nome e CPF do cliente, data de vencimento e valor.

## Resposta à questão avaliativa

**Pergunta:** Durante a criação do banco de dados a partir do diagrama entidade-relacionamento, da inserção de dados e da construção de uma View para integrar informações entre tabelas, por que é importante compreender como as relações entre entidades influenciam a forma como os dados serão consultados e apresentados em relatórios?

**Resposta:** Compreender as relações entre entidades é importante porque é a forma como as tabelas se relacionam que determina quais junções (`JOIN`s) são possíveis e quais informações podem ser combinadas em uma única consulta. Na atividade desenvolvida, só foi possível exibir o nome e o CPF do cliente ao lado dos dados de cada conta a receber porque existe uma chave estrangeira (`Cliente_ID`) ligando explicitamente a tabela `ContaReceber` à tabela `Cliente`; sem esse relacionamento corretamente modelado, essas informações estariam isoladas em tabelas distintas, sem forma confiável de associá-las. O mesmo raciocínio se aplica à cadeia completa do modelo, em que o cliente só chega até seu estado por meio do município ao qual está vinculado.

Além disso, entender essas relações é o que permite decidir corretamente o tipo de junção a ser utilizado, evitando resultados incompletos ou duplicados, especialmente em relacionamentos um-para-muitos como os desta atividade, em que um mesmo cliente pode possuir diversas contas a receber associadas. Em um sistema de gestão real, essa compreensão é o que diferencia um relatório confiável, como o de contas ainda não pagas obtido nesta atividade, de um relatório com dados incompletos, duplicados ou de difícil manutenção.
