# Persistência de Dados com SQLite no Android

Disciplina: Frameworks para Desenvolvimento de Software
Tecnologias: Android Studio, Java, SQLite

## O que foi pedido

Desenvolver uma aplicação Android simples em Java, com persistência de dados local em SQLite por meio da classe `SQLiteOpenHelper`, compreendendo na prática como funcionam o armazenamento e a recuperação de dados em aplicações mobile com banco de dados embutido.

Foi pedido um aplicativo com um formulário de cadastro de produtos (nome e preço), gravando os dados em um banco SQLite local e exibindo-os em uma lista, com validação dos campos antes de qualquer gravação.

## Como foi resolvido

- `Produto.java`: classe de domínio com os atributos `id`, `nome` e `preco`.
- `ProdutoDbHelper.java`: estende `SQLiteOpenHelper` e centraliza o acesso ao banco. Cria a tabela `produtos` (chave primária autoincrementada, colunas `nome` e `preco` obrigatórias), valida os dados antes de inserir (nome com pelo menos 3 caracteres e preço maior que zero) e lista os registros em ordem decrescente de `id`.
- `activity_main.xml`: layout com um campo de texto para o nome, um campo numérico para o preço, um botão "Salvar" e uma `ListView` para exibir os produtos cadastrados.
- `MainActivity.java`: valida os campos no clique do botão Salvar (nome obrigatório com mínimo de 3 caracteres; preço obrigatório, numérico e maior que zero), exibindo mensagens de erro em um `Toast` quando os dados são inválidos, e insere, limpa os campos e atualiza a lista quando válidos.

Os testes confirmaram que produtos válidos são salvos e listados, produtos inválidos (nome curto ou preço negativo) são rejeitados sem gravação, e os dados persistem após fechar e reabrir o aplicativo, já que o SQLite grava em arquivo na área privada do app (ao contrário de uma lista mantida apenas em memória).

## Resposta à questão avaliativa

**Pergunta:** Qual a vantagem de usar o SQLite em aplicações mobile em comparação ao armazenamento somente em memória?

**Resposta:** A principal vantagem é a persistência. Dados mantidos apenas em memória vivem enquanto o processo do aplicativo existe, e são perdidos quando o usuário fecha o app, quando o Android encerra o processo para liberar recursos ou quando o dispositivo é reiniciado. O SQLite grava os dados em arquivo no armazenamento interno do dispositivo, por isso eles continuam disponíveis na próxima execução, como comprovado no teste de reinicio do aplicativo.

O SQLite também é um banco relacional embutido no Android, que não exige servidor nem conexão com a internet (acesso offline e resposta rápida), oferece estrutura de tabelas, tipos e restrições (como `NOT NULL` e chave primária) para manter a integridade dos dados, permite consultas em SQL sem carregar todo o conjunto de dados em memória, e suporta transações, que evitam gravações parciais.

Para aplicações que precisam sincronizar com dados online, o `SQLiteOpenHelper` resolve bem o armazenamento local, mas não sincroniza nada por si só. O caminho mais indicado é uma arquitetura offline-first: o SQLite continua como fonte de dados local da interface, enquanto uma camada de sincronização troca dados com um servidor por uma API REST. Isso envolve guardar metadados de sincronização em cada registro (carimbo de data/hora da última alteração, status pendente/enviado/erro), enviar alterações em segundo plano com filas e novas tentativas, e definir uma política de resolução de conflitos. Em projetos maiores, vale considerar bibliotecas de nível mais alto sobre o SQLite, como o Room, ou serviços de sincronização em tempo real, como o Firebase.
