import { useCallback, useState } from 'react'
import { perfil } from '../data/perfil.js'
import { areas } from '../data/trabalhos.js'
import CabecalhoSecao from '../components/CabecalhoSecao.jsx'
import Video from '../components/Video.jsx'
import Foto from '../components/Foto.jsx'
import Lightbox from '../components/Lightbox.jsx'
import { lerVideo } from '../lib/links.js'
import { fotoPorArquivo } from '../lib/fotos.js'

const r = perfil.modoRascunho
// Área sem trabalhos cadastrados some do site (no rascunho, aparece como espaço reservado)
const visiveis = areas.filter((a) => a.itens.length > 0 || r)
export const temTrabalhos = areas.some((a) => a.itens.length > 0)
const romanos = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII']

function FaixaFotos({ fotos, titulo }) {
  const [aberta, setAberta] = useState(null)
  const aoFechar = useCallback(() => setAberta(null), [])
  return (
    <>
      {/* Faixa rolável: altura fixa, largura pela proporção original (sem cortes) */}
      <ul className="-mx-5 mt-8 flex snap-x gap-3 overflow-x-auto px-5 pb-3 md:mx-0 md:gap-4 md:px-0" aria-label={`Fotos de ${titulo}`}>
        {fotos.map((f, i) => (
          <li key={f.id} className="shrink-0 snap-start">
            <button
              type="button"
              onClick={() => setAberta(i)}
              className="group block cursor-zoom-in overflow-hidden bg-carvao"
              aria-label={`Ampliar foto ${i + 1} de ${fotos.length}${f.legenda ? `: ${f.legenda}` : ''}`}
            >
              <Foto
                foto={f}
                sizes="(min-width: 768px) 420px, 70vw"
                className="!h-64 !w-auto transition duration-[1.2s] ease-[var(--ease-cine)] group-hover:scale-[1.03] md:!h-80"
              />
            </button>
          </li>
        ))}
      </ul>
      <p className="rotulo mt-3 text-nevoa">
        {fotos.length} {fotos.length === 1 ? 'foto' : 'fotos'} · toque para ampliar{fotos.length > 2 && <span aria-hidden="true"> · deslize →</span>}
      </p>
      <Lightbox fotos={fotos} indice={aberta} aoMudar={setAberta} aoFechar={aoFechar} />
    </>
  )
}

function Item({ item }) {
  const meta = [item.papel && `como ${item.papel}`, item.local, item.ano].filter(Boolean)
  const temVideo = lerVideo(item.link) || item.arquivo
  const fotos = (item.fotos || []).map(fotoPorArquivo).filter(Boolean)
  return (
    <li className="border-t border-papel/10 py-8 first:border-t-0 first:pt-0" data-revelar>
      <div className={temVideo ? 'grid gap-6 lg:grid-cols-2 lg:gap-10' : ''}>
        <div>
          <h4 className="font-serif text-4xl leading-tight md:text-5xl">{item.titulo}</h4>
          {meta.length > 0 && <p className="rotulo mt-3 text-luz">{meta.join('  ·  ')}</p>}
          {item.descricao && <p className="mt-4 max-w-xl leading-relaxed text-papel/75">{item.descricao}</p>}
        </div>
        {temVideo && <Video video={item} />}
      </div>
      {fotos.length > 0 && <FaixaFotos fotos={fotos} titulo={item.titulo} />}
    </li>
  )
}

export default function Trabalhos({ numero }) {
  return (
    <section id="trabalhos" aria-labelledby="titulo-trabalhos" className="border-t border-papel/10 bg-carvao/40 py-24 md:py-40">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <CabecalhoSecao numero={numero} rotulo="Atuação e performance" titulo={<>Palco, tela <em>&amp; plateia.</em></>} id="titulo-trabalhos" />

        <div className="space-y-20 md:space-y-28">
          {visiveis.map((a, i) => (
            <article key={a.id} id={`area-${a.id}`} className="grid gap-8 md:grid-cols-12" aria-labelledby={`titulo-area-${a.id}`}>
              <header className="md:col-span-4" data-revelar>
                <p className="rotulo text-luz">{romanos[i]}</p>
                <h3 id={`titulo-area-${a.id}`} className="mt-3 font-serif text-4xl leading-none md:text-5xl">{a.nome}</h3>
                <p className="mt-4 max-w-xs text-sm leading-relaxed text-nevoa">{a.descricao}</p>
              </header>
              <div className="min-w-0 md:col-span-8">
                {a.itens.length > 0 ? (
                  <ul>{a.itens.map((it, j) => <Item key={j} item={it} />)}</ul>
                ) : (
                  <div className="reservado border border-dashed border-papel/15 px-6 py-10" data-revelar>
                    <p className="rotulo text-luz/90">Espaço reservado</p>
                    <p className="mt-2 text-sm text-nevoa">Adicione os trabalhos de {a.nome.toLowerCase()} em <code className="text-papel/80">src/data/trabalhos.js</code>. Visível só no modo rascunho.</p>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
