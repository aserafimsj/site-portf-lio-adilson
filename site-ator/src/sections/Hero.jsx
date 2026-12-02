import { perfil } from '../data/perfil.js'
import { focoHero } from '../data/fotos.js'
import { fotoHero } from '../lib/fotos.js'
import Foto from '../components/Foto.jsx'
import Reservado from '../components/Reservado.jsx'
import { SetaBaixo } from '../components/Icones.jsx'

/* 01 — Primeira dobra. No celular: foto em tela cheia com o nome por cima.
   No computador: composição assimétrica, nome sobreposto à foto. */
export default function Hero({ primeiraSecao }) {
  const [nome, ...sobrenome] = perfil.nome.toUpperCase().split(' ')

  return (
    <section id="inicio" aria-labelledby="titulo-hero" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      {/* Foto */}
      <div className="relative -z-10 overflow-hidden h-[64svh] min-h-[22rem] lg:absolute lg:inset-0 lg:left-[38%] lg:h-auto">
        {fotoHero ? (
          <div className="entrada-foto size-full">
            <Foto foto={fotoHero} preencher foco={focoHero} prioridade sizes="(min-width: 1024px) 62vw, 100vw" />
          </div>
        ) : perfil.modoRascunho ? (
          <Reservado titulo="Foto principal" detalhe="Coloque 1 arquivo em fotos/hero/ — vertical, de preferência" className="size-full !items-start pt-[16svh] lg:!items-center lg:pt-0" />
        ) : (
          <div className="reservado size-full" aria-hidden="true" />
        )}
        {/* Véus para leitura do texto */}
        <div className="absolute inset-0 bg-gradient-to-t from-tinta via-tinta/40 to-tinta/10 lg:bg-gradient-to-r lg:from-tinta lg:via-tinta/20 lg:to-transparent" aria-hidden="true" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-tinta/70 to-transparent" aria-hidden="true" />
      </div>

      <div className="mx-auto -mt-[20svh] flex w-full max-w-[1500px] flex-1 flex-col px-5 pb-12 md:px-10 md:pb-14 lg:mt-0 lg:justify-center lg:pb-24 lg:pt-28">
        <p className="rotulo entrada-fade mb-6 flex items-center gap-4 text-nevoa" style={{ '--atraso': '200ms' }}>
          <span className="text-luz">01</span>
          <span className="h-px w-10 bg-papel/30" aria-hidden="true" />
          Portfólio · São Paulo
        </p>

        <h1 id="titulo-hero" className="font-serif leading-[0.82] tracking-[-0.02em] text-[clamp(4.2rem,19vw,7rem)] sm:text-[clamp(5rem,15vw,9rem)] lg:text-[clamp(7rem,12.5vw,13.5rem)]">
          <span className="entrada-linha"><span style={{ '--atraso': '100ms' }}>{nome}</span></span>
          <span className="entrada-linha lg:pl-[0.55em]"><span style={{ '--atraso': '220ms' }}>{sobrenome.join(' ')}</span></span>
          <span className="sr-only"> — {perfil.funcoes.join(', ')}</span>
        </h1>

        <p className="rotulo entrada-fade mt-6 text-[0.72rem] tracking-[0.3em] text-papel md:mt-8 md:text-sm lg:pl-[0.4em]" style={{ '--atraso': '500ms' }} aria-hidden="true">
          {perfil.funcoes.join('  |  ')}
        </p>

        <div className="mt-6 max-w-md md:mt-10 lg:ml-[0.4em]">
          <p className="entrada-fade font-serif text-2xl italic leading-snug text-papel/90 md:text-3xl" style={{ '--atraso': '650ms' }}>
            “{perfil.frase}”
          </p>
          {perfil.nomeArtistico && (
            <p className="entrada-fade mt-3 text-sm text-nevoa" style={{ '--atraso': '750ms' }}>
              Também como <span className="text-papel">{perfil.nomeArtistico}</span>
            </p>
          )}
          <div className="entrada-fade mt-8 flex flex-col gap-3 sm:flex-row" style={{ '--atraso': '850ms' }}>
            <a href={`#${primeiraSecao}`} className="botao botao--cheio">Ver meu material</a>
            <a href="#contato" className="botao botao--vazio">Entrar em contato</a>
          </div>
        </div>
      </div>

      <a
        href={`#${primeiraSecao}`}
        className="rotulo absolute bottom-8 right-10 hidden items-center gap-3 text-nevoa hover:text-papel lg:flex"
        aria-label="Rolar para o conteúdo"
      >
        Role <SetaBaixo />
      </a>
    </section>
  )
}
