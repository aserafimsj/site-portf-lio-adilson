import { useEffect } from 'react'
import { perfil } from './data/perfil.js'
import Nav from './components/Nav.jsx'
import BarraMovel from './components/BarraMovel.jsx'
import Hero from './sections/Hero.jsx'
import Sobre from './sections/Sobre.jsx'
import Videos, { temVideos } from './sections/Videos.jsx'
import Galeria, { temFotos } from './sections/Galeria.jsx'
import Trabalhos, { temTrabalhos } from './sections/Trabalhos.jsx'
import Ficha from './sections/Ficha.jsx'
import Contato from './sections/Contato.jsx'
import Rodape from './sections/Rodape.jsx'

const r = perfil.modoRascunho

/* Seção sem material some sozinha (fora do rascunho); numeração e menu se ajustam. */
/* Ordem pensada para casting: rosto (hero) → perfil físico (sobre + ficha)
   → apresentação e interpretação (vídeos) → fotos → experiência → contato. */
const SECOES = [
  { id: 'sobre', nome: 'Sobre', Componente: Sobre, ativa: true },
  { id: 'ficha', nome: 'Ficha', Componente: Ficha, ativa: true },
  { id: 'videos', nome: 'Vídeos', Componente: Videos, ativa: temVideos || r },
  { id: 'fotos', nome: 'Fotos', Componente: Galeria, ativa: temFotos || r },
  { id: 'trabalhos', nome: 'Trabalhos', Componente: Trabalhos, ativa: temTrabalhos || r },
  { id: 'contato', nome: 'Contato', Componente: Contato, ativa: true },
].filter((s) => s.ativa)

// Botão "Ver meu material": vai para vídeos, senão fotos, senão sobre
const material = ['videos', 'fotos', 'sobre'].find((id) => SECOES.some((s) => s.id === id))

export default function App() {
  // Animações de entrada ao rolar (uma única observação para a página toda)
  useEffect(() => {
    document.documentElement.classList.add('js')
    const obs = new IntersectionObserver(
      (entradas) =>
        entradas.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visivel')
            obs.unobserve(e.target)
          }
        }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.01 },
    )
    document.querySelectorAll('[data-revelar]').forEach((el) => obs.observe(el))

    // Link direto para uma seção (ex.: site.com/#ficha enviado pelo WhatsApp)
    const alvo = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)))
    if (alvo) requestAnimationFrame(() => alvo.scrollIntoView())
    return () => obs.disconnect()
  }, [])

  return (
    <>
      <a href="#conteudo" className="rotulo fixed left-4 top-4 z-[70] -translate-y-24 bg-papel px-4 py-3 text-tinta focus:translate-y-0">
        Pular para o conteúdo
      </a>
      <Nav secoes={SECOES} />
      <main>
        <Hero primeiraSecao={material} />
        <div id="conteudo" tabIndex={-1} className="outline-none">
          {SECOES.map(({ id, Componente }, i) => (
            <Componente key={id} numero={i + 2} />
          ))}
        </div>
      </main>
      <Rodape />
      <BarraMovel />
    </>
  )
}
