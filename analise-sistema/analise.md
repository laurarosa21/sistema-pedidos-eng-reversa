# Análise do Sistema Real

## Parte 1 – Análise do Sistema Real

### 1. Qual é o objetivo do sistema?

O site da Tropykaly Pizza e Lanches tem como objetivo apresentar os produtos oferecidos pelo estabelecimento, permitindo que os clientes consultem o cardápio e conheçam informações como imagens, nomes, preços e descrições dos produtos.

A plataforma também apresenta recursos relacionados à busca de produtos e à realização de pedidos, embora não tenha sido possível concluir todo o processo durante a análise.

### 2. Quais funcionalidades ele oferece?

Durante a navegação, foram identificadas as seguintes funcionalidades:

- Exibição de produtos disponíveis no estabelecimento.
- Apresentação de imagens, nomes, preços e descrições dos combos.
- Campo de busca de produtos.
- Opções de navegação por categorias e promoções.
- Aviso informando quando o estabelecimento está fechado.

Algumas opções não puderam ser verificadas completamente. As opções "Categorias" e "Promoções" não abriram durante os testes. Além disso, ao selecionar um combo, o site apresentou uma mensagem informando que o estabelecimento estava fechado, impedindo a continuidade do pedido.

### 3. Como o usuário interage com o sistema?

O usuário acessa o site pelo navegador e pode visualizar os produtos apresentados na página. Também pode utilizar o campo de busca para procurar produtos específicos.

Durante a inspeção do código da página, foi encontrada uma função JavaScript chamada `buscarProduto()`. Ela utiliza jQuery para obter o texto digitado no campo de busca e realiza uma requisição AJAX para o arquivo `js/ajax/buscar_produtos.php`, enviando o termo pesquisado pelo método POST.

Após receber a resposta, o conteúdo é inserido na área de resultados da página. Isso demonstra que a busca utiliza comunicação entre o navegador e um recurso do servidor sem exigir o recarregamento completo da página.

Não foi possível verificar todas as etapas da realização de um pedido, pois o estabelecimento aparecia como fechado durante os testes.

### 4. Como os produtos estão organizados?

Os produtos são apresentados por meio de informações como nome, imagem, preço e descrição. Os combos observados possuem uma apresentação própria, permitindo que o cliente conheça os itens e ingredientes que fazem parte da opção.

Também foram identificadas opções de navegação relacionadas a categorias e promoções, embora elas não tenham funcionado durante a observação.

## Parte 2 – Análise de Arquitetura

### 1. Tipo de arquitetura

Com base nos elementos observados, é possível identificar uma aplicação web que utiliza comunicação entre o navegador do usuário e recursos do servidor.

A interface é apresentada por meio de HTML, CSS e JavaScript. Também foi encontrado o uso de jQuery e AJAX para realizar a busca de produtos, além de uma referência a um arquivo PHP responsável por receber a pesquisa.

Essas informações indicam uma estrutura cliente-servidor. Entretanto, não foi possível identificar com segurança toda a arquitetura interna do sistema, pois não tivemos acesso ao código completo da aplicação.

### 2. Possível divisão em camadas

Com base nas evidências encontradas, podemos propor a seguinte divisão:

- **Camada de apresentação:** responsável pela exibição das páginas, produtos, imagens, preços e campos de interação. Foram identificados HTML, CSS, JavaScript e bibliotecas utilizadas na interface.
- **Camada de processamento:** responsável por receber e processar as solicitações feitas pelo usuário. A referência ao arquivo `buscar_produtos.php` indica a existência de um recurso no servidor relacionado à pesquisa.
- **Camada de dados:** possivelmente responsável pelo armazenamento e recuperação das informações dos produtos e demais dados do sistema. Entretanto, não foi possível identificar qual banco de dados é utilizado.

Essa divisão representa uma interpretação da estrutura observada, e não uma confirmação da organização interna do projeto.

### 3. Existe separação de responsabilidades?

Na parte visível da aplicação, é possível perceber uma divisão entre a apresentação dos elementos e a execução de algumas interações.

Um exemplo é a função `buscarProduto()`, que realiza a leitura do campo de pesquisa e solicita os resultados ao servidor por meio de AJAX. O arquivo PHP referenciado fica responsável por receber essa solicitação.

Porém, como não tivemos acesso ao conteúdo desse arquivo nem aos demais componentes do servidor, não é possível avaliar completamente a separação de responsabilidades na aplicação.

## Parte 3 – Análise de Design

### 1. Coesão

A função `buscarProduto()` apresenta uma responsabilidade relativamente específica: verificar o conteúdo do campo de busca e solicitar os resultados correspondentes.

Isso indica uma organização funcional nessa parte do código. Entretanto, não é possível avaliar a coesão de todo o sistema apenas com esse trecho.

### 2. Acoplamento

O código da busca apresenta dependência do jQuery e dos elementos identificados pelos seletores `#buscar` e `#area_busca`. Também depende do endereço do arquivo PHP utilizado na requisição.

Essas dependências mostram que a função está relacionada diretamente a elementos específicos da página e a um recurso do servidor. Não é possível afirmar, com base somente nesse exemplo, qual é o nível de acoplamento do sistema completo.

### 3. Separação de responsabilidades

Foi possível identificar uma separação parcial entre a interação realizada no navegador e o processamento solicitado ao servidor. A função JavaScript inicia a busca e o arquivo PHP referenciado recebe a solicitação.

Apesar disso, seria necessário analisar os demais arquivos para verificar se essa separação é mantida em outras funcionalidades do sistema.