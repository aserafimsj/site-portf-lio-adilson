import { useCallback, useState } from 'react'
import { perfil } from '../data/perfil.js'
import { categoriasFoto } from '../data/fotos.js'
import { galeria } from '../lib/fotos.js'
import CabecalhoSecao from '../components/CabecalhoSecao.jsx'
import Foto from '../components/Foto.jsx'
import Reservado from '../components/Reservado.jsx'
import Lightbox from '../components/Lightbox.jsx'

export const temFotos = galeria.length > 0
const proporcoesReservadas = ['4 / 5', '3 / 4', '1 / 1', '3 / 2', '4 / 5', '2 / 3']
const nomeCat = Object.fromEntries(categoriasFoto.map((c) => [c.id, c.nome]))

export default function Galeria({ numero }) {
  const rascunho = perfil.modoRascunho
  // Abas: só categorias com foto (no rascunho, todas)
  const abas = categoriasFoto.filter((c) => rascunho || galeria.some((f) => f.pasta === c.id))
  const [aba, setAba] = useState('todas')
  const [aberta, setAberta] = useState(null)

  const fotos = aba === 'todas' ? galeria : galeria.filter((f) => f.pasta === aba)
  const catsSemFoto = abas.filter((c) => (aba === 'todas' || aba === c.id) && !galeria.some((f) => f.pasta === c.id))
  const aoFechar = useCallback(() => setAberta(null), [])

  return (
    <section id="fotos" aria-labelledby="titulo-fotos" className="mx-auto max-w-[1500px] px-5 py-24 md:px-10 md:py-40">
      <CabecalhoSecao numero={numero} rotulo="Galeria" titulo={<>Retratos <em>&amp; expressões.</em></>} id="titulo-fotos">
        Headshots, estúdio, palco e lifestyle. Toque em uma foto para ampliar.
      </CabecalhoSecao>

      {abas.length > 1 && (
        <div role="group" aria-label="Filtrar fotos por categoria" className="-mx-5 mb-10 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:mb-14 md:px-0">
          {[{ id: 'todas', nome: 'Todas' }, ...abas].map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setAba(c.id)}
              aria-pressed={aba === c.id}
              className={'rotulo shrink-0 border px-4 py-3 transition-colors ' + (aba === c.id ? 'border-papel bg-papel text-tinta' : 'border-papel/20 text-nevoa hover:border-papel/60 hover:text-papel')}
            >
              {c.nome}
              {c.id !== 'todas' && <span className="ml-2 opacity-60">{galeria.filter((f) => f.pasta === c.id).length}</span>}
            </button>
          ))}
        </div>
      )}

      {/* Grid editorial em colunas: cada foto mantém a proporção original, sem cortes */}
      <ul className="columns-2 gap-3 md:columns-3 md:gap-6 xl:columns-4" aria-label="Fotografias">
        {fotos.map((f, i) => (
          <li key={f.id} className="mb-3 break-inside-avoid md:mb-6" data-revelar style={{ '--atraso': `${(i % 4) * 70}ms` }}>
            <button
              type="button"
              onClick={() => setAberta(i)}
              className="group relative block w-full cursor-zoom-in overflow-hidden bg-carvao"
              aria-label={`Ampliar foto ${i + 1} de ${fotos.length}${f.legenda ? `: ${f.legenda}` : ''}`}
            >
              <Foto
                foto={f}
                sizes="(min-width: 1280px) 24vw, (min-width: 768px) 32vw, 50vw"
                className="transition duration-[1.2s] ease-[var(--ease-cine)] group-hover:scale-[1.025] group-hover:brightness-110"
              />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-2 items-end justify-between bg-gradient-to-t from-tinta/80 to-transparent p-4 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                <span className="rotulo text-papel">{nomeCat[f.pasta]}</span>
                <span className="rotulo text-luz">Ampliar</span>
              </span>
            </button>
          </li>
        ))}
        {rascunho &&
          catsSemFoto.flatMap((c) =>
            [0, 1, 2].map((n) => (
              <li key={`${c.id}-${n}`} className="mb-3 break-inside-avoid md:mb-6" data-revelar>
                <Reservado titulo={c.nome} detalhe={n === 0 ? `fotos/${c.id}/` : undefined} proporcao={proporcoesReservadas[(c.id.length + n) % proporcoesReservadas.length]} />
              </li>
            )),
          )}
      </ul>

      <Lightbox fotos={fotos} indice={aberta} aoMudar={setAberta} aoFechar={aoFechar} />
    </section>
  )
}
