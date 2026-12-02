import { perfil } from '../data/perfil.js'

/* Monta os links de contato a partir do perfil. Campo vazio = sem link. */
export function linksContato() {
  const c = perfil.contato
  const numero = (c.whatsapp || '').replace(/\D/g, '')
  const usuario = (s) => (s || '').trim().replace(/^@/, '').replace(/^https?:\/\/[^/]+\/@?/, '').replace(/\/$/, '')
  const insta = usuario(c.instagram)
  const tiktok = usuario(c.tiktok)
  return {
    whatsapp: numero ? `https://wa.me/${numero}?text=${encodeURIComponent(c.mensagemWhatsapp || '')}` : '',
    email: c.email ? `mailto:${c.email}?subject=${encodeURIComponent('Contato pelo portfólio')}` : '',
    emailTexto: c.email || '',
    instagram: insta ? `https://www.instagram.com/${insta}/` : '',
    instagramTexto: insta ? `@${insta}` : '',
    tiktok: tiktok ? `https://www.tiktok.com/@${tiktok}` : '',
    tiktokTexto: tiktok ? `@${tiktok}` : '',
  }
}

/* Lê um link de YouTube ou Vimeo e devolve { tipo, id, vertical }. */
export function lerVideo(link = '') {
  const url = link.trim()
  if (!url) return null
  let m = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/)
  if (m) return { tipo: 'youtube', id: m[1], vertical: /\/shorts\//.test(url) }
  if (/^[\w-]{11}$/.test(url)) return { tipo: 'youtube', id: url, vertical: false }
  m = url.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/(\w+))?/)
  if (m) return { tipo: 'vimeo', id: m[1], hash: m[2] || '', vertical: false }
  return null
}
