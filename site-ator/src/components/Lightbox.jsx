import { useEffect, useRef } from 'react'
import { textoAlternativo } from '../lib/fotos.js'
import { categoriasFoto } from '../data/fotos.js'
import { Anterior, Fechar, Proximo } from './Icones.jsx'

const nomeCat = Object.fromEntries(categoriasFoto.map((c) => [c.id, c.nome]))

/* Visualização ampliada. Usa <dialog> nativo: foco preso, Esc fecha e o
   foco volta para a foto clicada. Setas do teclado e deslizar no celular. */
export default function Lightbox({ fotos, indice, aoMudar, aoFechar }) {
  const ref = useRef(null)
  const toque = useRef(null)
  const aberto = indice !== null
  const foto = aberto ? fotos[indice] : null
  const total = fotos.length

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (aberto && !d.open) d.showModal()
    if (!aberto && d.open) d.close()
  }, [aberto])

  useEffect(() => {
    if (!aberto) return
    const tecla = (e) => {
      if (e.key === 'ArrowRight') aoMudar((indice + 1) % total)
      if (e.key === 'ArrowLeft') aoMudar((indice - 1 + total) % total)
    }
    window.addEventListener('keydown', tecla)
    // Pré-carrega as vizinhas
    ;[1, -1].forEach((d) => {
      const v = fotos[(indice + d + total) % total]
      if (v) { const img = new Image(); img.sizes = '100vw'; img.srcset = v.srcset }
    })
    return () => window.removeEventListener('keydown', tecla)
  }, [aberto, indice, total, fotos, aoMudar])

  const anterior = () => aoMudar((indice - 1 + total) % total)
  const proximo = () => aoMudar((indice + 1) % total)

  return (
    <dialog
      ref={ref}
      className="lightbox m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0"
      aria-label="Galeria ampliada"
      onClose={aoFechar}
      onClick={(e) => e.target === e.currentTarget && aoFechar()}
    >
      {foto && (
        <div
          className="flex h-full flex-col"
          onTouchStart={(e) => (toque.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (toque.current === null) return
            const dx = e.changedTouches[0].clientX - toque.current
            if (Math.abs(dx) > 50) (dx < 0 ? proximo : anterior)()
            toque.current = null
          }}
        >
          <div className="flex h-16 shrink-0 items-center justify-between px-5 md:px-8">
            <p className="rotulo text-nevoa" aria-live="polite">
              <span className="text-papel">{String(indice + 1).padStart(2, '0')}</span> / {String(total).padStart(2, '0')}
              <span className="ml-4 hidden sm:inline">{nomeCat[foto.pasta]}</span>
            </p>
            <button type="button" onClick={aoFechar} className="rotulo -mr-2 flex min-h-11 items-center gap-2 px-2 hover:text-luz" autoFocus>
              Fechar <Fechar />
            </button>
          </div>

          <figure className="relative flex min-h-0 flex-1 flex-col items-center justify-center px-4 md:px-24" onClick={(e) => e.target === e.currentTarget && aoFechar()}>
            <img
              key={foto.id}
              src={foto.src}
              srcSet={foto.srcset}
              sizes="100vw"
              width={foto.largura}
              height={foto.altura}
              alt={textoAlternativo(foto)}
              className="entrada-fade max-h-full w-auto max-w-full object-contain"
              style={{ '--atraso': '0ms' }}
            />
          </figure>

          <div className="flex h-20 shrink-0 items-center justify-between gap-4 px-3 md:px-8">
            <button type="button" onClick={anterior} className="grid size-12 place-items-center rounded-full border border-papel/25 hover:border-luz hover:text-luz" aria-label="Foto anterior">
              <Anterior />
            </button>
            <p className="line-clamp-2 flex-1 text-center text-sm text-nevoa">{foto.legenda}</p>
            <button type="button" onClick={proximo} className="grid size-12 place-items-center rounded-full border border-papel/25 hover:border-luz hover:text-luz" aria-label="Próxima foto">
              <Proximo />
            </button>
          </div>
        </div>
      )}
    </dialog>
  )
}
