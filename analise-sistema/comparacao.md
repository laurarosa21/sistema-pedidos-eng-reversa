# Comparação entre o Sistema Real e o Sistema Didático

## Parte 5 – Comparação com o Sistema Didático

A comparação considera o site real da Tropykaly Pizza e Lanches e o sistema didático de pedidos desenvolvido nas atividades anteriores.

| Critério | Sistema Real – Tropykaly | Sistema Didático |
|---|---|---|
| Arquitetura | Aplicação web com comunicação entre navegador e recursos do servidor. A estrutura interna completa não foi identificada. | Código organizado em arquivos e módulos, permitindo observar melhor a estrutura do projeto. |
| Coesão | Foi possível observar uma função de busca com responsabilidade específica, mas não avaliar todo o sistema. | A organização em módulos permite separar responsabilidades entre as partes do sistema. |
| Acoplamento | A função de busca depende de elementos da página, jQuery e de um endereço específico no servidor. | A separação entre módulos pode reduzir dependências diretas, dependendo de como as classes e funções são utilizadas. |
| Organização | Apresenta uma interface voltada ao uso dos clientes, com produtos, preços, imagens e busca. | Possui uma estrutura de código voltada ao aprendizado dos conceitos de programação e arquitetura. |
| Flexibilidade | Não foi possível avaliar completamente, pois não temos acesso ao código-fonte completo. | A estrutura do código pode ser analisada e modificada diretamente, facilitando a realização de melhorias. |

### Principais diferenças

A principal diferença entre os dois sistemas está na finalidade e na possibilidade de acesso à estrutura interna.

O sistema real é uma aplicação utilizada por um estabelecimento, com uma interface voltada para os clientes e recursos de comunicação com o servidor. Durante a inspeção, foram encontrados JavaScript, jQuery, AJAX e uma referência a um arquivo PHP utilizado na busca de produtos.

Já o sistema didático foi desenvolvido para trabalhar conceitos de programação e arquitetura de software. Por isso, seu código está disponível para análise e permite observar diretamente a organização dos arquivos e a divisão das responsabilidades.

O sistema real apresenta uma interface mais próxima de uma aplicação utilizada no cotidiano, enquanto o sistema didático permite compreender e modificar sua estrutura com mais facilidade.

## Parte 10 – Reflexão Crítica

### 1. É possível modelar um sistema sem ver o código?

Sim. É possível elaborar uma modelagem com base no comportamento do sistema, nas funcionalidades disponíveis e nas informações apresentadas ao usuário. Entretanto, essa modelagem será baseada em observações e inferências, podendo não representar todos os detalhes da implementação original.

### 2. Qual a importância da modelagem?

A modelagem é importante porque ajuda a compreender como um sistema está organizado, quais são suas principais entidades e como elas se relacionam. Também facilita a comunicação entre os desenvolvedores e contribui para o planejamento de alterações e melhorias.

### 3. Qual a diferença entre um sistema real e um sistema didático?

Um sistema real é desenvolvido para atender necessidades de usuários e funcionar em uma situação prática. Já um sistema didático tem como principal finalidade ensinar conceitos e permitir que os estudantes pratiquem o desenvolvimento de software.

A análise de um sistema real exige mais observação e interpretação quando o código não está disponível. No sistema didático, é possível consultar diretamente os arquivos e compreender melhor como as funcionalidades foram implementadas.