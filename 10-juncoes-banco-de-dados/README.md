# Junções com Banco de Dados (SQL)

Disciplina: Programação e Desenvolvimento de Banco de Dados
Tecnologias: SQL (MySQL)

## O que foi pedido

A partir de um Diagrama Entidade-Relacionamento (DER) fornecido no roteiro, criar o banco de dados `Loja` com suas tabelas relacionadas, popular com dados fictícios e construir uma `VIEW` que integre informações de diferentes tabelas por meio de junções (`JOIN`).

## Como foi resolvido

- `criar_banco.sql`: criação do banco `Loja` e das quatro tabelas do DER — `Estado`, `Municipio` (N:1 com Estado), `Cliente` (N:1 com Municipio) e `ContaReceber` (N:1 com Cliente) — com chaves primárias autoincrementadas e chaves estrangeiras.
- `inserir.sql`: inserção de dados fictícios respeitando a ordem de dependência entre as chaves estrangeiras.
- `consulta.sql`: criação da `VIEW vw_contas_a_receber`, que junta (`INNER JOIN`) as tabelas `ContaReceber` e `Cliente` para retornar apenas as contas ainda não pagas, exibindo o identificador da conta, nome e CPF do cliente, data de vencimento e valor.

## Evidência de execução

Execução real dos três scripts SQL (`criar_banco.sql`, `inserir.sql`, `consulta.sql`) em um servidor MariaDB local, confirmando a criação do banco, a inserção dos dados e o funcionamento da `VIEW` com `INNER JOIN`:

```text
-- criar_banco.sql (tabelas criadas)
+----------------+
| Tables_in_Loja |
+----------------+
| Cliente        |
| ContaReceber   |
| Estado         |
| Municipio      |
+----------------+

-- inserir.sql (dados inseridos em Estado, Municipio, Cliente e ContaReceber)
+----+----------------+----+
| ID | Nome           | UF |
+----+----------------+----+
|  1 | Sao Paulo      | SP |
|  2 | Minas Gerais   | MG |
|  3 | Rio de Janeiro | RJ |
+----+----------------+----+
+----+-----------+----------------+---------+
| ID | Estado_ID | Nome           | CodIBGE |
+----+-----------+----------------+---------+
|  1 |         1 | Sao Paulo      | 3550308 |
|  2 |         2 | Belo Horizonte | 3106200 |
|  3 |         3 | Rio de Janeiro | 3304557 |
+----+-----------+----------------+---------+
+----+-----------------+-------------+-------------+-------------------------+-----------+--------------+----------+--------------+
| ID | Nome            | CPF         | Celular     | EndLogradouro           | EndNumero | EndMunicipio | EndCEP   | Municipio_ID |
+----+-----------------+-------------+-------------+-------------------------+-----------+--------------+----------+--------------+
|  1 | Carla Lopes     | 11122233344 | 11988887777 | Rua das Flores          | 120       |            1 | 01310100 |            1 |
|  2 | Bruno Alves     | 22233344455 | NULL        | Avenida Afonso Pena     | 85        |            2 | NULL     |            2 |
|  3 | Rafael Teixeira | 33344455566 | 35999991234 | Rua Barao do Rio Branco | 47        |            2 | 37200000 |            2 |
+----+-----------------+-------------+-------------+-------------------------+-----------+--------------+----------+--------------+
+----+------------+---------------+------------+----------------+--------+----------+
| ID | Cliente_ID | FaturaVendaID | DataConta  | DataVencimento | Valor  | Situacao |
+----+------------+---------------+------------+----------------+--------+----------+
|  1 |          1 |          1001 | 2026-10-05 | 2026-11-05     | 350.00 | 1        |
|  2 |          2 |          1002 | 2026-10-10 | 2026-11-10     | 780.50 | 2        |
|  3 |          3 |          1003 | 2026-10-15 | 2026-11-15     | 199.90 | 3        |
|  4 |          1 |          1004 | 2026-11-01 | 2026-12-01     | 420.00 | 1        |
|  5 |          3 |          1005 | 2026-11-03 | 2026-12-03     |  95.00 | 1        |
+----+------------+---------------+------------+----------------+--------+----------+

-- consulta.sql (SELECT * FROM vw_contas_a_receber)
+-----------------+-----------------+-------------+----------------+--------+
| ID_ContaReceber | NomeCliente     | CPFCliente  | DataVencimento | Valor  |
+-----------------+-----------------+-------------+----------------+--------+
|               1 | Carla Lopes     | 11122233344 | 2026-11-05     | 350.00 |
|               4 | Carla Lopes     | 11122233344 | 2026-12-01     | 420.00 |
|               5 | Rafael Teixeira | 33344455566 | 2026-12-03     |  95.00 |
+-----------------+-----------------+-------------+----------------+--------+
```

A `VIEW` retornou corretamente apenas as 3 contas com `Situacao = '1'` (não pagas), confirmando que o `INNER JOIN` entre `ContaReceber` e `Cliente` está funcionando como esperado.

## Resposta à questão avaliativa

**Pergunta:** Durante a criação do banco de dados a partir do diagrama entidade-relacionamento, da inserção de dados e da construção de uma View para integrar informações entre tabelas, por que é importante compreender como as relações entre entidades influenciam a forma como os dados serão consultados e apresentados em relatórios?

**Resposta:** Compreender as relações entre entidades é importante porque é a forma como as tabelas se relacionam que determina quais junções (`JOIN`s) são possíveis e quais informações podem ser combinadas em uma única consulta. Na atividade desenvolvida, só foi possível exibir o nome e o CPF do cliente ao lado dos dados de cada conta a receber porque existe uma chave estrangeira (`Cliente_ID`) ligando explicitamente a tabela `ContaReceber` à tabela `Cliente`; sem esse relacionamento corretamente modelado, essas informações estariam isoladas em tabelas distintas, sem forma confiável de associá-las. O mesmo raciocínio se aplica à cadeia completa do modelo, em que o cliente só chega até seu estado por meio do município ao qual está vinculado.

Além disso, entender essas relações é o que permite decidir corretamente o tipo de junção a ser utilizado, evitando resultados incompletos ou duplicados, especialmente em relacionamentos um-para-muitos como os desta atividade, em que um mesmo cliente pode possuir diversas contas a receber associadas. Em um sistema de gestão real, essa compreensão é o que diferencia um relatório confiável, como o de contas ainda não pagas obtido nesta atividade, de um relatório com dados incompletos, duplicados ou de difícil manutenção.
