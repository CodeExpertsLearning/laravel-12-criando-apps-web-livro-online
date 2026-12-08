#!/usr/bin/env node
/**
 * Gera as páginas do livro (uma por capítulo) a partir de source/livro.html.
 *
 * Uso:  node scripts/build-pages.mjs
 *
 * Edite o conteúdo SEMPRE em source/livro.html e rode o script novamente.
 * Os arquivos index.html, <capitulo>.html, sitemap.xml, robots.txt e
 * js/legacy-anchors.json são sobrescritos a cada execução.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SOURCE = path.join(ROOT, 'source', 'livro.html');
const SITE = 'https://laravel.codeexperts.com.br';
const BOOK_NAME = 'Laravel 12: Criando Aplicações Web';
const AUTHOR = 'Nanderson Castro';
const PUBLISHER = 'Code Experts';
const OG_IMAGE = `${SITE}/resources/social.png`;
const CSS_VERSION = '4.0';
const JS_VERSION = '3.0';
const TODAY = new Date().toISOString().slice(0, 10);

/* ── Páginas ──────────────────────────────────────────────────────────── */

// Capítulos que ficam na página inicial (conteúdo introdutório / encerramento).
const HOME_IDS = [
  'leanpub-auto-quem-somos',
  'leanpub-auto-para-quem--este-livro',
  'leanpub-auto-repositrio-com-os-cdigos',
  'leanpub-auto-caso-queira-contribuir',
];
const HOME_TAIL_IDS = ['leanpub-auto-continue-em-contato-conosco'];

const CHAPTERS = [
  {
    id: 'leanpub-auto-laravel',
    slug: 'laravel-12-introducao-e-instalacao',
    seo: 'Laravel 12: Introdução, Instalação e Primeiro Projeto',
    desc: 'Conheça o Laravel 12: instalação, criação do primeiro projeto, estrutura de pastas, Artisan CLI e como executar sua aplicação web em PHP.',
  },
  {
    id: 'leanpub-auto-hello-world-com-laravel',
    slug: 'hello-world-com-laravel',
    seo: 'Hello World com Laravel 12 e o Padrão MVC',
    desc: 'Entenda o padrão MVC e crie seu primeiro Hello World com Laravel 12, conhecendo o fluxo de trabalho entre rotas, controllers e views.',
  },
  {
    id: 'leanpub-auto-rotas--controllers',
    slug: 'rotas-e-controllers',
    seo: 'Rotas e Controllers no Laravel 12',
    desc: 'Domine rotas e controllers no Laravel 12: definição de rotas, métodos HTTP, parâmetros dinâmicos e organização da lógica em controllers.',
  },
  {
    id: 'leanpub-auto-formulrios-request--response',
    slug: 'formularios-request-e-response',
    seo: 'Formulários, Request e Response no Laravel 12',
    desc: 'Manipule formulários no Laravel 12: receba e trate dados da requisição com Request, proteção CSRF e respostas HTTP com Response.',
  },
  {
    id: 'leanpub-auto-database-migrations-seeds--factories',
    slug: 'migrations-seeds-e-factories',
    seo: 'Migrations, Seeds e Factories no Laravel 12',
    desc: 'Banco de dados no Laravel 12 na prática: crie migrations, popule tabelas com seeds e gere dados de teste com model factories.',
  },
  {
    id: 'leanpub-auto-eloquent-trabalhando-com-models',
    slug: 'eloquent-models',
    seo: 'Eloquent ORM: Trabalhando com Models no Laravel 12',
    desc: 'Trabalhe com models e o ORM Eloquent no Laravel 12: buscas, inserções, atualizações, remoções e proteção contra mass assignment.',
  },
  {
    id: 'leanpub-auto-blade-template-engine-do-laravel',
    slug: 'blade-template-engine',
    seo: 'Blade: o Template Engine do Laravel 12',
    desc: 'Aprenda Blade, o template engine do Laravel 12: layouts, herança de templates, laços de repetição, condicionais e paginação nas views.',
  },
  {
    id: 'leanpub-auto-relacionamentos-com-eloquent',
    slug: 'relacionamentos-eloquent',
    seo: 'Relacionamentos com Eloquent no Laravel 12',
    desc: 'Relacionamentos com Eloquent no Laravel 12: um para muitos, muitos para muitos, CRUD de categorias e associação de produtos e categorias.',
  },
  {
    id: 'leanpub-auto-autenticao',
    slug: 'autenticacao',
    seo: 'Autenticação de Usuários no Laravel 12',
    desc: 'Crie a autenticação do painel administrativo com Laravel 12: login, sessions, proteção de rotas com middleware e logout de usuários.',
  },
  {
    id: 'leanpub-auto-validao',
    slug: 'validacao',
    seo: 'Validação de Dados com Form Request no Laravel 12',
    desc: 'Valide dados no Laravel 12 com Form Requests: regras de validação, exibição de erros nas views Blade e mensagens personalizadas.',
  },
  {
    id: 'leanpub-auto-upload-de-arquivos',
    slug: 'upload-de-arquivos',
    seo: 'Upload de Arquivos no Laravel 12',
    desc: 'Faça upload de arquivos no Laravel 12: envio de fotos de produtos, armazenamento com Storage e exibição das imagens na aplicação.',
  },
  {
    id: 'leanpub-auto-criando-front-da-experts-store',
    slug: 'front-end-loja-blade-components',
    seo: 'Front-end da Loja: Blade Components, Vite e Carrinho',
    desc: 'Construa o front-end da loja com Laravel 12: Blade components, slots, Vite, mutators e accessors, página de produto e carrinho de compras.',
  },
  {
    id: 'leanpub-auto-container-de-servios-laravel',
    slug: 'service-container-e-checkout',
    seo: 'Service Container, Injeção de Dependências e Checkout',
    desc: 'Entenda injeção de dependências, o Service Container e os Service Providers do Laravel 12 criando o checkout e os pedidos da loja.',
  },
  {
    id: 'leanpub-auto-acl--eventos',
    slug: 'acl-e-eventos',
    seo: 'ACL com Gates e Policies e Eventos no Laravel 12',
    desc: 'Controle de acesso (ACL) com Gates e Policies, eventos e Eloquent Casts no Laravel 12, aplicados ao estoque e ao cancelamento de pedidos.',
  },
];

