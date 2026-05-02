# ThaiSmoke — Developer Briefing

## O que é
**ThaiSmoke** é um guia premium de dispensários de cannabis na Tailândia.
Site público: https://thaismoke.vercel.app

---

## Stack
- **Puro HTML/CSS/JS** — sem framework, sem bundler
- `index.html` — arquivo principal (~160KB, ~3650 linhas) com todo CSS, HTML e JS inline
- `js/modules/` — módulos ES6 carregados via `<script type="module" src="js/app.js">`
- Deploy: **Vercel** (`vercel --prod --yes`)
- Scroll suave: **Lenis 1.1** (CDN)
- Animações: **GSAP 3.12 + ScrollTrigger** (CDN)

---

## Arquitetura do site

### 7 panes (seções)
O site usa um sistema de panes — cada seção é `display:none` por padrão e ativa com `.pane.on`:

| Pane ID | Seção |
|---------|-------|
| `home` | Landing / Hero |
| `cities` | Lista de cidades |
| `shops` | Dispensários |
| `strains` | Catálogo de strains |
| `blog` | Artigos |
| `map-page` | Mapa interativo |
| `about` | Sobre |

**Navegação:** `go('pane-id')` — definido no inline JS e em `js/modules/router.js`

### Dados
Todos os dados são arrays estáticos no `index.html`:
- `CITIES[]` — 6 cidades tailandesas
- `SHOPS[]` — ~20 dispensários
- `STRAINS[]` — 12 strains com nome, tipo, THC, CBD, efeitos, aromas, terpenos
- `MAP_PINS[]` — pins do mapa
- `BLOG_POSTS[]` — artigos do blog

---

## Design System

### Tokens CSS (em `:root`)
```css
--ink:    #0A0A08   /* fundo principal */
--paper:  #F2EDE4   /* texto claro */
--gold:   #B8963E   /* accent dourado */
--gold2:  #D4AF5A   /* gold hover */
--sage:   #4A6741   /* verde */
--fog:    #C8BFB0   /* texto médio */
--dim:    #8a8480   /* texto secundário */
--line:   rgba(184,150,62,0.18)

/* Elevation */
--shadow-sm: 0 2px 8px rgba(0,0,0,0.35)
--shadow-md: 0 8px 32px rgba(0,0,0,0.45)
--shadow-lg: 0 24px 60px rgba(0,0,0,0.55)

/* Spacing */
--sp-1:4px  --sp-2:8px  --sp-3:16px  --sp-4:24px
--sp-5:32px --sp-6:48px --sp-7:64px  --sp-8:96px
```

### Tipografia
- `Playfair Display` — headings, números grandes
- `DM Sans` — corpo de texto
- `DM Mono` — números/labels técnicos

---

## O que ainda precisa ser feito

### PRIORIDADE ALTA

#### 1. Mapa interativo real
- `#map-page` existe mas não tem mapa funcional
- Integrar **Leaflet.js** ou **Google Maps API** com os `MAP_PINS[]`
- Cada pin deve abrir o detail drawer da shop ao clicar
- Filtros por cidade já existem no HTML: `filterMapCity()` e `filterMapEntries()`

#### 2. Blog com conteúdo real
- `BLOG_POSTS[]` tem 4 posts placeholder
- Criar 6–8 artigos reais sobre cannabis na Tailândia
- Sistema de artigo completo (clicar no card deve abrir o post inteiro)
- `renderBlog()` em `js/modules/ui.js` já existe, precisa de conteúdo

#### 3. Strain Quiz completo
- O quiz de recomendação de strain existe no HTML (`#strain-quiz`)
- A função `_sfqApply` foi referenciada mas não está implementada
- Completar a lógica: perguntas → filtrar STRAINS[] → mostrar resultado
- Já existe: `openStrainQuiz()`, `closeStrainQuiz()`, `quizAnswer()`, `quizBack()`

#### 4. Mais shops e dados reais
- `SHOPS[]` tem ~20 dispensários placeholder
- Substituir por dados reais: nome, endereço, horários, preços, fotos
- Verificar e atualizar coordenadas nos `MAP_PINS[]`

### PRIORIDADE MÉDIA

#### 5. SEO e Meta tags
- Adicionar Open Graph tags para compartilhamento social
- `<meta name="description">` por pane
- Schema.org markup para dispensários (LocalBusiness)
- Sitemap.xml

#### 6. Busca global
- Campo de busca que filtra shops + strains simultaneamente
- Já existe `filterStrains()` — estender para shops e blog

#### 7. Favoritos persistentes
- `toggleFavorite()` existe mas salva em memória (perde ao recarregar)
- Implementar `localStorage` para persistir favoritos entre sessões
- Atenção: STRAINS não tem campo `id` estável — adicionar antes de implementar

#### 8. Currency converter funcional
- `setCurrency()` e `updatePriceTable()` existem
- A tabela de preços (`#price-table`) precisa dos dados reais de preços por shop
- API de câmbio: `https://api.frankfurter.app/latest?base=THB` (já integrada, sem API key)

### PRIORIDADE BAIXA

#### 9. PWA / Instalação mobile
- Adicionar `manifest.json` e service worker
- Cache offline das strains e shops

#### 10. Analytics
- Google Analytics ou Plausible
- Eventos: `go()` para cada pane, clique em strain, clique em shop

---

## Bugs conhecidos (do code audit)

| Severidade | Arquivo | Problema |
|------------|---------|----------|
| MÉDIO | index.html L2752 | `_pendingCity` vs `<select>` value — filtro de cidade pode silenciosamente falhar se maiúsculas diferem |
| MÉDIO | index.html L2724 | Nomes de cidades injetados sem escape no `onclick` — se algum nome tiver apóstrofo quebra |
| MÉDIO | index.html | Dois `go()` simultâneos (inline + módulo ES6) — double fetch da API de câmbio no load |
| BAIXO | index.html | `popstate` handler ausente no inline `go()` — botão voltar do browser não troca pane |
| BAIXO | index.html | `MAP_PINS[i].city` sem null check — pin sem city aparece como "undefined" no filtro |
| BAIXO | index.html | `.toLocaleString()` sem locale — números formatados diferente por país |

---

## Como rodar localmente

```bash
# Clonar
git clone https://github.com/davigodinhonit-alt/thaismoke.git
cd thaismoke

# Abrir com Live Server (VS Code) ou:
npx serve .

# Deploy
vercel --prod --yes
```

Sem dependências npm. Sem build step. Abre o `index.html` direto no browser.

---

## Imagens

- `img/strains/` — 12 imagens dos buds (PNG, incluídas no repo)
- Fotos das cidades — Unsplash URLs no CSS (`.c-bkk .mosaic-bg`, etc.)
- Fotos dos shops — placeholder, substituir por fotos reais

---

## Contato / Owner
Projeto: ThaiSmoke  
Deploy: Vercel (conta `davigodinhonit-alt`)
