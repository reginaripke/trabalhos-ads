-- Script de manipulacao de dados (DML), responsavel por popular
-- todas as tabelas da base de dados "Loja" com, no minimo, tres registros cada.

USE Loja;

INSERT INTO Estado (Nome, UF) VALUES
('Sao Paulo', 'SP'),
('Minas Gerais', 'MG'),
('Rio de Janeiro', 'RJ');

-- Municipios (vinculados aos estados inseridos acima)
INSERT INTO Municipio (Estado_ID, Nome, CodIBGE) VALUES
(1, 'Sao Paulo', 3550308),
(2, 'Belo Horizonte', 3106200),
(3, 'Rio de Janeiro', 3304557);

-- Clientes (vinculados aos municipios inseridos acima)
INSERT INTO Cliente (Nome, CPF, Celular, EndLogradouro, EndNumero, EndMunicipio, EndCEP, Municipio_ID) VALUES
('Carla Lopes', '11122233344', '11988887777', 'Rua das Flores', '120', 1, '01310100', 1),
('Bruno Alves', '22233344455', NULL, 'Avenida Afonso Pena', '85', 2, NULL, 2),
('Rafael Teixeira', '33344455566', '35999991234', 'Rua Barao do Rio Branco', '47', 2, '37200000', 2);

-- Contas a receber (vinculadas aos clientes inseridos acima)
-- Situacao: 1 - Conta registrada, 2 - Conta cancelada, 3 - Conta paga
INSERT INTO ContaReceber (Cliente_ID, FaturaVendaID, DataConta, DataVencimento, Valor, Situacao) VALUES
(1, 1001, '2026-10-05', '2026-11-05', 350.00, '1'),
(2, 1002, '2026-10-10', '2026-11-10', 780.50, '2'),
(3, 1003, '2026-10-15', '2026-11-15', 199.90, '3'),
(1, 1004, '2026-11-01', '2026-12-01', 420.00, '1'),
(3, 1005, '2026-11-03', '2026-12-03', 95.00, '1');

SELECT * FROM Estado;
SELECT * FROM Municipio;
SELECT * FROM Cliente;
SELECT * FROM ContaReceber;
