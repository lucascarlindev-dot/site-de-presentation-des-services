// node build.mjs → dist/ (le site à mettre en ligne) et apercu/index.html (tout le site en un seul fichier)
import fs from 'node:fs';
import pages from './src/pages.mjs';
import { config as c } from './src/config.mjs';
const lire = f => fs.readFileSync(new URL(f, import.meta.url), 'utf8');
const css = lire('src/style.css'), js = lire('src/site.js');
const polices = [['Literata', 'literata', '200 900'], ['Inter', 'inter', '100 900']];
const font = src => polices.map(([n, f, w]) => `@font-face{font-family:${n};src:url(${src(f)}) format("woff2");font-weight:${w};font-display:swap}`).join('\n');
const logoSrc = lire('src/logo.svg'), boite = logoSrc.match(/viewBox="([^"]+)"/)[1], [, , lw, lh] = boite.split(' ');
const symbole = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="logo" viewBox="${boite}">${logoSrc.replace(/<\/?svg[^>]*>/g, '')}</symbol></svg>`;
const logo = L => `<a class="logo" href="${L('accueil')}" aria-label="L’Adjoint, accueil" style="--ratio:${lw}/${lh}"><svg viewBox="${boite}" aria-hidden="true"><use href="#logo"/></svg></a>`;
// Espaces insécables à la française, dans le texte seulement
const typo = h => h.split(/(<[^>]+>)/).map(t => t[0] === '<' ? t : t.replace(/ ([:;?!»%€])/g, '\u00a0$1').replace(/-vous\b/g, '\u2011vous').replace(/« /g, '«\u00a0').replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0').replace(/(\d) (?=(h|min|jours|semaines|places)\b)/g, '$1\u00a0')).join('');
const nav = [['depannage', 'Dépannage'], ['proprete', 'Propreté'], ['paysagisme', 'Paysagisme'], ['tarifs', 'Prix'], ['a-propos', 'À propos']];

const habille = (L, corps, ici) => {
  const liens = nav.map(([s, t]) => `<a href="${L(s)}"${s === ici ? ' aria-current="page"' : ''}>${t}</a>`).join('');
  const tel = c.telephone.replace(/\s/g, '');
  return symbole + typo(`<header class="entete"><div>${logo(L)}<nav aria-label="Principal">${liens}</nav><a class="btn" href="${L('contact')}">Diagnostic gratuit</a><details class="menu"><summary>Menu</summary><div>${liens}<a href="${L('contact')}">Diagnostic gratuit</a></div></details></div></header>
${corps}
<footer class="pied"><div><div class="haut"><div>${logo(L)}<p>L’admin en moins, le temps en plus.</p></div><a class="btn" href="tel:${tel}">Appeler ${c.fondateur.split(' ')[0]} : ${c.telephone.replace(/ /g, "\u00a0")}</a></div>
<div class="liens">${liens}<a href="${L('contact')}">Diagnostic gratuit</a><a href="${L('recommander')}">Recommander L’Adjoint</a><a href="mailto:${c.email}">${c.email}</a><a href="${L('mentions-legales')}">Mentions légales</a></div></div></footer>`);
};

fs.rmSync('dist', { recursive: true, force: true }); fs.rmSync('apercu', { recursive: true, force: true });
fs.mkdirSync('dist'); fs.mkdirSync('apercu');
const url = s => s === 'accueil' ? 'index.html' : `${s}.html`;
for (const p of pages(url)) fs.writeFileSync('dist/' + url(p.slug), `<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${p.titre}</title><meta name="description" content="${p.desc}"><link rel="canonical" href="${c.domaine}/${p.slug === 'accueil' ? '' : url(p.slug)}">
<meta property="og:title" content="${p.titre}"><meta property="og:description" content="${p.desc}"><meta property="og:locale" content="fr_FR">
<link rel="icon" href="icone.svg"><link rel="preload" href="literata.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="inter.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="style.css"></head>
<body>${habille(url, `<main>${p.html}</main>`, p.slug)}<script src="site.js"></script></body></html>`);
fs.writeFileSync('dist/style.css', font(f => f + '.woff2') + '\n' + css);
fs.writeFileSync('dist/site.js', js); fs.copyFileSync('src/photo.webp', 'dist/photo.webp');
for (const f of ['literata.woff2', 'literata-LICENSE.txt', 'inter.woff2', 'inter-LICENSE.txt', 'icone.svg', 'logo.svg']) fs.copyFileSync('src/' + f, 'dist/' + f);
fs.writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${c.domaine}/sitemap.xml\n`);
fs.writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages(url).map(p => `<url><loc>${c.domaine}/${p.slug === 'accueil' ? '' : url(p.slug)}</loc></url>`).join('')}</urlset>`);

const h = s => '#' + s, img = 'data:image/webp;base64,' + fs.readFileSync('src/photo.webp', 'base64');
const ps = pages(h).map(p => ({ ...p, html: p.html.replace('src="photo.webp"', `src="${img}"`) }));
const router = `{const v=[...document.querySelectorAll('main[id]')],go=()=>{const s=location.hash.slice(1),i=v.some(x=>x.dataset.p===s)?s:'accueil';v.forEach(x=>x.hidden=x.dataset.p!==i);document.querySelectorAll('.entete nav a,.menu div a').forEach(a=>a.hash==='#'+i?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));scrollTo(0,0)};addEventListener('hashchange',go);go()}`;
const garde = fs.existsSync('src/apercu-etat.html') ? lire('src/apercu-etat.html') : '';
fs.writeFileSync('apercu/index.html', `<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Site L’Adjoint</title>
<meta name="claude:search" content="Aperçu d’un site vitrine français pour L’Adjoint, assistant administratif des PME de terrain. On y navigue entre l’accueil, trois pages métier, les prix, l’à-propos et la demande de rappel. Style sobre et chaleureux, blanc cassé, sable, anthracite, cuivre et sauge, titres à empattements. Maquette de site web, landing page.">
<style>${font(f => 'data:font/woff2;base64,' + fs.readFileSync(`src/${f}.woff2`, 'base64'))}${css}</style></head>
<body>${habille(h, ps.map((p, i) => `<main id="page-${p.slug}" data-p="${p.slug}"${i ? ' hidden' : ''}>${p.html}</main>`).join(''))}<script>${js}${router}</script>${garde}</body></html>`);
console.log(ps.length + ' pages');
