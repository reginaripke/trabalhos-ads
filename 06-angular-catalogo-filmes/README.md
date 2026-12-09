# Catálogo de Filmes com Angular

Disciplina: Desenvolvimento em JavaScript
Tecnologias: Angular, TypeScript

## O que foi pedido

Configurar o ambiente de desenvolvimento do Angular e criar um projeto simples, praticando a criação de componentes e módulos, a organização do código em uma arquitetura baseada em componentes e a navegação entre páginas por meio do Angular Router.

## Como foi resolvido

- Instalação do Angular CLI e criação do projeto `catalogo-filmes` com roteamento habilitado desde o início.
- Dois componentes de página gerados com `ng generate component`: `HomeComponent` e `SobreComponent`, cada um com sua própria classe TypeScript, template HTML e folha de estilos, registrados automaticamente no módulo principal (`AppModule`).
- Navegação entre as páginas configurada no `AppRoutingModule`, usando o Angular Router.
- O componente inicial demonstra três formas de data binding: interpolação, vinculação de evento e vinculação bidirecional.
- Projeto executado localmente com `ng serve` (`http://localhost:4200/`).

## Resposta à questão avaliativa

**Pergunta:** Durante o desenvolvimento de um site utilizando o framework Angular, o aluno criou componentes reutilizáveis, aplicou rotas para navegação entre páginas e utilizou data binding para exibir e atualizar informações dinamicamente. Nesse contexto, por que é importante compreender a arquitetura baseada em componentes e o funcionamento do data binding na construção de aplicações modernas com Angular?

**Resposta:** A arquitetura baseada em componentes é o que permite dividir uma aplicação em partes pequenas, independentes e reutilizáveis, cada uma responsável por uma parte específica da interface. No projeto desenvolvido, por exemplo, o cabeçalho e a navegação ficam isolados no componente raiz, enquanto cada página da aplicação é um componente próprio, com sua própria classe, template e estilos. Essa separação torna o código mais organizado e mais fácil de manter, pois uma alteração em um componente não interfere diretamente nos demais.

O data binding, por sua vez, é o mecanismo que conecta a lógica escrita em TypeScript ao que é exibido na tela. A interpolação exibe valores das propriedades do componente diretamente no HTML; a vinculação de evento permite que ações do usuário disparem métodos do componente; e a vinculação bidirecional mantém uma propriedade sempre sincronizada com um campo de formulário. Sem esse recurso, seria necessário manipular manualmente o DOM a cada mudança de estado, assim como em JavaScript puro, tornando o código mais extenso e sujeito a erros.

Compreender esses dois conceitos em conjunto é o que possibilita construir aplicações modernas de forma organizada e escalável: os componentes estruturam a aplicação em blocos reutilizáveis, o data binding mantém a interface sempre atualizada em relação ao estado da aplicação, e o roteamento, construído sobre esses mesmos componentes, permite navegar entre páginas sem recarregar o navegador, preservando o estado da aplicação durante a navegação.