const HOME = {
  slug: '',
  seo: 'Livro Laravel 12: Criando Aplicações Web (Online e Gratuito)',
  desc: 'Leia online o livro Laravel 12: Criando Aplicações Web. Aprenda rotas, Eloquent, Blade, autenticação, validação, upload e ACL construindo uma loja real.',
};

/* ── Utilidades ───────────────────────────────────────────────────────── */

const decode = (s) =>
  s
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
const attr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const pageFile = (slug) => (slug ? `${slug}.html` : 'index.html');
const pageHref = (slug) => (slug ? `${slug}.html` : './');
const pageUrl = (slug) => (slug ? `${SITE}/${slug}.html` : `${SITE}/`);
const jsonLd = (obj) =>
  `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

function between(src, start, end, from = 0) {
  const a = src.indexOf(start, from);
  if (a < 0) throw new Error(`Marcador não encontrado: ${start}`);
  const b = src.indexOf(end, a);
  if (b < 0) throw new Error(`Marcador não encontrado: ${end}`);
  return src.slice(a, b + end.length);
}

/* ── Leitura da fonte ─────────────────────────────────────────────────── */

const src = fs.readFileSync(SOURCE, 'utf8');

const header = between(src, '<header', '</header>')
  .replace('<a href="#top" class="font-semibold', '<a href="./" class="font-semibold')
  .replace('Adquirir Minha Cópia (R$ 9,90)\t', 'Adquirir Minha Cópia (R$ 9,90)');
const backToTop = between(src, '<button id="back-to-top"', '</button>');
const tocHeaderBlock = between(src, '<div class="flex items-center justify-between mb-4 lg:mb-5">', '</button>\n  </div>');
const asideOpen = src.match(/<aside id="leanpub-toc"[^>]*>/)[0];

// TOC: itens de primeiro nível ("  <li>" ... "  </li>")
const tocList = between(src, "<ul class='toc no-parts'>", '\n</ul>');
const tocItems = {};
for (const block of tocList.split('\n  <li>').slice(1)) {
  const body = block.slice(0, block.lastIndexOf('\n  </li>'));
  const m = body.match(/<a href='#([^']+)'>(.*?)<\/a>/);
  const sub = body.indexOf('<ul>') >= 0 ? body.slice(body.indexOf('<ul>'), body.lastIndexOf('</ul>') + 5) : '';
  tocItems[m[1]] = { title: m[2], sub };
}

// Conteúdo dividido por capítulo (h1.chapter)
const mainOpenTag = src.match(/<main id="leanpub-main"[^>]*>/)[0];
const mainInner = src.slice(src.indexOf(mainOpenTag) + mainOpenTag.length, src.indexOf('</main>'));
const sections = {};
for (const part of mainInner.split(/(?=<h1 id=")/)) {
  const m = part.match(/^<h1 id="([^"]+)" class="chapter">(.*?)<\/h1>/);
  if (m) sections[m[1]] = { title: m[2], html: part.trim() };
}

for (const id of [...HOME_IDS, ...HOME_TAIL_IDS, ...CHAPTERS.map((c) => c.id)]) {
  if (!sections[id]) throw new Error(`Capítulo não encontrado na fonte: ${id}`);
}
const covered = new Set([...HOME_IDS, ...HOME_TAIL_IDS, ...CHAPTERS.map((c) => c.id)]);
for (const id of Object.keys(sections)) {
  if (!covered.has(id)) throw new Error(`Capítulo sem página configurada: ${id}`);
}

CHAPTERS.forEach((c, i) => {
  c.n = i + 1;
  c.title = sections[c.id].title;
});

/* ── Mapa de âncoras (para links internos e URLs antigas com #hash) ───── */

const anchorPage = {}; // id -> slug
for (const id of [...HOME_IDS, ...HOME_TAIL_IDS]) {
  for (const m of sections[id].html.matchAll(/\sid="([^"]+)"/g)) anchorPage[m[1]] = '';
}
for (const c of CHAPTERS) {
  for (const m of sections[c.id].html.matchAll(/\sid="([^"]+)"/g)) anchorPage[m[1]] = c.slug;
}

/* ── Transformações de conteúdo ───────────────────────────────────────── */

function enhanceContent(html, currentSlug, contextTitle) {
  let lastHeading = contextTitle;
  // Percorre títulos e imagens na ordem para gerar alt descritivo
  html = html.replace(/<h[1-5][^>]*>(.*?)<\/h[1-5]>|<img alt="" src="([^"]+)">/g, (m, heading, imgSrc) => {
    if (heading !== undefined) {
      lastHeading = decode(heading);
      return m;
    }
    const name = decode(imgSrc.split('----').pop().replace(/\.[a-z]+$/i, '').replace(/[-_]+/g, ' '));
    const alt = `${lastHeading} (captura de tela: ${name})`;
    return `<img alt="${attr(alt)}" src="${imgSrc}" loading="lazy" decoding="async">`;
  });
  // Links internos apontando para âncoras de outras páginas
  html = html.replace(/href="#([^"]+)"/g, (m, id) => {
    if (!(id in anchorPage) || anchorPage[id] === currentSlug) return m;
    return `href="${pageHref(anchorPage[id])}#${id}"`;
  });
  // Links externos abrem em nova aba com rel seguro
  html = html.replace(/<a href="(https?:\/\/[^"]+)">/g, (m, url) =>
    url.startsWith(SITE) ? m : `<a href="${url}" target="_blank" rel="noopener">`
  );
  return html;
}

// Rebaixa títulos um nível (usado na home, onde o h1 é o título do livro)
function demoteHeadings(html) {
  const cls = { 1: 'chapter', 2: 'section', 3: 'subsection', 4: 'subsubsection', 5: 'subsubsubsection' };
  return html.replace(/<(\/?)h([1-5])([^>]*)>/g, (m, close, lvl, rest) => {
    const n = Number(lvl) + 1;
    if (close) return `</h${n}>`;
    const cur = cls[lvl];
    const next = n === 2 ? 'section' : cls[n] || cls[5];
    return `<h${n}${rest.replace(`class="${cur}"`, `class="${next}"`)}>`;
  });
}

/* ── Menu lateral ─────────────────────────────────────────────────────── */

function renderToc(currentSlug) {
  const li = (href, title, { current = false, sub = '', num = null } = {}) => {
    const label = num ? `<span class="text-slate-400 dark:text-slate-500 tabular-nums mr-1.5">${num}.</span>${title}` : title;
    const cls = current ? ' class="current" aria-current="page"' : '';
    return `  <li>\n    <a href="${href}"${cls}>${label}</a>${sub ? `\n    ${sub}` : ''}\n  </li>`;
  };
  const isHome = currentSlug === '';
  const homeItems = HOME_IDS.map((id) =>
    li(isHome ? `#${id}` : `./#${id}`, tocItems[id].title, { sub: isHome ? tocItems[id].sub : '' })
  );
  const chapterItems = CHAPTERS.map((c) => {
    const current = c.slug === currentSlug;
    return li(pageHref(c.slug), c.title, { current, num: c.n, sub: current ? tocItems[c.id]?.sub || '' : '' });
  });
  const tailItems = HOME_TAIL_IDS.map((id) => li(isHome ? `#${id}` : `./#${id}`, tocItems[id].title));
  return `${asideOpen}
  ${tocHeaderBlock}
<nav aria-label="Índice do livro">
<p class="toc-group">Início</p>
<ul class="toc">
${li('./', 'Apresentação', { current: isHome })}
${homeItems.join('\n')}
</ul>
<p class="toc-group">Capítulos</p>
<ol class="toc">
${chapterItems.join('\n')}
</ol>
<p class="toc-group">Extras</p>
<ul class="toc">
${tailItems.join('\n')}
</ul>
</nav>
</aside>`;
}

