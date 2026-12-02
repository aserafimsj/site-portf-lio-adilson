/* Descobre automaticamente as fotos da pasta /fotos e gera versões WebP
   responsivas (vite-imagetools). Não é preciso editar este arquivo. */
import { legendas, categoriasFoto } from '../data/fotos.js'

const arquivos = import.meta.glob('/fotos/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', {
  eager: true,
  import: 'default',
  query: { w: '480;800;1200;1800', format: 'webp', as: 'picture' },
})

const todas = Object.entries(arquivos)
  .map(([caminho, pic]) => {
    const partes = caminho.split('/')
    const arquivo = partes.pop()
    const pasta = partes.pop()
    return {
      id: `${pasta}/${arquivo}`,
      pasta,
      arquivo,
      src: pic.img.src,
      srcset: pic.sources.webp,
      largura: pic.img.w,
      altura: pic.img.h,
      legenda: legendas[arquivo] || '',
    }
  })
  .sort((a, b) => a.arquivo.localeCompare(b.arquivo, 'pt-BR', { numeric: true }))

const nomeCategoria = Object.fromEntries(categoriasFoto.map((c) => [c.id, c.nome]))

export function textoAlternativo(foto) {
  if (foto.legenda) return `Adilson Serafim — ${foto.legenda}`
  const cat = nomeCategoria[foto.pasta]
  return cat ? `Adilson Serafim — foto ${cat.toLowerCase()}` : 'Adilson Serafim'
}

export const fotoHero = todas.find((f) => f.pasta === 'hero') || null
export const fotoSobre = todas.find((f) => f.pasta === 'sobre') || null
const ordemCategoria = Object.fromEntries(categoriasFoto.map((c, i) => [c.id, i]))
// Galeria agrupada na ordem das categorias (headshots primeiro), depois pelo nome do arquivo
export const galeria = todas
  .filter((f) => nomeCategoria[f.pasta])
  .sort((a, b) => ordemCategoria[a.pasta] - ordemCategoria[b.pasta])

// Busca uma foto pelo nome do arquivo (usado nos trabalhos). Prefere a da galeria.
export function fotoPorArquivo(nome) {
  return galeria.find((f) => f.arquivo === nome) || todas.find((f) => f.arquivo === nome) || null
}
