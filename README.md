# Mulheres Plenas — Pra. Aline Alves

Site institucional do **Programa Mulheres Plenas / Projeto Despertar**, liderado pela **Pra. Aline Alves**. Uma experiência editorial, feminina e acolhedora que apresenta a história da Aline, o propósito do projeto, o programa e os canais de contato — preservando a identidade cristã e a autoridade de mais de dez anos de ministério.

> **Publicação:** pronto para o GitHub Pages (workflow automático em `.github/workflows/deploy.yml`) e para qualquer hospedagem estática. O domínio padrão local é o provisório `https://mulheresplenas.com.br`; no GitHub Pages o endereço e a base são detectados automaticamente. Veja [Publicação no GitHub Pages](#publicação-no-github-pages).

---

## Stack

- **[Astro 7](https://astro.build/)** com saída 100% estática e TypeScript.
- **CSS puro** com design system próprio em `src/styles/global.css` (sem frameworks de UI).
- **JavaScript mínimo** em `src/scripts/main.js`: animações de entrada, estado do cabeçalho, menu móvel acessível e scrollspy.
- **Fontes self-hosted** (variáveis, subconjunto latino): Cormorant Garamond e Montserrat, em `public/fonts/`.
- **Imagens otimizadas** no build pelo componente `<Image />` do Astro (AVIF/WebP responsivos).
- **Deploy contínuo** no GitHub Pages via GitHub Actions (`.github/workflows/deploy.yml`), com suporte automático a site de projeto (`usuario.github.io/repo/`) e a domínio próprio.

## Requisitos

- **Node.js `>= 22.23.4`** (exigência do Astro 7)
- npm `>= 9.6`

## Como rodar

```bash
npm install        # instala as dependências
npm run dev        # desenvolvimento em http://localhost:4321
npm run build      # gera o site estático em dist/
npm run preview    # serve o build de dist/ localmente
npm run check      # verificação de tipos do Astro/TypeScript
```

O resultado do build fica em `dist/` e pode ser publicado em qualquer hospedagem de arquivos estáticos (GitHub Pages, Netlify, Vercel, Cloudflare Pages, Hostinger, cPanel etc.).

### URL e base (variáveis opcionais)

O código se adapta ao endereço onde o site será publicado por meio de duas variáveis de ambiente lidas no build (`astro.config.mjs`):

| Variável    | Para que serve                          | Padrão (local)                   |
| ----------- | --------------------------------------- | -------------------------------- |
| `SITE_URL`  | Origem pública usada em canonical, OG, JSON-LD e sitemap | `https://mulheresplenas.com.br` |
| `BASE_PATH` | Subpasta pública do site (ex.: `/siteAlineAlves`) | `/`                              |

No GitHub Pages o workflow preenche as duas automaticamente. Para simular localmente um site de projeto:

```powershell
$env:SITE_URL='https://usuario.github.io'; $env:BASE_PATH='/siteAlineAlves'; npm run build
```

Sem variáveis, o build funciona na raiz (`/`) como antes.

## Estrutura do projeto

```
public/
  fonts/                 fontes variáveis + licenças OFL
  favicon.svg            ícone do site
  apple-touch-icon.png   ícone para iOS (180×180)
  og-image.jpg           imagem de compartilhamento (1200×630)
  .nojekyll              impede o processamento Jekyll no GitHub Pages
src/
  assets/images/         retrato da Aline (PNG transparente) e fotos editoriais
  components/            componentes reutilizáveis (.astro), um por seção
    Icon.astro           biblioteca de ícones SVG inline
    Mark.astro           símbolo da marca (arco + sol)
    Logo.astro           logotipo principal
    Seal.astro           selo circular "Fé · Identidade · Propósito"
    Header.astro         cabeçalho fixo + menu móvel acessível
    Hero.astro           seção de abertura
    About.astro          "Sobre a Pra. Aline"
    Purpose.astro        "Nosso Propósito" (versículo + 6 pilares)
    Program.astro        "Programa Mulheres Plenas" + jornada
    Testimonials.astro   depoimentos (ou estado vazio editorial)
    CtaSection.astro     chamada final emocional
    Footer.astro         rodapé institucional
  data/site.ts           ⭐ conteúdo e configurações centrais
  layouts/
    BaseLayout.astro     HTML base, SEO, Open Graph, JSON-LD
    LegalLayout.astro    layout das páginas legais
  pages/
    index.astro          página inicial (compõe as seções)
    politica-de-privacidade.astro
    termos-de-uso.astro
    404.astro            página não encontrada
    sitemap.xml.ts       sitemap gerado no build
    robots.txt.ts        robots.txt gerado no build (segue domínio/base)
  scripts/main.js        interações (menu, reveal, scrollspy)
  styles/global.css      tokens, fontes, botões, utilitários e animações
.github/workflows/
  deploy.yml             build + publicação automática no GitHub Pages
astro.config.mjs         configuração do Astro (site e base via SITE_URL/BASE_PATH)
```

> Todas as URLs internas (links, imagens, fontes, favicon, canonical, sitemap e robots) passam pelos helpers `withBase`, `stripBase` e `absoluteUrl` de `src/data/site.ts`, por isso funcionam tanto na raiz de um domínio quanto em `usuario.github.io/nome-do-repositorio/`.

## Onde editar o conteúdo

Quase tudo está centralizado em **`src/data/site.ts`**. Os textos das seções também podem ser ajustados diretamente nos componentes em `src/components/`.

### WhatsApp

Os botões de contato usam `whatsappUrl()` e abrem o WhatsApp com uma mensagem pronta. Enquanto o número não for informado, o link é `https://wa.me/?text=...` e a visitante escolhe o contato no próprio aplicativo.

Para ativar o número direto, preencha `site.whatsapp.number` com **apenas dígitos**, no formato internacional:

```ts
whatsapp: {
  number: '5562999999999', // 55 (Brasil) + 62 (DDD) + número
  message: 'Olá! Vim pelo site Mulheres Plenas e gostaria de conhecer o programa.',
},
```

A mensagem pode ser personalizada por botão passando um texto para `whatsappUrl('outra mensagem')`.

### E-mail (opcional)

Preencha `site.email`. Quando vazio, o e-mail não é exibido no rodapé nem nas páginas legais.

### Depoimentos reais

A lista `testimonials` em `src/data/site.ts` está **intencionalmente vazia**. O site exibe um estado vazio editorial, cuidadoso e pronto para receber os relatos. Só adicione depoimentos **reais e autorizados pelas participantes**:

```ts
export const testimonials: Testimonial[] = [
  {
    quote: 'Texto do depoimento...',
    name: 'Nome da participante',
    meta: 'Participante do programa',          // opcional
    // image: '/images/depoimentos/nome.jpg',   // opcional, somente com autorização
  },
];
```

> Não crie depoimentos fictícios, genéricos ou atribuídos a pessoas que não os autorizaram. Ao preencher a lista, o componente `Testimonials.astro` passa a renderizar os cartões automaticamente.

### Orientações do programa

O site **não inventa** módulos, carga horária, duração, preço ou metodologia. O texto de `program.details` informa que esses dados são apresentados pela equipe no primeiro contato. Se a Aline decidir divulgar algum detalhe oficial, atualize `program` em `src/data/site.ts`.

### Domínio oficial

- **No GitHub Pages:** o endereço e a base vêm do próprio GitHub (`SITE_URL` e `BASE_PATH` são definidos pelo workflow). Se um domínio próprio for configurado em *Settings → Pages → Custom domain*, o build seguinte já passa a usá-lo automaticamente em canonical, Open Graph, JSON-LD, sitemap e robots.
- **Endereço padrão para builds locais:** `https://mulheresplenas.com.br` está definido como fallback em `astro.config.mjs` (`normalizeSite`) e `src/data/site.ts` (`siteUrl`). Se o domínio oficial for outro, atualize os dois.
- **Builds manuais em outra hospedagem:** defina `SITE_URL` (e `BASE_PATH`, se o site ficar em uma subpasta) antes de `npm run build`.

Se o domínio oficial for diferente de `mulheresplenas.com.br`, vale também revisar os textos das páginas legais que mencionam o endereço do site.

### Páginas legais

- `src/pages/politica-de-privacidade.astro`
- `src/pages/termos-de-uso.astro`
- A data de atualização fica em `site.legal.updatedAt`.

Os textos são um ponto de partida cuidadoso e devem passar por revisão jurídica antes da publicação definitiva.

## Design system

### Paleta

| Token             | Cor        | Uso principal                          |
| ----------------- | ---------- | -------------------------------------- |
| `--cream`         | `#F7F1E9`  | Fundos claros alternados               |
| `--white`         | `#FFFFFF`  | Seção "Sobre", cartões e destaques     |
| `--rose`          | `#D9BDB5`  | Seção de CTA, detalhes e selo          |
| `--champagne`     | `#A68B72`  | Ícones, filetes e detalhes              |
| `--taupe`         | `#75675E`  | Texto de apoio                         |
| `--brown`         | `#493D39`  | Títulos, texto principal e seção Programa |
| `--brown-deep`    | `#3A302C`  | Rodapé                                 |

O ritmo visual da página alterna faixas claras e escuras: Hero (creme + rosé) → Sobre (branco) → Propósito (creme) → Programa (marrom profundo) → Depoimentos (creme) → CTA (rosé) → Rodapé (marrom profundo).

### Tipografia

- Títulos: **Cormorant Garamond** (variável, com itálico para ênfase editorial).
- Textos, botões e etiquetas: **Montserrat** (variável).
- Ambas são carregadas de `public/fonts/` via `@font-face`, com `font-display: swap` e `preload` no `<head>`.

### Componentes reutilizáveis

- `.btn`, `.btn--primary`, `.btn--outline`, `.btn--light`, `.btn--lg` — botões arredondados (pílula).
- `.chapter-head`, `.chapter-eyebrow`, `.chapter-title` — cabeçalhos de seção.
- `[data-reveal]` — animação suave de entrada via IntersectionObserver (com variações `data-reveal="left|right|scale"`).
- `Icon.astro` — ícones SVG inline (sem requisições externas).

## Acessibilidade e performance

- HTML semântico, um único `<h1>`, hierarquia de títulos consistente e marcos (`header`, `main`, `footer`, `nav`).
- Link "Ir para o conteúdo" como primeiro elemento focável; foco visível em todos os controles.
- Menu móvel com `role="dialog"`, `aria-modal`, foco preso no painel, fechamento com `Esc`, fundo `inert` e devolução de foco ao botão.
- Contraste conferido com axe-core (WCAG 2.1/2.2 A/AA) em páginas principais, páginas legais, menu aberto e 404.
- `prefers-reduced-motion` desativa animações, rotação do selo, rolagem suave e reveals.
- Conteúdo 100% visível sem JavaScript.
- Imagens responsivas com `width`/`height`, `loading="lazy"` (exceto o retrato principal) e `decoding="async"`.
- Sem dependências de terceiros em runtime, sem cookies, sem rastreadores.

## SEO

- Title, description, canonical, Open Graph e Twitter Card por página.
- `og-image.jpg` (1200×630) em `public/`.
- JSON-LD na página inicial: `WebSite`, `Organization` e `Person` (Pra. Aline Alves).
- `sitemap.xml` gerado no build (`src/pages/sitemap.xml.ts`).
- `robots.txt` gerado no build (`src/pages/robots.txt.ts`), apontando para o sitemap com domínio e base corretos.
- Rotas legais e `404` estáticas com barras finais (`/politica-de-privacidade/`, `/termos-de-uso/`).

## Imagens e créditos

- **`src/assets/images/aline-alves.png`** — retrato da Pra. Aline Alves (fundo transparente, 899×1080). Imagem fornecida pela cliente; todos os direitos reservados.
- **`src/assets/images/programa-biblia.jpg`**, **`amanhecer.jpg`**, **`depoimentos-biblia.jpg`** — fotografias editoriais de banco de imagens (**Unsplash**) usadas como apoio visual e tratadas via CSS com filtros quentes para harmonizar com a paleta. Recomenda-se substituí-las por fotos autorais do programa e das participantes quando disponíveis. Ao substituir, mantenha os nomes dos arquivos ou atualize os imports nos componentes.
- **`public/og-image.jpg`** — arte de compartilhamento gerada a partir da identidade visual do site com o retrato oficial.
- **`public/favicon.svg`**, **`public/apple-touch-icon.png`** — derivados do símbolo da marca.

### Fontes

| Fonte             | Licença | Arquivo de licença                    |
| ----------------- | ------- | ------------------------------------- |
| Cormorant Garamond | SIL OFL 1.1 | `public/fonts/OFL-CormorantGaramond.txt` |
| Montserrat         | SIL OFL 1.1 | `public/fonts/OFL-Montserrat.txt`        |

### Trocar o retrato

1. Salve o novo retrato com fundo transparente em `src/assets/images/aline-alves.png` (mesma proporção 899×1080 ou próxima).
2. Rode `npm run build` e confira o Hero e a seção Sobre.

## Publicação no GitHub Pages

O repositório já está pronto para publicar automaticamente: o workflow **`.github/workflows/deploy.yml`** roda a cada `push` na branch `main` (ou manualmente em *Actions → Publicar no GitHub Pages → Run workflow*), executa `npm ci`, `npm run check` e `npm run build`, e envia `dist/` ao GitHub Pages.

O workflow usa `actions/configure-pages` para descobrir sozinho a URL e a base do Pages — funciona tanto em `https://<usuario>.github.io/<repositorio>/` quanto em domínio próprio, sem editar o projeto.

### Passo a passo (primeira publicação)

1. **Crie um repositório vazio no GitHub** (sem README, sem `.gitignore`), por exemplo `siteAlineAlves`.
2. **Envie o projeto** (a pasta local já é um repositório Git com a branch `main` e o commit inicial):

   ```powershell
   cd C:\Projetos\siteAlineAlves
   git remote add origin https://github.com/<SEU-USUARIO>/<NOME-DO-REPOSITORIO>.git
   git push -u origin main
   ```

   Se o Git pedir autenticação, use o [Git Credential Manager](https://github.com/git-ecosystem/git-credential-manager) (já incluído no Git para Windows) ou um Personal Access Token como senha.

3. **Ative o Pages com GitHub Actions:** no repositório, abra **Settings → Pages → Build and deployment → Source** e escolha **GitHub Actions**. *Faça isso antes do primeiro push* (ou enquanto a primeira execução aguarda), pois o workflow precisa do Pages já habilitado nesse modo.
4. **Acompanhe a execução** em **Actions → Publicar no GitHub Pages**. Ao terminar, o endereço aparece em **Settings → Pages** e também na URL do job de deploy:
   - Site de projeto: `https://<usuario>.github.io/<repositorio>/`
   - Repositório `<usuario>.github.io`: `https://<usuario>.github.io/`
5. **A cada novo `push` na `main`**, o site é reconstruído e publicado automaticamente.

> O repositório pode ser público ou privado. O GitHub Pages em repositórios privados depende do plano da conta (o Pages público é gratuito em contas gratuitas).

### Domínio próprio (opcional, ex.: `mulheresplenas.com.br`)

1. Em **Settings → Pages → Custom domain**, informe o domínio (ex.: `www.mulheresplenas.com.br`) e salve.
2. No painel de DNS do domínio, crie os registros indicados pelo GitHub:
   - `www` → `CNAME` apontando para `<usuario>.github.io`
   - domínio raiz (`@`) → registros `A` para `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (ou `ALIAS`/`ANAME` para `<usuario>.github.io`)
3. Aguarde a propagação do DNS e marque **Enforce HTTPS**.
4. Rode o workflow novamente (ou faça um novo push). O `configure-pages` passa a informar o domínio próprio como origem e a base `/`, e canonical, Open Graph, JSON-LD, sitemap e robots passam a usar `https://<domínio>/`.

### Outras hospedagens estáticas

O build continua portátil: publique `dist/` em Netlify, Vercel, Cloudflare Pages, Hostinger etc.

- **Build command:** `npm run build` (defina `SITE_URL`/`BASE_PATH` se necessário)
- **Output/publish directory:** `dist`
- **Node:** 22.23.4 ou superior

Observações:

- **404:** `dist/404.html` é reconhecido automaticamente por GitHub Pages, Netlify, Vercel, Cloudflare Pages e pela maioria das hospedagens.
- **Barras finais:** as rotas internas usam barra final (`/politica-de-privacidade/`). Em servidores que não resolvem diretórios automaticamente (ex.: alguns storages S3), configure o índice ou um redirect.
- **HTTPS:** recomendado/obrigatório em produção (links do WhatsApp, fontes, SEO e clipboard).
- Após publicar, valide o `sitemap.xml`, o `robots.txt` e a prévia de compartilhamento (Open Graph) com o endereço real.

## Checklist antes de publicar

- [ ] Preencher `site.whatsapp.number` com o número oficial (somente dígitos, com DDI e DDD).
- [ ] Criar o repositório no GitHub, ativar **Settings → Pages → Source: GitHub Actions** e fazer o primeiro `push` na `main`.
- [ ] (Opcional) Configurar domínio próprio em **Settings → Pages → Custom domain** e no DNS; se o domínio padrão mudar, atualizar o fallback em `astro.config.mjs` e `src/data/site.ts`.
- [ ] Confirmar `site.email` (ou manter oculto).
- [ ] Revisar os textos finais de cada seção com a Pra. Aline.
- [ ] Revisar juridicamente a Política de Privacidade e os Termos de Uso.
- [ ] Substituir, se desejado, as fotos de banco de imagens por fotos autorais.
- [ ] Adicionar depoimentos somente quando houver relatos reais e autorizados.
- [ ] Rodar `npm run build` e testar em celular e desktop (menu, âncoras, WhatsApp, páginas legais e 404).
