/* Plugin do Vite: preenche título, descrição, Open Graph e dados
   estruturados do index.html a partir de src/data/perfil.js.
   Assim o SEO vem do mesmo arquivo que o resto do site. */
import { perfil } from '../data/perfil.js'

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export function metadadosHtml() {
  return {
    name: 'metadados-portfolio',
    transformIndexHtml(html) {
      const { seo, contato } = perfil
      // Sem seo.url, usa o endereço de produção que a Vercel informa no build
      const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL
      const base = (seo.url || (vercel ? `https://${vercel}` : '')).replace(/\/$/, '')
      const imagem = base ? base + seo.imagemCompartilhamento : seo.imagemCompartilhamento
      const redes = [
        contato.instagram && `https://www.instagram.com/${contato.instagram}`,
        contato.tiktok && `https://www.tiktok.com/@${contato.tiktok}`,
      ].filter(Boolean)

      const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: perfil.nome,
        alternateName: perfil.nomeArtistico || undefined,
        jobTitle: perfil.funcoes.join(', '),
        description: seo.descricao,
        address: { '@type': 'PostalAddress', addressLocality: 'São Paulo', addressRegion: 'SP', addressCountry: 'BR' },
        email: contato.email ? `mailto:${contato.email}` : undefined,
        url: base || undefined,
        sameAs: redes.length ? redes : undefined,
      }

      const tags = [
        `<title>${esc(seo.titulo)}</title>`,
        `<meta name="description" content="${esc(seo.descricao)}">`,
        `<meta property="og:type" content="profile">`,
        `<meta property="og:locale" content="pt_BR">`,
        `<meta property="og:site_name" content="${esc(perfil.nome)}">`,
        `<meta property="og:title" content="${esc(seo.titulo)}">`,
        `<meta property="og:description" content="${esc(seo.descricao)}">`,
        `<meta property="og:image" content="${esc(imagem)}">`,
        `<meta property="og:image:width" content="1200">`,
        `<meta property="og:image:height" content="630">`,
        `<meta property="og:image:alt" content="${esc(perfil.nome)} — ${esc(perfil.funcoes.join(' | '))}">`,
        base && `<meta property="og:url" content="${esc(base)}/">`,
        base && `<link rel="canonical" href="${esc(base)}/">`,
        `<meta name="twitter:card" content="summary_large_image">`,
        `<meta name="twitter:title" content="${esc(seo.titulo)}">`,
        `<meta name="twitter:description" content="${esc(seo.descricao)}">`,
        `<meta name="twitter:image" content="${esc(imagem)}">`,
        `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`,
      ].filter(Boolean)

      return html.replace('<!--metadados-->', tags.join('\n    '))
    },
  }
}
