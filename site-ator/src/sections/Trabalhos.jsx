import { perfil } from '../data/perfil.js'
import { areas } from '../data/trabalhos.js'
import CabecalhoSecao from '../components/CabecalhoSecao.jsx'
import Video from '../components/Video.jsx'
import { lerVideo } from '../lib/links.js'

export const temTrabalhos = areas.some((a) => a.itens.length > 0)
const romanos = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII']

function Item({ item }) {
  const meta = [item.papel, item.local, item.ano].filter(Boolean)
  const temVideo = lerVideo(item.link) || item.arquivo
  return (
    <li className="border-t border-papel/10 py-8 first:border-t-0 first:pt-0" data-revelar>
      <div className={temVideo ? 'grid gap-6 lg:grid-cols-2 lg:gap-10' : ''}>
        <div>
          <h4 className="font-serif text-3xl leading-tight md:text-4xl">{item.titulo}</h4>
          {meta.length > 0 && <p className="rotulo mt-3 text-nevoa">{meta.join('  ·  ')}</p>}
          {item.descricao && <p className="mt-4 max-w-xl leading-relaxed text-papel/75">{item.descricao}</p>}
        </div>
        {temVideo && <Video video={item} />}
      </div>
    </li>
  )
}

export default function Trabalhos({ numero }) {
  const rascunho = perfil.modoRascunho
  const visiveis = areas.filter((a) => a.itens.length > 0 || rascunho || a.vazio)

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
              <div className="md:col-span-8">
                {a.itens.length > 0 ? (
                  <ul>{a.itens.map((it, j) => <Item key={j} item={it} />)}</ul>
                ) : a.vazio ? (
                  <div className="border-l border-luz/60 py-2 pl-6" data-revelar>
                    <p className="font-serif text-2xl leading-snug text-papel/85 md:text-3xl">{a.vazio}</p>
                    <a href="#contato" className="rotulo sublinha mt-5 inline-block pb-1 text-luz">Falar sobre uma campanha</a>
                  </div>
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