/* ── Layout ───────────────────────────────────────────────────────────── */

function renderPage({ slug, title, desc, ogType, ld, body, prev, next }) {
  const url = pageUrl(slug);
  const prevNextLinks = [
    prev ? `  <link rel="prev" href="${pageUrl(prev.slug)}">` : '',
    next ? `  <link rel="next" href="${pageUrl(next.slug)}">` : '',
  ]
    .filter(Boolean)
    .join('\n');
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${attr(title)}</title>
  <meta name="description" content="${attr(desc)}">
  <meta name="author" content="${AUTHOR}">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <meta name="theme-color" content="#FF2D20">
  <link rel="canonical" href="${url}">
${prevNextLinks}
  <meta property="og:locale" content="pt_BR">
  <meta property="og:type" content="${ogType}">
  <meta property="og:site_name" content="Code Experts, Livro Laravel 12">
  <meta property="og:title" content="${attr(title)}">
  <meta property="og:description" content="${attr(desc)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${OG_IMAGE}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:site" content="@Code_Experts">
  <meta name="twitter:title" content="${attr(title)}">
  <meta name="twitter:description" content="${attr(desc)}">
  <meta name="twitter:image" content="${OG_IMAGE}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
  <link href="css/app.css?v=${CSS_VERSION}" rel="stylesheet">
  <link rel="icon" type="image/x-icon" href="/favicon.ico">
  <script>
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
    }
  </script>
  ${ld.map(jsonLd).join('\n  ')}
