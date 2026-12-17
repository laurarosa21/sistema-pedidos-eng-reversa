# Sistema de Pedidos — Engenharia Reversa

## Disciplina
- **Disciplina:** Arquitetura de Sistemas
- **Professor:** Dr. Renato William Rodrigues de Souza
- **Curso:** Análise e Desenvolvimento de Sistemas
- **Instituição:** IFCE — Campus Boa Viagem

## Sobre o Projeto

Este projeto consiste na análise e refatoração de um sistema de pedidos desenvolvido em HTML, CSS e JavaScript.

A atividade teve como objetivo analisar a estrutura original do sistema, identificar problemas de organização e arquitetura e aplicar melhorias para facilitar a manutenção e a evolução do código.

## Problemas identificados

Durante a análise do sistema original, foram identificados alguns problemas:

- Falta de separação adequada de responsabilidades.
- Alto acoplamento entre algumas funcionalidades.
- Baixa organização dos arquivos.
- Dificuldade de manutenção e evolução do código.
- Concentração de diferentes responsabilidades em partes do sistema.

## Melhorias realizadas

O sistema foi reorganizado em módulos, separando as responsabilidades de cada parte.

A nova estrutura ficou organizada da seguinte forma:

```text
projeto/
├── index.html
├── style.css
└── js/
    ├── main.js
    ├── controllers/
    │   └── pedidoController.js
    ├── factories/
    │   ├── pedidoFactory.js
    │   └── produtoFactory.js
    ├── models/
    │   ├── produto.js
    │   └── pedido.js
    ├── repositories/
    │   └── pedidoRepositorio.js
    └── services/
        └── pedidoService.js
```

### Separação de responsabilidades

- **Models:** representam os dados e as entidades do sistema.
- **Factories:** centralizam a criação de produtos e pedidos.
- **Services:** concentram as regras e operações relacionadas aos pedidos.
- **Repositories:** cuidam do armazenamento e da recuperação dos dados.
- **Controllers:** controlam as interações entre a interface e as funcionalidades do sistema.
- **Main:** inicializa o sistema.

## Padrões de Projeto aplicados

### Factory

O padrão Factory foi utilizado para centralizar a criação de produtos e pedidos, evitando que essa responsabilidade fique espalhada pelo código.

Foram implementadas as classes `ProdutoFactory` e `PedidoFactory`.

### Singleton

O padrão Singleton foi aplicado ao `PedidoService`, garantindo que o sistema utilize uma única instância desse serviço durante sua execução.

Isso evita a criação desnecessária de várias instâncias responsáveis pelas operações dos pedidos.

## Tecnologias utilizadas

- HTML
- CSS
- JavaScript
- Git e GitHub
- Visual Studio Code

## Como executar

1. Baixe ou clone o repositório.
2. Abra a pasta do projeto no Visual Studio Code.
3. Execute o arquivo `index.html` utilizando a extensão Live Server.
4. Utilize a interface para adicionar produtos e realizar pedidos.

## Considerações finais

A refatoração buscou melhorar a organização do sistema, separar as responsabilidades e facilitar a manutenção do código.

A aplicação dos padrões Factory e Singleton também contribuiu para uma estrutura mais organizada e adequada aos conceitos estudados na disciplina.