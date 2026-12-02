import { perfil } from '../data/perfil.js'
import CabecalhoSecao from '../components/CabecalhoSecao.jsx'
import { Seta } from '../components/Icones.jsx'

export default function Ficha({ numero }) {
  const rascunho = perfil.modoRascunho
  const campos = perfil.ficha.filter((c) => c.valor || rascunho)

  return (
    <section id="ficha" aria-labelledby="titulo-ficha" className="mx-auto max-w-[1500px] px-5 py-24 md:px-10 md:py-40">
      <CabecalhoSecao numero={numero} rotulo="Casting profile" titulo={<>Ficha <em>técnica.</em></>} id="titulo-ficha">
        Informações objetivas para produção de elenco.
      </CabecalhoSecao>

      <div className="grid gap-12 lg:grid-cols-12">
        <dl className="grid grid-cols-2 border-t border-papel/15 sm:grid-cols-3 lg:col-span-8" data-revelar>
          {campos.map((c) => (
            <div key={c.rotulo} className="border-b border-papel/15 py-5 pr-4 sm:py-7">
              <dt className="rotulo text-nevoa">{c.rotulo}</dt>
              <dd className={'mt-2 font-serif text-2xl leading-tight md:text-3xl ' + (c.valor ? '' : 'italic text-cinza')}>
                {c.valor || 'a preencher'}
              </dd>
            </div>
          ))}
        </dl>

        <div className="lg:col-span-4" data-revelar style={{ '--atraso': '120ms' }}>
          <h3 className="rotulo text-nevoa">Habilidades</h3>
          <ul className="mt-5 flex flex-wrap gap-2">
            {perfil.habilidades.map((h) => (
              <li key={h} className="border border-papel/20 px-4 py-2.5 text-sm">{h}</li>
            ))}
          </ul>
          <a href="#contato" className="botao botao--vazio mt-10 w-full justify-between sm:w-auto">
            Solicitar material ou agenda <Seta />
          </a>
        </div>
      </div>
    </section>
  )
}
