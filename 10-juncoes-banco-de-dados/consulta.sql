-- Script de consulta (DQL): criação de uma VIEW que junta as tabelas
-- ContaReceber e Cliente, retornando apenas as contas ainda não pagas (Situacao = 1).

USE Loja;

CREATE VIEW vw_contas_a_receber AS
SELECT
    cr.ID            AS ID_ContaReceber,
    c.Nome           AS NomeCliente,
    c.CPF            AS CPFCliente,
    cr.DataVencimento,
    cr.Valor
FROM ContaReceber cr
INNER JOIN Cliente c ON cr.Cliente_ID = c.ID
WHERE cr.Situacao = '1';

SELECT * FROM vw_contas_a_receber;
