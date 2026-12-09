-- ============================================================
-- Atividade Pratica - U2_A3 Uso de Constraints (Restricoes)
-- Disciplina: Programacao e Desenvolvimento de Banco de Dados
-- ============================================================

-- -------------------------------------------------------------
-- 0) Recriacao da base utilizada na atividade anterior (U1_A1)
-- -------------------------------------------------------------
CREATE DATABASE IF NOT EXISTS empresa;
USE empresa;

DROP TABLE IF EXISTS funcionarios;

CREATE TABLE funcionarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100),
    departamento VARCHAR(50),
    salario DECIMAL(10, 2),
    data_admissao DATE
);

INSERT INTO funcionarios (nome, departamento, salario, data_admissao) VALUES
('Carla Lopes',     'Financeiro', 5000.00, '2018-03-15'),
('Bruno Alves',     'TI',         6200.00, '2019-07-01'),
('Rafael Teixeira', 'TI',         5800.00, '2020-01-10'),
('Debora Santos',   'Marketing',  4500.00, '2021-05-20'),
('Amanda Cabral',   'Financeiro', 4700.00, '2022-02-14'),
('Carol Eliese',    'Marketing',  4900.00, '2017-11-30');

-- -------------------------------------------------------------
-- 1) Insercao de dados: novos funcionarios
-- -------------------------------------------------------------
INSERT INTO funcionarios (nome, departamento, salario) VALUES
('Fernanda Alves', 'Financeiro', 5200.00),
('Lucas Martins',  'Marketing',  4800.00);

-- -------------------------------------------------------------
-- 2) Atualizacao de dados: aumento de 10% no salario
--    de um funcionario especifico
-- -------------------------------------------------------------
UPDATE funcionarios
SET salario = salario * 1.10
WHERE nome = 'Carla Lopes';

-- -------------------------------------------------------------
-- 3) Exclusao de dados: remover funcionarios do departamento de TI
-- -------------------------------------------------------------
DELETE FROM funcionarios
WHERE departamento = 'TI';

-- -------------------------------------------------------------
-- 4) Modificacao de estrutura: adicionar coluna 'email'
-- -------------------------------------------------------------
ALTER TABLE funcionarios
ADD email VARCHAR(100);

-- -------------------------------------------------------------
-- 5) Modificacao de estrutura: alterar o tipo da coluna 'salario'
--    de DECIMAL para FLOAT
-- -------------------------------------------------------------
ALTER TABLE funcionarios
MODIFY COLUMN salario FLOAT;

-- -------------------------------------------------------------
-- 6) Modificacao de estrutura: remover a coluna 'data_admissao'
-- -------------------------------------------------------------
ALTER TABLE funcionarios
DROP COLUMN data_admissao;

-- -------------------------------------------------------------
-- (preenchimento dos e-mails, para que a constraint seguinte
--  seja aplicada sobre dados reais e nao apenas sobre colunas
--  vazias)
-- -------------------------------------------------------------
UPDATE funcionarios SET email = 'carla.lopes@empresa.com'    WHERE nome = 'Carla Lopes';
UPDATE funcionarios SET email = 'debora.santos@empresa.com'  WHERE nome = 'Debora Santos';
UPDATE funcionarios SET email = 'amanda.cabral@empresa.com'  WHERE nome = 'Amanda Cabral';
UPDATE funcionarios SET email = 'carol.eliese@empresa.com'   WHERE nome = 'Carol Eliese';
UPDATE funcionarios SET email = 'fernanda.alves@empresa.com' WHERE nome = 'Fernanda Alves';
UPDATE funcionarios SET email = 'lucas.martins@empresa.com'  WHERE nome = 'Lucas Martins';

-- -------------------------------------------------------------
-- 7) Manipulacao de constraints: adicionar constraint UNIQUE
--    para a coluna 'email'
-- -------------------------------------------------------------
ALTER TABLE funcionarios
ADD CONSTRAINT uq_funcionarios_email UNIQUE (email);

-- -------------------------------------------------------------
-- Verificacao final: estrutura e dados atualizados da tabela
-- -------------------------------------------------------------
DESCRIBE funcionarios;
SELECT * FROM funcionarios;