</head>

<body class="markua010 bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 antialiased" id="top">

${header}

<div id="toc-overlay" class="fixed inset-0 bg-black/50 z-40 hidden lg:hidden backdrop-blur-sm"></div>

<div class="pt-14 max-w-[1600px] mx-auto flex min-h-screen">

${renderToc(slug)}

${mainOpenTag}
${body}
</main>

</div>

${backToTop}

<script src="js/app.js?v=${JS_VERSION}"></script>
</body>
</html>
`;
}

const bookLd = {
  '@type': 'Book',
  '@id': `${SITE}/#book`,
  name: BOOK_NAME,
  url: `${SITE}/`,
  inLanguage: 'pt-BR',
  image: OG_IMAGE,
  author: { '@type': 'Person', name: AUTHOR },
  publisher: { '@type': 'Organization', name: PUBLISHER, url: 'https://codeexperts.com.br' },
  about: ['Laravel', 'PHP', 'Desenvolvimento Web'],
};

function breadcrumbs(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url })),
  };
}

function pagerNav(prev, next) {
  const link = (p, dir) => {
    if (!p) return '<span></span>';
    const label = dir === 'prev' ? '← Anterior' : 'Próximo →';
    const align = dir === 'prev' ? 'text-left' : 'text-right sm:col-start-2';
    return `<a href="${pageHref(p.slug)}" rel="${dir}" class="${align} block p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-red-400 dark:hover:border-red-500 !no-underline transition-colors">
    <span class="block text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">${label}</span>
    <span class="block mt-1 font-semibold text-slate-800 dark:text-slate-100">${p.label}</span>
  </a>`;
  };
  return `<nav aria-label="Navegação entre capítulos" class="not-prose mt-16 pt-8 border-t border-slate-200 dark:border-slate-800 grid gap-4 sm:grid-cols-2">
  ${link(prev, 'prev')}
  ${link(next, 'next')}
</nav>`;
}

