import { useEffect, useState } from 'react'
import { linksContato } from '../lib/links.js'
import { WhatsApp } from './Icones.jsx'

/* Barra fixa no celular: ficha e contato sempre a um toque.
   Aparece depois da primeira dobra e some quando o contato está na tela. */
export default function BarraMovel() {
  const [visivel, setVisivel] = useState(false)
  const l = linksContato()

  useEffect(() => {
    let passouHero = false, noContato = false
    const atualizar = () => setVisivel(passouHero && !noContato)
    const obs = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => {
        if (e.target.id === 'inicio') passouHero = !e.isIntersecting
        if (e.target.id === 'contato') noContato = e.isIntersecting
      })
      atualizar()
    }, { threshold: 0.05 })
    ;['inicio', 'contato'].forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el) })
    return () => obs.disconnect()
  }, [])

  return (
    <div
      className={
        'fixed inset-x-0 bottom-0 z-30 border-t border-papel/10 bg-tinta/90 px-4 pt-3 backdrop-blur-md transition-transform duration-500 lg:hidden ' +
        (visivel ? 'translate-y-0' : 'pointer-events-none translate-y-full')
      }
      style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
      aria-hidden={!visivel}
      inert={!visivel ? true : undefined}
    >
      <div className="flex gap-2">
        <a href="#ficha" className="botao botao--vazio min-h-12 flex-1 px-3">Ficha técnica</a>
        {l.whatsapp ? (
          <a href={l.whatsapp} target="_blank" rel="noopener noreferrer" className="botao botao--cheio min-h-12 flex-1 px-3">
            <WhatsApp className="size-4" /> WhatsApp
          </a>
        ) : (
          <a href="#contato" className="botao botao--cheio min-h-12 flex-1 px-3">Contato</a>
        )}
      </div>
    </div>
  )
}
