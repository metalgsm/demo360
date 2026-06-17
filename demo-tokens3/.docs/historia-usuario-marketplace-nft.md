# História de Usuário — Marketplace de NFTs

**Persona:** Colecionador de arte digital

**História**

Como colecionador de arte digital, quero uma aplicação de página única onde eu possa explorar obras, coleções e criadores e abrir cada obra em destaque, para descobrir e acompanhar NFTs de forma fluida, sem recarregar a página.

**Contexto**

A aplicação abre em uma vitrine com uma obra principal em destaque e seções de obras, coleções e criadores. Toda a navegação acontece dentro da mesma página, sem recarregamento. O acervo inicial é formado por 7 obras, cujas imagens ficam na pasta `.imgs/` — todas precisam aparecer na experiência. A conexão de carteira e a compra são simuladas (sem transações reais), apenas para demonstrar o fluxo de ponta a ponta.

**Critérios de aceitação**

- Ao abrir a aplicação, vejo uma vitrine com uma obra em destaque e as seções "Em destaque", "Coleções" e "Criadores".
- As 7 imagens da pasta `.imgs/` aparecem como obras navegáveis na vitrine e na exploração; nenhuma fica de fora.
- Consigo navegar entre vitrine, explorar, coleções e criadores sem recarregar a página, com a seção atual destacada.
- Posso explorar um grid de obras com busca por nome e uma ordenação simples (por preço e mais recentes).
- Ao clicar em uma obra, abro o detalhe com a imagem ampliada, título, criador, preço e a opção de comprar ou ofertar.
- Posso entrar em uma coleção e ver as obras que pertencem a ela, e abrir o perfil de um criador com suas obras.
- Posso conectar uma carteira (simulada); ao conectar, o topo da página mostra que estou logado.
- Ao confirmar uma compra ou oferta (simulada), recebo uma confirmação visual de sucesso.
- A experiência funciona bem no celular e no desktop e abre direto no navegador.
