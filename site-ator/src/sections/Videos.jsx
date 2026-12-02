import { useMemo, useState } from 'react'
import { perfil } from '../data/perfil.js'
import { videos, videosReservados, categoriasVideo } from '../data/videos.js'
import CabecalhoSecao from '../components/CabecalhoSecao.jsx'
import Video from '../components/Video.jsx'
import Reservado from '../components/Reservado.jsx'
import { Play } from '../components/Icones.jsx'

export const temVideos = videos.length > 0

function Legenda({ v, grande }) {
  return (
    <div className={grande ? 'mt-6 grid gap-3 md:grid-cols-12 md:items-baseline' : 'mt-4'}>
      <p className={'rotulo text-luz ' + (grande ? 'md:col-span-3' : '')}>{v.categoria}</p>
      <div className={grande ? 'md:col-span-9' : ''}>
        <h3 className={'font-serif leading-tight ' + (grande ? 'text-3xl md:text-5xl' : 'mt-2 text-2xl')}>{v.titulo}</h3>
        {v.descricao && <p className={'mt-2 text-nevoa ' + (grande ? 'max-w-2xl md:text-lg' : 'text-sm leading-relaxed')}>{v.descricao}</p>}
      </div>
    </div>
  )
}

export default function Videos({ numero }) {
  const reservado = !temVideos && perfil.modoRascunho
  const lista = temVideos ? videos : videosReservados

  // Filtro por categoria só quando houver variedade suficiente
  const categorias = useMemo(() => {
    const presentes = new Set(lista.map((v) => v.categoria))
    return categoriasVideo.filter((c) => presentes.has(c))
  }, [lista])
  const [filtro, setFiltro] = useState('Todos')
  const mostrarFiltro = temVideos && lista.length > 4 && categorias.length > 1

  const filtrados = filtro === 'Todos' ? lista : lista.filter((v) => v.categoria === filtro)
  const [destaque, ...resto] = filtrados

  return (
    <section id="videos" aria-labelledby="titulo-videos" className="border-t border-papel/10 bg-carvao/40 py-24 md:py-40">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <CabecalhoSecao numero={numero} rotulo="Vídeos · Demo reel" titulo={<>Em <em>cena.</em></>} id="titulo-videos">
          Apresentação, monólogos, cenas e trabalhos audiovisuais. Toque para assistir.
        </CabecalhoSecao>

        {mostrarFiltro && (
          <div role="group" aria-label="Filtrar vídeos por categoria" className="-mx-5 mb-10 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:px-0">
            {['Todos', ...categorias].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setFiltro(c)}
                aria-pressed={filtro === c}
                className={'rotulo shrink-0 border px-4 py-3 transition-colors ' + (filtro === c ? 'border-papel bg-papel text-tinta' : 'border-papel/20 text-nevoa hover:border-papel/60 hover:text-papel')}
              >
                {c}
              </button>
            ))}
          </div>
        )}

        {destaque && (
          <article data-revelar>
            {reservado ? (
              <Reservado titulo={destaque.titulo} detalhe="Cadastre em src/data/videos.js" proporcao="16 / 9">
                <span className="mx-auto mb-6 grid size-16 place-items-center rounded-full border border-papel/30 text-papel/60"><Play className="ml-1 size-6" /></span>
              </Reservado>
            ) : (
              <div className={destaque.vertical || /\/shorts\//.test(destaque.link || '') ? 'mx-auto max-w-sm' : ''}>
                <Video video={destaque} grande />
              </div>
            )}
            <Legenda v={destaque} grande />
          </article>
        )}

        {resto.length === 1 && (
          <article className="mt-16 grid gap-6 md:mt-24 md:grid-cols-12 md:items-end md:gap-10" data-revelar>
            <div className="md:col-span-7">
              {reservado ? <Reservado titulo={resto[0].titulo} proporcao="16 / 9" /> : <Video video={resto[0]} />}
            </div>
            <div className="md:col-span-5 [&>div]:mt-0"><Legenda v={resto[0]} /></div>
          </article>
        )}

        {resto.length > 1 && (
          <div className="mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 md:mt-24">
            {resto.map((v, i) => (
              <article key={(v.link || v.arquivo || v.titulo) + i} data-revelar style={{ '--atraso': `${(i % 3) * 100}ms` }}>
                {reservado ? <Reservado titulo={v.titulo} proporcao="16 / 9" /> : <Video video={v} />}
                <Legenda v={v} />
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
