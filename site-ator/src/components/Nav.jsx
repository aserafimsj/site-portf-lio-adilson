import { useEffect, useRef, useState } from 'react'
import { perfil } from '../data/perfil.js'
import { Fechar } from './Icones.jsx'

/* Menu fixo. No celular abre em tela cheia (Esc fecha, foco preso no menu). */
export default function Nav({ secoes }) {
  const [rolou, setRolou] = useState(false)
  const [aberto, setAberto] = useState(false)
  const [ativa, setAtiva] = useState('')
  const botaoRef = useRef(null)
  const menuRef = useRef(null)

  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 40)
    aoRolar()
    window.addEventListener('scroll', aoRolar, { passive: true })
    return () => window.removeEventListener('scroll', aoRolar)
  }, [])

  // Destaca a seção que está na tela
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entradas) => entradas.forEach((e) => e.isIntersecting && setAtiva(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    secoes.forEach((s) => {
      const el = document.getElementById(s.id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [secoes])

  useEffect(() => {
    if (!aberto) return
    document.documentElement.style.overflow = 'hidden'
    const links = menuRef.current?.querySelectorAll('a, button')
    links?.[0]?.focus()
    const tecla = (e) => {
      if (e.key === 'Escape') fechar()
      if (e.key === 'Tab' && links?.length) {
        const primeiro = links[0], ultimo = links[links.length - 1]
        if (e.shiftKey && document.activeElement === primeiro) { e.preventDefault(); ultimo.focus() }
        else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primeiro.focus() }
      }
    }
    document.addEventListener('keydown', tecla)
    return () => {
      document.documentElement.style.overflow = ''
      document.removeEventListener('keydown', tecla)
    }
  }, [aberto])

  function fechar() {
    setAberto(false)
    botaoRef.current?.focus()
  }

  return (
    <>
      <header
        className={
          'fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-500 ' +
          (rolou ? 'border-b border-papel/10 bg-tinta/80 backdrop-blur-md' : 'border-b border-transparent')
        }
      >
        <div className="mx-auto flex h-16 max-w-[1500px] items-center justify-between px-5 md:h-[4.5rem] md:px-10">
          <a href="#inicio" className="font-serif text-xl tracking-wide md:text-2xl" aria-label={`${perfil.nome} — início`}>
            {perfil.nome}
          </a>
          <nav aria-label="Navegação principal" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {secoes.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    aria-current={ativa === s.id ? 'true' : undefined}
                    className={'rotulo sublinha pb-1 transition-colors ' + (ativa === s.id ? 'text-papel' : 'text-nevoa hover:text-papel')}
                  >
                    {s.nome}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <button
            ref={botaoRef}
            type="button"
            className="rotulo -mr-2 flex min-h-11 items-center gap-3 px-2 lg:hidden"
            aria-expanded={aberto}
            aria-controls="menu-movel"
            onClick={() => setAberto(true)}
          >
            Menu
            <span className="flex w-6 flex-col gap-1.5" aria-hidden="true">
              <span className="h-px bg-current" />
              <span className="ml-2 h-px bg-current" />
            </span>
          </button>
        </div>
      </header>

      {aberto && (
        <div
          id="menu-movel"
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-50 flex flex-col bg-tinta px-5 pb-10 entrada-fade lg:hidden"
        >
          <div className="flex h-16 items-center justify-between">
            <span className="font-serif text-xl">{perfil.nome}</span>
            <button type="button" onClick={fechar} className="rotulo -mr-2 flex min-h-11 items-center gap-2 px-2" aria-label="Fechar menu">
              Fechar <Fechar />
            </button>
          </div>
          <nav aria-label="Menu" className="mt-8 flex-1">
            <ol className="space-y-1">
              {secoes.map((s, i) => (
                <li key={s.id} className="entrada-fade" style={{ '--atraso': `${60 + i * 50}ms` }}>
                  <a href={`#${s.id}`} onClick={() => setAberto(false)} className="flex items-baseline gap-4 py-2">
                    <span className="rotulo w-6 text-luz">{String(i + 2).padStart(2, '0')}</span>
                    <span className="font-serif text-5xl leading-none">{s.nome}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <p className="rotulo text-nevoa">{perfil.funcoes.join(' · ')}</p>
        </div>
      )}
    </>
  )
}