/* ── Geração ──────────────────────────────────────────────────────────── */

const written = [];
const write = (file, content) => {
  fs.writeFileSync(path.join(ROOT, file), content);
  written.push(file);
};

const homeRef = { slug: '', label: 'Apresentação' };
const chapterRef = (c) => ({ slug: c.slug, label: `${c.n}. ${c.title}` });

// Home
{
  const cards = CHAPTERS.map(
    (c) => `  <li>
    <a href="${pageHref(c.slug)}" class="group block h-full p-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-red-400 dark:hover:border-red-500 hover:shadow-md !no-underline transition-all">
      <span class="block text-xs font-semibold uppercase tracking-wider text-red-600 dark:text-red-400">Capítulo ${c.n}</span>
      <h3 class="!mt-1 !mb-2 text-base font-semibold text-slate-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-400">${c.title}</h3>
      <p class="!m-0 text-sm !leading-6 text-slate-600 dark:text-slate-400">${attr(c.desc)}</p>
    </a>
  </li>`
  ).join('\n');

  const intro = HOME_IDS.map((id) => demoteHeadings(enhanceContent(sections[id].html, '', decode(sections[id].title)))).join('\n\n');
  const tail = HOME_TAIL_IDS.map((id) => demoteHeadings(enhanceContent(sections[id].html, '', decode(sections[id].title)))).join('\n\n');

  const body = `<header class="mb-12">
  <p class="text-sm font-semibold uppercase tracking-wider text-red-600 dark:text-red-400 !m-0">Livro online · Code Experts</p>
  <h1 class="text-3xl sm:text-4xl font-bold mt-2 mb-4 text-slate-900 dark:text-white">Livro Laravel 12: Criando Aplicações Web</h1>
  <p class="text-lg !leading-8">Aprenda Laravel 12 na prática construindo uma loja virtual completa: rotas, controllers, banco de dados com migrations e Eloquent, Blade, autenticação, validação, upload de arquivos, service container, ACL e eventos. Escrito por ${AUTHOR}, da Code Experts.</p>
  <p><a href="${pageHref(CHAPTERS[0].slug)}" class="inline-flex items-center px-4 py-2 text-sm font-semibold !text-white bg-laravel hover:bg-laravel-dark rounded-lg !no-underline shadow-sm">Começar a ler: ${CHAPTERS[0].title} →</a></p>
</header>

<section aria-labelledby="capitulos" class="mb-16">
  <h2 id="capitulos" class="section">Capítulos do livro</h2>
  <ol class="not-prose list-none !p-0 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
${cards}
  </ol>
</section>

${intro}

${tail}

${pagerNav(null, chapterRef(CHAPTERS[0]))}

<script>
  /* Compatibilidade com links antigos (livro em página única): #ancora -> página do capítulo */
  (function () {
    var id = decodeURIComponent(location.hash.slice(1));
    if (!id || document.getElementById(id)) return;
    fetch('js/legacy-anchors.json').then(function (r) { return r.json(); }).then(function (map) {
      if (map[id]) location.replace(map[id] + '#' + id);
    }).catch(function () {});
  })();
</script>`;

  write(
    'index.html',
    renderPage({
      slug: '',
      title: HOME.seo,
      desc: HOME.desc,
      ogType: 'book',
      next: { slug: CHAPTERS[0].slug },
      body,
      ld: [
        {
          '@context': 'https://schema.org',
          ...bookLd,
          description: HOME.desc,
          hasPart: CHAPTERS.map((c) => ({
            '@type': 'Chapter',
            position: c.n,
            name: decode(c.title),
            url: pageUrl(c.slug),
          })),
        },
      ],
    })
  );
}

