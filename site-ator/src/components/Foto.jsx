import { textoAlternativo } from '../lib/fotos.js'

/* Imagem responsiva: o navegador escolhe o tamanho certo (WebP).
   `preencher` = ocupa a área inteira (hero/sobre), usando `foco`.
   Sem `preencher`, a foto aparece inteira, na proporção original. */
export default function Foto({ foto, sizes = '100vw', preencher = false, foco = '50% 30%', prioridade = false, className = '' }) {
  return (
    <img
      src={foto.src}
      srcSet={foto.srcset}
      sizes={sizes}
      width={foto.largura}
      height={foto.altura}
      alt={textoAlternativo(foto)}
      loading={prioridade ? 'eager' : 'lazy'}
      fetchPriority={prioridade ? 'high' : undefined}
      decoding="async"
      style={preencher ? { objectPosition: foco } : undefined}
      className={(preencher ? 'size-full object-cover ' : 'block h-auto w-full ') + className}
    />
  )
}
