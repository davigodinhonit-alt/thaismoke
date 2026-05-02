# ThaiSmoke — Project Rules

## O que é
Site editorial premium — guia de cannabis na Tailândia. SPA vanilla (sem framework). Design inspirado em editorial de luxo: Playfair Display, DM Sans, DM Mono, paleta escura com ouro e referências à bandeira tailandesa.

## Arquitetura (Multi-File)
```
thaismoke/
├── index.html              ← HTML da SPA (~350 linhas)
├── css/
│   └── styles.css          ← Design system + animações (~1600 linhas)
├── js/
│   ├── data.js             ← Arrays de dados (~350 linhas)
│   └── app.js              ← Lógica SPA + animações + login modal (~700 linhas)
├── api/
│   ├── subscribe.js        ← Serverless fn: registo via login modal → Resend + Supabase
│   └── newsletter.js       ← Serverless fn: subscrição newsletter → Supabase + Resend
├── img/
│   └── strains/            ← 12 imagens macro de buds (PNGs, fundo preto)
├── vercel.json             ← Config Vercel (outputDir ".", rewrites para SPA)
├── ThaiSmoke-PRO.html      ← Backup legado (não usar)
├── ThaiSmoke-PRO.bak.html  ← Backup legado (não usar)
└── CLAUDE.md
```

## Autonomia
Autonomia total. Pode editar, reescrever, adicionar secções, alterar dados, melhorar design — sem pedir confirmação.

## Stack técnica
- Vanilla HTML/CSS/JS — sem bundler, sem framework
- **CDN libraries** (carregadas em `<head>`):
  - GSAP 3.12 + ScrollTrigger — animações hero e counters
  - Lenis 1.1 — smooth scroll
  - Google Fonts (Playfair Display, DM Sans, DM Mono)
- SPA via `.pane` / `.pane.on` — router JS `go(id, cityFilter)`
- Canvas API para smoke loader (sistema de partículas com pseudo-noise)
- SVG inline para mapa da Tailândia
- IntersectionObserver para scroll reveal + staggered animations
- **localStorage** — chave `ts_member` guarda `{name, email}` após registo
- **frankfurter.app** — API gratuita de câmbio (sem chave), base THB, converte para USD/EUR/GBP/AUD/CNY
- Imagens de strains: Locais (`img/strains/*.png`)
- Imagens de cidades: Unsplash

## Deploy
- **Vercel**: `thaismoke.vercel.app`
- `vercel.json`: `outputDirectory: "."`, sem build command, rewrite `/*` → `/index.html`
- Funções serverless: pasta `api/` (ES modules com `export default`)
- Deploy: `vercel --prod`

## Variáveis de ambiente (Vercel dashboard → Settings → Environment Variables)
| Chave | Descrição |
|-------|-----------|
| `RESEND_API_KEY` | API key do resend.com para envio de email |
| `SUPABASE_URL` | URL do projeto Supabase (Settings → API → Project URL) |
| `SUPABASE_SERVICE_KEY` | service_role key do Supabase (secret) |

## Supabase — Tabela `subscribers`
```sql
CREATE TABLE subscribers (
  id            UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  name          TEXT        NOT NULL,
  email         TEXT        UNIQUE NOT NULL,
  source        TEXT        NOT NULL CHECK (source IN ('login_modal', 'newsletter')),
  age_confirmed BOOLEAN     DEFAULT FALSE,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE subscribers ENABLE ROW LEVEL SECURITY;
```
- Todos os writes passam pelo `service_role` key (server-side nas funções `api/`)
- Email duplicado (HTTP 409 / Postgres 23505) → tratado como sucesso, não erro
- Falha do Supabase nunca bloqueia o envio de email (non-fatal, log only)

