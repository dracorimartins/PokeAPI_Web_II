# Pokédex Web II

Aplicação de Pokédex desenvolvida com React e Vite. Os dados dos Pokémon são consultados em tempo real na [PokéAPI](https://pokeapi.co/).

## Requisitos

- Node.js `^20.19.0` ou `>=22.12.0`
- npm

## Instalação e execução

No terminal, acesse a pasta do projeto (a que contém o `package.json`) e instale as dependências:

```bash
npm install
```

Inicie o servidor de desenvolvimento do Vite:

```bash
npm run dev
```

Abra no navegador o endereço local mostrado no terminal (normalmente `http://localhost:5173`).

Este projeto usa Vite; portanto, o comando de desenvolvimento é `npm run dev`, não `npm start`.

## Outros comandos

```bash
npm run build    # gera a versão de produção em dist/
npm run preview  # serve localmente a versão gerada em dist/
npm run lint     # executa o ESLint
```

Para visualizar a versão de produção localmente, execute `npm run build` antes de `npm run preview`.

## Uso da aplicação

- Pesquise um Pokémon pelo nome ou pelo número da Pokédex, usando o campo de busca e a lupa ou a tecla Enter.
- Selecione um card para destacar o Pokémon e consultar seu ID, nome, altura, peso e habilidades.
- Use o seletor de tipo e os controles de paginação para navegar pelos resultados.

É necessária uma conexão com a internet para consultar a PokéAPI.

## Decisões de implementação

- **Consulta direta à API:** a aplicação usa `fetch` no navegador e os endpoints públicos da PokéAPI. A API não exige chave para essas consultas, evitando a necessidade de um servidor intermediário ou de armazenar credenciais.
- **Lista e detalhes:** a rota `/pokemon/?offset=...&limit=10` fornece os Pokémon da página. Como essa resposta contém referências resumidas, são feitas consultas a `/pokemon/{nome}` para obter detalhes como imagem e tipos.
- **Busca individual:** o texto do campo é removido de espaços excedentes e convertido para minúsculas antes da consulta a `/pokemon/{nome-ou-id}`. Respostas de erro, como Pokémon não encontrado, são apresentadas na interface.
- **Filtro por tipo:** a rota `/type/{tipo}` é usada para obter os Pokémon associados ao tipo escolhido; os detalhes de cada resultado são consultados na rota individual de Pokémon.
- **Estado da interface:** `useState` guarda o termo pesquisado, o Pokémon em destaque, os dados dos cards e os valores de paginação e filtro. Assim, a interface é renderizada novamente quando esses dados mudam.
- **Exibição:** os cards mostram imagem, nome e tipo(s); o painel de destaque exibe informações adicionais do Pokémon selecionado.