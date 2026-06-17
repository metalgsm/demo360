# Spec Técnica — SPA NFT Marketplace

**Versão:** 1.0
**Origem:** design "SPA-NFT" (protótipo React + Vite + Tailwind + shadcn/ui)
**Alvo de entrega:** SPA estática, executável direto no Chrome via `file://`, sem build/servidor/deploy.

> Legenda de confiança: **[Confirmado]** = extraído da arquitetura do design. **[Inferido]** = derivado por convenção de marketplace de NFT, a validar. **[A confirmar]** = valor exato não disponível no design e precisa ser fornecido.

---

## 1. Objetivo e contexto

Construir uma aplicação de página única (SPA) de marketplace de NFTs que permita explorar obras, coleções e criadores, ver o detalhe de cada obra e simular conexão de carteira e compra. A aplicação deve abrir diretamente no navegador, sem backend.

- **[Confirmado]** O design é um protótipo React/Vite com Tailwind e biblioteca de componentes shadcn/ui.
- **[Confirmado]** Componentes de domínio existentes: `NFTCard`, `CollectionCard`, `CreatorCard`, além de `ImageWithFallback` para imagens.
- **[Inferido]** Não há blockchain real: dados, carteira e transações são mockados.

---

## 2. Arquitetura

### 2.1 Runtime alvo (estático)

- **Single-page**, sem recarregamento entre telas.
- **Roteamento client-side por hash** (`#/...`). Hash é obrigatório porque, sob `file://`, a History API não permite deep-link/refresh confiável.
- **Estado em memória** (objeto `store`), sem persistência externa. `localStorage` apenas se solicitado.
- **Dados mockados** isolados em um único módulo (`data.js` ou objeto embutido), fáceis de editar.
- **Sem dependências de rede obrigatórias.** Qualquer CDN (fonte, ícones) deve ser sinalizada; preferir embutir.

### 2.2 Relação com o protótipo de origem

O design usa React + shadcn/ui. Na entrega estática, cada primitivo shadcn é reimplementado em HTML/CSS/JS vanilla equivalente (ver seção 6). A fidelidade visual (tokens, tipografia, espaçamento) é preservada; a tecnologia de runtime muda.

### 2.3 Camadas

1. **Dados** — coleção de objetos NFT, Collection, Creator (mock).
2. **Estado/Store** — rota atual, carteira (conectado/endereço), filtros/busca, item selecionado.
3. **Roteador** — escuta `hashchange`, resolve a view e renderiza.
4. **Views** — Home, Explorar, Coleções, Coleção, Criadores, Criador, Detalhe do NFT.
5. **Componentes** — cards, header, modais, toasts, estados de carregamento.

---

## 3. Arquitetura de informação e rotas

| Rota (hash) | View | Descrição |
|---|---|---|
| `#/` | Home / vitrine | Destaque + seções "Em destaque", "Coleções em alta", "Criadores" |
| `#/explore` | Explorar | Grid de NFTs com busca, filtros e ordenação |
| `#/collections` | Coleções | Lista de `CollectionCard` |
| `#/collection/:id` | Coleção | Banner, estatísticas e itens (abas) |
| `#/creators` | Criadores | Lista de `CreatorCard` |
| `#/creator/:id` | Criador | Perfil com abas "Criados" e "Colecionados" |
| `#/nft/:id` | Detalhe do NFT | Imagem, atributos, preço, comprar/ofertar, histórico |

Overlays (não são rotas): **modal de conectar carteira** e **modal de compra/oferta**.

**[Inferido]** Os nomes de rota acima são convenção; ajustar à navegação final do design.

---

## 4. Modelo de dados (mock)

### 4.1 NFT

```json
{
  "id": "nft-01",
  "name": "Título da obra",
  "image": ".imgs/obra-01.png",
  "description": "Descrição da obra.",
  "creatorId": "creator-01",
  "collectionId": "collection-01",
  "price": { "amount": 1.25, "currency": "ETH" },
  "status": "listed",            // listed | auction | sold
  "attributes": [{ "trait": "Background", "value": "Azul" }],
  "history": [
    { "event": "Listagem", "from": "0xabc…", "price": 1.25, "date": "2026-06-01" }
  ]
}
```

- As imagens dos NFTs vêm da pasta **`.imgs/`**. O acervo inicial tem **7 obras** — as 7 imagens de `.imgs/` devem ser exibidas (na vitrine e na exploração), nenhuma de fora.
- **[A confirmar]** Valores reais de nome, preço, atributos e histórico de cada obra.

### 4.2 Collection

```json
{
  "id": "collection-01",
  "name": "Nome da coleção",
  "banner": ".imgs/…png",
  "logo": ".imgs/…png",
  "creatorId": "creator-01",
  "stats": { "items": 7, "owners": 4, "floor": 0.8, "volume": 12.4 },
  "itemIds": ["nft-01", "nft-02"]
}
```

### 4.3 Creator

```json
{
  "id": "creator-01",
  "name": "Nome do criador",
  "handle": "@criador",
  "avatar": ".imgs/…png",
  "bio": "Bio curta.",
  "stats": { "created": 5, "owned": 3, "followers": 120 },
  "createdIds": ["nft-01"],
  "collectedIds": ["nft-03"]
}
```

**[Confirmado]** As três entidades existem (há um componente de card para cada). **[Inferido]** Os campos específicos.

---

## 5. Detalhamento das telas

### 5.1 Home / vitrine
Destaque principal (banner ou carrossel) + seções horizontais/grids de NFTs, coleções e criadores. Cards clicáveis levam ao detalhe correspondente.

### 5.2 Explorar
Grid responsivo de `NFTCard` com: busca por nome, ordenação (preço asc/desc, mais recentes), filtros (categoria, faixa de preço, status) e paginação. Estados de carregamento (skeleton) e vazio.