// Capítulos
CHAPTERS.forEach((c, i) => {
  const prev = i === 0 ? homeRef : chapterRef(CHAPTERS[i - 1]);
  const next = i === CHAPTERS.length - 1 ? null : chapterRef(CHAPTERS[i + 1]);
  const plainTitle = decode(c.title);

  let content = enhanceContent(sections[c.id].html, c.slug, plainTitle);
  content = content.replace(
    /^<h1 id="([^"]+)" class="chapter">/,
    '<h1 id="$1" class="chapter !mt-2">'
  );

  const body = `<nav aria-label="Trilha de navegação" class="text-sm text-slate-500 dark:text-slate-400">
  <ol class="not-prose list-none !p-0 !m-0 flex flex-wrap gap-1.5">
    <li><a href="./" class="!no-underline hover:!underline">Início</a> <span aria-hidden="true">›</span></li>
    <li aria-current="page">Capítulo ${c.n}</li>
  </ol>
</nav>
<article>
${content}
</article>

${pagerNav(prev, next)}`;

  write(
    pageFile(c.slug),
    renderPage({
      slug: c.slug,
      title: `${c.seo} | Livro Laravel 12`,
      desc: c.desc,
      ogType: 'article',
      prev,
      next,
      body,
      ld: [
        {
          '@context': 'https://schema.org',
          '@type': 'TechArticle',
          headline: c.seo,
          name: plainTitle,
          description: c.desc,
          url: pageUrl(c.slug),
          mainEntityOfPage: pageUrl(c.slug),
          inLanguage: 'pt-BR',
          image: OG_IMAGE,
          position: c.n,
          author: bookLd.author,
          publisher: bookLd.publisher,
          isPartOf: { '@type': 'Book', '@id': bookLd['@id'], name: BOOK_NAME, url: `${SITE}/` },
        },
        breadcrumbs([
          { name: 'Livro Laravel 12', url: `${SITE}/` },
          { name: `Capítulo ${c.n}: ${plainTitle}`, url: pageUrl(c.slug) },
        ]),
      ],
    })
  );
});

// Mapa de âncoras antigas (somente as que não estão na home)
const legacy = Object.fromEntries(
  Object.entries(anchorPage)
    .filter(([, slug]) => slug)
    .map(([id, slug]) => [id, pageHref(slug)])
);
write('js/legacy-anchors.json', JSON.stringify(legacy));

// sitemap.xml
write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[HOME, ...CHAPTERS]
  .map(
    (p) => `  <url>
    <loc>${pageUrl(p.slug)}</loc>
    <lastmod>${TODAY}</lastmod>
    <priority>${p.slug ? '0.8' : '1.0'}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`
);

// robots.txt
write(
  'robots.txt',
  `User-agent: *
Allow: /
Disallow: /source/
Disallow: /scripts/

Sitemap: ${SITE}/sitemap.xml
`
);

console.log(`Gerados ${written.length} arquivos:\n  ${written.join('\n  ')}`);
