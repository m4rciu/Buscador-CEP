## Buscador de CEP

Aplicação web desenvolvida como projeto acadêmico, com o objetivo de consultar endereços brasileiros por meio de um CEP, utilizando a API pública ViaCEP.

## Sobre o projeto

O Buscador de CEP permite que o usuário informe um CEP e receba informações sobre o endereço correspondente, como logradouro, bairro, cidade e estado.

O projeto foi desenvolvido utilizando HTML5, CSS3 e JavaScript moderno (ES6+).

## Funcionalidades

- Consulta de CEP utilizando a API ViaCEP.
- Validação do formato do CEP.
- Identificação de CEPs inexistentes.
- Tratamento de erros de conexão e requisição.
- Indicador visual durante o carregamento.
- Exibição dinâmica dos resultados na página.
- Interface responsiva para computadores e dispositivos móveis.
- Navegação por teclado e recursos de acessibilidade.

## Tecnologias utilizadas

- **HTML5:** estruturação semântica da página.
- **CSS3:** estilização, Flexbox e responsividade.
- **JavaScript (ES6+):** lógica da aplicação e manipulação do DOM.
- **Fetch API:** comunicação com a API externa.
- **ViaCEP:** serviço público de consulta de CEPs.

## Estrutura do projeto

```text
Buscador_CEP/
│
├── index.html
│
├── css/
│   └── style.css
│
└── JAVA_SCRIPT/
    ├── main.js
    └── api.js
```

## Como executar o projeto

1. Baixe ou clone este repositório.
2. Abra a pasta do projeto no Visual Studio Code.
3. Execute o arquivo `index.html` utilizando uma extensão de servidor local, como Live Server.
4. Digite um CEP válido no campo de pesquisa.
5. Clique em Pesquisar para visualizar o endereço.

## API utilizada

O projeto utiliza a API pública ViaCEP.

Documentação oficial: https://viacep.com.br/

Exemplo de consulta:

```text
https://viacep.com.br/ws/44050734/json/
```

## Exemplos de teste

| Entrada | Resultado esperado |
|---|---|
| 44050734 | Endereço encontrado |
| 12345 | Formato de CEP incorreto |
| 99999999 | CEP não encontrado |
| Sem conexão | Mensagem de falha de conexão |

## Objetivo acadêmico

Este projeto foi desenvolvido para praticar conceitos fundamentais do desenvolvimento web, incluindo HTML semântico, CSS responsivo, JavaScript moderno, módulos, manipulação do DOM, consumo de APIs REST e tratamento de erros.

---

**Projeto acadêmico — 2026**