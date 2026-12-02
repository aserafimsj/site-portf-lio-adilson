import { perfil } from '../data/perfil.js'
import { focoSobre } from '../data/fotos.js'
import { fotoSobre } from '../lib/fotos.js'
import Foto from '../components/Foto.jsx'
import Reservado from '../components/Reservado.jsx'

export default function Sobre({ numero }) {
  const temFoto = Boolean(fotoSobre) || perfil.modoRascunho
  return (
    <section id="sobre" aria-labelledby="titulo-sobre" className="mx-auto max-w-[1500px] px-5 py-24 md:px-10 md:py-40">
      <div className="grid gap-12 md:grid-cols-12 md:gap-10">
        {temFoto && (
          <div className="md:col-span-5 md:row-span-2" data-revelar>
            <div className="relative aspect-[4/5] overflow-hidden">
              {fotoSobre ? (
                <Foto foto={fotoSobre} preencher foco={focoSobre} sizes="(min-width: 768px) 40vw, 100vw" />
              ) : (
                <Reservado titulo="Foto da seção Sobre" detalhe="fotos/sobre/" className="size-full" />
              )}
            </div>
            <p className="rotulo mt-4 text-nevoa">{perfil.nome}{perfil.nomeArtistico && ` · ${perfil.nomeArtistico}`}</p>
          </div>
        )}

        <div className={temFoto ? 'md:col-span-6 md:col-start-7 md:pt-16' : 'md:col-span-8'}>
          <p className="rotulo flex items-center gap-4 text-nevoa" data-revelar>
            <span className="text-luz">{String(numero).padStart(2, '0')}</span>
            <span className="h-px w-10 bg-papel/25" aria-hidden="true" />
            Sobre mim
          </p>
          <h2 id="titulo-sobre" className="mt-5 font-serif text-[clamp(2.75rem,7vw,5.75rem)] leading-[0.95]" data-revelar>
            {perfil.sobreTitulo[0]} <em className="text-luz">{perfil.sobreTitulo[1]}</em>
          </h2>
          <div className="mt-10 space-y-6 text-lg leading-relaxed text-papel/80 md:text-xl">
            {perfil.sobre.map((p, i) => (
              <p key={i} data-revelar style={{ '--atraso': `${i * 100}ms` }}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
