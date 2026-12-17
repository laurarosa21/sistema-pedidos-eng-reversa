# Arquitetura e Padrões de Projeto

## Parte 4 – Análise de Padrões de Projeto

### 1. O sistema aparenta utilizar padrões de projeto?

Não foi possível confirmar a utilização de padrões de projeto específicos no sistema, pois não tivemos acesso ao código-fonte completo.

A inspeção permitiu identificar tecnologias e recursos utilizados na aplicação, como JavaScript, jQuery, AJAX e PHP. Porém, a presença dessas tecnologias não significa necessariamente que padrões como MVC, Factory ou Singleton estejam implementados.

### 2. Onde poderiam existir Factory, Singleton e MVC?

Os padrões poderiam ser aplicados em diferentes partes da aplicação:

- **Factory:** poderia ser utilizada para criar objetos relacionados aos produtos, combos e itens do pedido, centralizando a criação desses elementos.
- **Singleton:** poderia ser utilizado para controlar uma instância compartilhada de algum serviço, como uma configuração geral da aplicação ou um componente de acesso a dados.
- **MVC:** poderia organizar o sistema em três partes: Model, responsável pelos dados e regras; View, responsável pela interface; e Controller, responsável por receber as ações do usuário e coordenar as operações.

Essas são possibilidades de aplicação, não padrões confirmados no sistema real.

### 3. Onde poderiam ser aplicados?

O padrão Factory poderia ser utilizado na criação de produtos e combos, evitando que a lógica de criação fique espalhada pelo sistema.

O Singleton poderia ser aplicado a um serviço que precise manter uma única instância compartilhada durante a execução da aplicação, desde que essa necessidade exista.

O MVC poderia ser utilizado para separar a apresentação do cardápio, as regras relacionadas aos pedidos e o processamento das solicitações realizadas pelo usuário.

## Parte 8 – Proposta de Arquitetura

Para melhorar a organização e facilitar a manutenção do sistema, proponho uma arquitetura dividida em camadas, utilizando conceitos do padrão MVC.

### 1. Camada de apresentação (View)

Responsável pela interface que o usuário utiliza para visualizar o cardápio, pesquisar produtos, consultar combos e interagir com as funcionalidades disponíveis.

Essa camada poderia utilizar HTML, CSS e JavaScript, mantendo a apresentação separada das regras de negócio.

### 2. Camada de controle (Controller)

Responsável por receber as ações realizadas pelo usuário, como pesquisar produtos, selecionar um combo e iniciar um pedido.

O Controller encaminharia as solicitações para os serviços responsáveis pelo processamento.

### 3. Camada de serviços (Service)

Responsável por concentrar as regras de negócio, como verificar a disponibilidade dos produtos, calcular valores e validar as informações de um pedido.

### 4. Camada de dados (Repository)

Responsável por realizar a comunicação com o banco de dados, permitindo consultar, cadastrar, atualizar e remover informações.

### 5. Modelos (Model)

Representariam as principais entidades do sistema, como Produto, Categoria, Combo, Cliente e Pedido.

### Benefícios da proposta

A divisão em camadas ajudaria a reduzir a dependência entre os componentes, tornando o sistema mais organizado e facilitando a manutenção.

Também permitiria que alterações na interface fossem realizadas sem precisar modificar diretamente as regras de negócio, desde que as responsabilidades fossem respeitadas.

## Parte 9 – Aplicação de Padrões

### Factory

O padrão Factory poderia ser utilizado para centralizar a criação dos objetos do sistema.

Por exemplo, uma fábrica poderia criar objetos do tipo Produto ou Combo de acordo com as informações recebidas. Dessa forma, a lógica de criação ficaria concentrada em um único componente.

### Singleton

O padrão Singleton poderia ser utilizado para garantir uma única instância de um serviço compartilhado, como um componente de configuração da aplicação.

Isso evitaria a criação de várias instâncias desnecessárias do mesmo componente.

É importante destacar que os padrões Factory e Singleton são sugestões de aplicação para uma possível melhoria da arquitetura. Não há evidências suficientes para afirmar que já estejam presentes no sistema analisado.

## Justificativa da Modelagem UML

# Justificativa da Modelagem UML

O diagrama foi elaborado com base nas funcionalidades observadas no site e nas informações disponíveis durante a análise.

A classe `ItemCardapio` representa os elementos gerais apresentados no cardápio, reunindo informações como nome, descrição, preço e imagem. As classes `Produto` e `Combo` herdam suas características, pois representam tipos diferentes de itens oferecidos pelo estabelecimento.

A classe `Categoria` foi incluída para representar a organização dos itens do cardápio. Essa entidade foi inferida a partir da existência da opção de navegação por categorias no site.

A classe `Cliente` representa o usuário que poderá realizar pedidos. Já as classes `Pedido` e `ItemPedido` representam uma possível estrutura para registrar uma compra e seus respectivos itens.

Um pedido possui um ou mais itens, e cada item faz referência a um elemento do cardápio. Essa organização permite representar a quantidade e o preço de cada item, além de possibilitar o cálculo do valor total.

Como não tivemos acesso ao código-fonte completo e não foi possível concluir o processo de compra, algumas classes e relacionamentos foram definidos com base em uma interpretação do funcionamento esperado do sistema.

Portanto, o diagrama representa uma proposta conceitual do domínio da aplicação, e não uma reprodução confirmada de sua estrutura interna.