## Login Modal
- Trigger: aparece automaticamente se `localStorage.ts_member` não existir
- HTML: `#loginOverlay` com 3 steps (`#lmStep1`, `#lmStep2`, `#lmStep3`)
- Step 1: Age gate — "I'm 18+" confirma, "Exit" sai do site
- Step 2: Formulário com nome + email → POST `/api/subscribe`
- Step 3: Ecrã de sucesso personalizado com o primeiro nome
- Após sucesso: guarda `{name, email}` em `localStorage.ts_member`, esconde modal
- Toda a lógica em `initLoginModal()` IIFE no final de `app.js`

## Newsletter
- Formulário no fundo da home (`.nl-form`) com nome + email
- `nlSubmit()` em `app.js`: POST assíncrono a `/api/newsletter` com loading state e error handling
- `api/newsletter.js`: insere em Supabase com `source:'newsletter'`, envia email de confirmação via Resend

## Paleta de cores
```
--ink:        #0A0A08   (fundo principal)
--paper:      #F2EDE4   (texto claro)
--gold:       #B8963E   (accent principal)
--gold2:      #D4AF5A   (accent hover)
--sage:       #4A6741   (verde suave)
--fog:        #C8BFB0   (texto secundário)
--dim:        #6B6560   (texto terciário)
--line:       rgba(184,150,62,0.18)  (bordas)
--thai-red:   #A51931   (bandeira tailandesa)
--thai-blue:  #2D2A4A   (bandeira tailandesa)
--thai-white: #F4F5F8   (bandeira tailandesa)
```

## Fontes
- Playfair Display — títulos, números grandes (serif editorial)
- DM Sans — corpo de texto (sans-serif clean)
- DM Mono — labels, badges, meta (monospace)

## Secções (panes)
`home`, `cities`, `shops`, `strains`, `tips`, `blog`, `map-page`

## Dados (em js/data.js)
- `CITIES[]` — 8 cidades com região, shops, áreas, imagens Unsplash
- `SHOPS[]` — 20 lojas com rank, tags, tipo, rating, reviews
- `STRAINS[]` — 12 variedades com THC/CBD, efeitos, aroma, flavor, terpenos, imagens locais
- `BLOG[]` — 5 artigos
- `MAP_PINS[]` — 10 pins com coordenadas SVG

## Regras de design
- Nunca usar cores claras no fundo (sempre dark)
- Bordas sempre via `var(--line)` — nunca hardcoded
- Tipografia editorial: tamanhos grandes, letter-spacing, font-weight 900
- Cards arredondados: `border-radius: 16px` para strain cards, `14px` para mosaic
- Hover com elevação: `translateY(-6px)` + `box-shadow` sutil
- Animações: cubic-bezier(.16,1,.3,1) para snap suave
- Drawer slide-over com glassmorphism para detalhes de strains/shops

## Animações implementadas
- **Smoke loader**: Canvas 2D com 90 puffs em 6 colunas, pseudo-noise turbulence, paleta quente/fria
- **Thai flag loader**: 5 listras da bandeira animam de width 0 para 200px
- **GSAP hero**: texto do hero entra com stagger após loader (setTimeout 3500ms)
- **GSAP counters**: números contam de 0 com easing após loader
- **Lenis smooth scroll**: inicializado em IIFE, integrado com go() para scroll to top
- **Ambient particles**: 18 dots dourados flutuando
- **Staggered reveal**: Cards e rows entram com delay escalonado via IntersectionObserver
- **Parallax**: Texto de fundo do hero acompanha scroll
- **Magnetic buttons**: CTAs brilham acompanhando cursor
- **3D tilt**: Imagens de strains inclinam no hover
- **Glow spin**: Halo rotativo dourado em strain cards
- **Mosaic shimmer**: Brilho diagonal animado
- **Pane transitions**: Fade+slide entre secções SPA
- **Section dividers**: Gradientes dourados animados

## Como rodar localmente
```bash
cd Desktop/thaismoke
npx http-server -p 8080
```
> Nota: as funções `api/` só funcionam no Vercel. Para testar localmente: `vercel dev`