### 5.3 Coleções / Coleção
Lista de `CollectionCard`; no detalhe, banner + estatísticas (itens, owners, floor, volume — mock) + grid de itens organizado em abas.

### 5.4 Criadores / Criador
Lista de `CreatorCard`; no perfil, avatar, nome, bio, estatísticas e abas "Criados" / "Colecionados".

### 5.5 Detalhe do NFT
Imagem ampliada, título, criador, coleção, preço, descrição, atributos/traits e histórico/atividade em tabela. Ações: **Comprar** / **Dar lance** (abre modal).

---

## 6. Componentes e mapeamento (shadcn → vanilla)

| Componente do design | Implementação estática |
|---|---|
| `NFTCard`, `CollectionCard`, `CreatorCard` | Componentes de card próprios (template + render por dados) |
| `navigation-menu` | Header com navegação por hash + estado ativo |
| `sheet` | Drawer lateral mobile (CSS transform + toggle) |
| `dialog` / `alert-dialog` | Overlay modal com foco preso e fechar por ESC |
| `dropdown-menu` | Menu do usuário (carteira conectada) |
| `tabs` | Painéis com troca por botões |
| `carousel` | Slider do destaque (JS mínimo) |
| `select`, `slider`, `checkbox`, `input` | Controles nativos estilizados |
| `pagination` | Navegação de páginas do grid |
| `table` | Histórico/atividade do NFT |
| `accordion` | Atributos/traits recolhíveis |
| `badge`, `avatar`, `separator`, `tooltip` | Elementos visuais |
| `skeleton` | Placeholders de carregamento |
| `sonner` | Toasts de feedback (sucesso/erro) |
| `progress` | Indicador de etapa na compra simulada |

**[Confirmado]** Todos esses primitivos existem no design.

---

## 7. Comportamentos e fluxos

### 7.1 Navegação
`hashchange` → resolve rota → renderiza view. Link da seção atual destacado. Sem reload.

### 7.2 Conectar carteira (simulada)
Botão "Conectar carteira" → modal → ao confirmar, `store.wallet = { connected: true, address: "0x1a2b…7f" }`; header passa a exibir endereço encurtado/avatar + dropdown com "Desconectar". Toast de sucesso.

### 7.3 Comprar / ofertar (simulado)
Requer carteira conectada (senão, solicita conectar). Modal de confirmação → ao confirmar, toast de sucesso e atualização do status do item (`sold` / lance registrado). Caminho de erro simulado (ex.: saldo insuficiente) exibe toast de erro.

### 7.4 Busca, filtros e ordenação
Operam sobre o array mock em memória; refletem imediatamente no grid; são limpáveis. **[Inferido]** Facetas exatas de filtro a definir.

### 7.5 Estados
Carregamento (skeletons coerentes com o layout), vazio (mensagem + orientação), erro (mensagem + tentar novamente).

---

## 8. Design system / tokens

- **[Confirmado]** O design define tokens via `theme.css` / `globals.css` (padrão shadcn, variáveis HSL) e fontes em `fonts.css`.
- **Implementação:** replicar como CSS custom properties em `:root` — `--background`, `--foreground`, `--card`, `--primary`, `--secondary`, `--accent`, `--muted`, `--border`, `--ring`, `--destructive`, mais raios (`--radius`) e a escala tipográfica.
- **[A confirmar]** Valores exatos de cor, raios e famílias tipográficas (extrair de `theme.css`/`fonts.css` do design). **[Inferido]** Tema escuro, típico de marketplace de NFT.

---

## 9. Requisitos não-funcionais

- **Execução estática:** abre por duplo-clique no Chrome; CSS e JS embutidos; assets em `.imgs/` (ou inline base64); nenhum passo de build/servidor/deploy.
- **Responsividade:** mobile-first; breakpoints aproximados sm 640 / md 768 / lg 1024 / xl 1280; menu vira `sheet` no mobile; grids reflowam (1 → 2 → 3 → 4 colunas).
- **Acessibilidade (WCAG AA):** HTML semântico, navegação por teclado, foco visível, `aria-*` em modais/menus/abas, `alt` em todas as imagens (as 7 obras), contraste adequado.
- **Performance:** imagens otimizadas e com `loading="lazy"`, JS mínimo e sem framework de runtime.
- **Compatibilidade:** Chrome desktop e mobile (alvo principal).

---

## 10. Estrutura de arquivos (entrega)

```
/
├─ index.html            # markup + CSS embutido + JS embutido
├─ .imgs/                # 7 imagens das obras (+ banners/avatars se houver)
│  ├─ obra-01.png … obra-07.png
└─ (opcional) assets/    # fontes locais, se não embutidas
```

Alternativa de **arquivo único**: tudo em `index.html` com imagens em base64 (máxima portabilidade; arquivo maior).

---

## 11. Critérios de validação

- Abre no Chrome via `file://` sem erros de console e navega sem reload.
- As **7 imagens de `.imgs/`** aparecem; nenhuma fica de fora.
- Todas as telas da seção 3 funcionam, incluindo detalhe do NFT, coleção e criador.
- Carteira e compra simuladas funcionam com feedback (toasts) e atualização de estado.
- Layout fiel ao design; responsivo; navegável por teclado; contraste AA.

---

## 12. Premissas e questões em aberto

- **Premissa:** sem backend/blockchain nesta fase (mock). Integração real de carteira (MetaMask/WalletConnect) e contratos ficam para uma fase futura.
- **A confirmar:** valores de tokens (cores/tipografia), dados reais de cada obra, facetas de filtro, textos/labels finais e nomes de rota.
- **A confirmar:** entrega como arquivo único (base64) ou `index.html` + pasta `.imgs/`.
