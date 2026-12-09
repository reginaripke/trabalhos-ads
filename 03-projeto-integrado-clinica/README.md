# Projeto Integrado - Plataforma de Saúde (Clínica Vida+)

Projeto Integrado do curso de Análise e Desenvolvimento de Sistemas
Caso de estudo fictício: digitalização gradual dos processos de uma clínica

## O que foi pedido

Propor um conjunto de soluções tecnológicas para informatizar gradualmente os processos administrativos e assistenciais de uma clínica fictícia (Clínica Vida+), integrando, em um único projeto, conceitos de métodos ágeis, lógica de programação, estruturas de dados e engenharia de requisitos. O trabalho foi dividido em cinco frentes complementares.

## Como foi resolvido

**1. Gerenciamento ágil com Scrum** — o desenvolvimento foi organizado em quatro sprints de duas semanas (oito semanas no total), com um quadro Kanban no Trello estruturado em quatro colunas (Backlog do Produto, Sprint Atual, Em Progresso, Concluído), permitindo acompanhar o progresso e sustentar entregas de valor a cada ciclo.

**2. Sistema de cadastro de pacientes em Python** (`cadastro_pacientes.py`) — um CRUD em memória (lista de dicionários) com cadastro de pacientes (nome, idade, telefone), cálculo de estatísticas (total, idade média, mais novo/mais velho), busca por nome com correspondência parcial, listagem completa e um menu textual em loop, com validação de todas as entradas.

**3. Lógica de controle de acesso ao atendimento** — modelada com quatro variáveis booleanas (A: agendamento, B: documentos em dia, C: médico disponível, D: pagamentos em dia) e duas expressões lógicas: consulta normal `(A ∧ B ∧ C) ∨ (B ∧ C ∧ D)` e emergência `C ∧ (B ∨ D)`, cada uma com sua tabela-verdade completa (16 linhas). Das 16 combinações possíveis, a consulta normal é autorizada em apenas 3 (18,75%), contra 6 para emergência (37,5%), refletindo regras de emergência propositalmente mais flexíveis, concentradas na disponibilidade do médico.

**4. Algoritmo de fila de atendimento (FIFO)** (`pseudocodigo_fila_fifo.txt`) — estrutura First In, First Out em pseudocódigo, com operações de inserir no final (enfileirar) e remover do início (desenfileirar), validada com um exemplo de execução com três pacientes fictícios.

**5. Diagrama de casos de uso (UML)** — consolida os atores (secretária e médico) e suas funcionalidades: a secretária concentra seis casos de uso ligados a cadastros e agendamentos (com relações de extensão entre Agendar/Confirmar Consulta e Cadastrar Paciente), e o médico tem Gerar Receita, que sempre inclui Imprimir Receita.

## Conclusão

O projeto permitiu aplicar, de forma conjunta, conhecimentos normalmente trabalhados isoladamente ao longo do curso: o Scrum tornou visível o andamento sprint a sprint, a implementação em Python consolidou práticas de programação estruturada com listas e dicionários, a modelagem das regras de acesso reforçou o uso de lógica booleana na especificação de regras de negócio, o algoritmo de fila aplicou uma estrutura de dados clássica a um problema real de atendimento, e o diagrama de casos de uso organizou visualmente as funcionalidades do sistema para etapas futuras de desenvolvimento.
