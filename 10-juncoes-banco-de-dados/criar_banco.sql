-- Criação da base de dados "Loja" e das estruturas de dados (DDL),
-- conforme o Diagrama Entidade-Relacionamento (DER) apresentado no roteiro.

CREATE DATABASE IF NOT EXISTS Loja;
USE Loja;

-- Tabela Estado

CREATE TABLE Estado (
    ID INT PRIMARY KEY AUTO_INCREMENT,
    Nome VARCHAR(50) NOT NULL,
    UF CHAR(2) NOT NULL
);

-- Tabela Municipio (N:1 com Estado)
CREATE TABLE Municipio (
    ID INT PRIMARY KEY AUTO_INCREMENT,
    Estado_ID INT NOT NULL,
    Nome VARCHAR(80) NOT NULL,
    CodIBGE INT NOT NULL,
    CONSTRAINT fk_Municipio_Estado FOREIGN KEY (Estado_ID) REFERENCES Estado (ID)
);

-- Tabela Cliente (N:1 com Municipio)
CREATE TABLE Cliente (
    ID INT PRIMARY KEY AUTO_INCREMENT,
    Nome VARCHAR(80) NOT NULL,
    CPF CHAR(11) NOT NULL,
    Celular CHAR(11),
    EndLogradouro VARCHAR(100) NOT NULL,
    EndNumero VARCHAR(10) NOT NULL,
    EndMunicipio INT NOT NULL,
    EndCEP CHAR(8),
    Municipio_ID INT NOT NULL,
    CONSTRAINT fk_Cliente_Municipio FOREIGN KEY (Municipio_ID) REFERENCES Municipio (ID)
);

-- Tabela ContaReceber (N:1 com Cliente)
CREATE TABLE ContaReceber (
    ID INT PRIMARY KEY AUTO_INCREMENT,
    Cliente_ID INT NOT NULL,
    FaturaVendaID INT,
    DataConta DATE NOT NULL,
    DataVencimento DATE NOT NULL,
    Valor DECIMAL(18,2) NOT NULL,
    Situacao ENUM('1','2','3') NOT NULL,
    CONSTRAINT fk_ContaReceber_Cliente FOREIGN KEY (Cliente_ID) REFERENCES Cliente (ID)
);

SHOW TABLES;
