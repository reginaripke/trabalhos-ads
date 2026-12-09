-- ============================================================
-- Atividade Pratica - U1_A1 Criacao de Tabelas
-- Disciplina: Programacao e Desenvolvimento de Banco de Dados
-- ============================================================

-- -------------------------------------------------------------
-- 1) Criacao do banco de dados e selecao para uso
-- -------------------------------------------------------------
CREATE DATABASE IF NOT EXISTS empresa;
USE empresa;

-- -------------------------------------------------------------
-- 2) Criacao da tabela 'funcionarios'
--    id             -> chave primaria, gerada automaticamente
--    nome           -> nome do funcionario
--    departamento   -> setor em que o funcionario trabalha
--    salario        -> valor com 2 casas decimais
--    data_admissao  -> data em que o funcionario foi contratado
-- -------------------------------------------------------------
DROP TABLE IF EXISTS funcionarios;

CREATE TABLE funcionarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100),
    departamento VARCHAR(50),
    salario DECIMAL(10, 2),
    data_admissao DATE
);

-- -------------------------------------------------------------
-- 3) Insercao de dados ficticios (6 funcionarios, 3 departamentos
--    diferentes, faixas salariais diferentes)
-- -------------------------------------------------------------
INSERT INTO funcionarios (nome, departamento, salario, data_admissao) VALUES
('Carla Lopes',       'Financeiro', 5000.00, '2018-03-15'),
('Bruno Alves',       'TI',         6200.00, '2019-07-01'),
('Rafael Teixeira',   'TI',         5800.00, '2020-01-10'),
('Debora Santos',     'Marketing',  4500.00, '2021-05-20'),
('Amanda Cabral',     'Financeiro', 4700.00, '2022-02-14'),
('Carol Eliese',      'Marketing',  4900.00, '2017-11-30');

-- -------------------------------------------------------------
-- 4) Consulta simples: todos os funcionarios do departamento de TI
-- -------------------------------------------------------------
SELECT *
FROM funcionarios
WHERE departamento = 'TI';

-- -------------------------------------------------------------
-- 5) Renomeacao de colunas e operacao com string (UPPER + AS)
-- -------------------------------------------------------------
SELECT
    UPPER(nome) AS `Nome do Funcionário`,
    departamento AS `Área de Atuação`
FROM funcionarios;

-- -------------------------------------------------------------
-- 6) Ordenacao e agrupamento: total de salarios por departamento,
--    do maior para o menor
-- -------------------------------------------------------------
SELECT
    departamento,
    SUM(salario) AS total_salarios
FROM funcionarios
GROUP BY departamento
ORDER BY total_salarios DESC;

-- -------------------------------------------------------------
-- 7) Consulta com LIKE: funcionarios cujo nome comeca com 'A'
-- -------------------------------------------------------------
SELECT *
FROM funcionarios
WHERE nome LIKE 'A%';
