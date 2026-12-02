import { perfil } from '../data/perfil.js'
import { linksContato } from '../lib/links.js'
import { Email, Instagram, Seta, TikTok, WhatsApp } from '../components/Icones.jsx'

export default function Contato({ numero }) {
  const l = linksContato()
  const rascunho = perfil.modoRascunho
  const [t1, t2] = perfil.contatoTitulo.split(/\s(?=\S+\?$)/) // destaca a última palavra

  const canais = [
    { nome: 'WhatsApp', href: l.whatsapp, texto: 'Enviar mensagem', Icone: WhatsApp, campo: 'whatsapp' },
    { nome: 'E-mail', href: l.email, texto: l.emailTexto, Icone: Email, campo: 'email' },
    { nome: 'Instagram', href: l.instagram, texto: l.instagramTexto, Icone: Instagram, campo: 'instagram' },
    { nome: 'TikTok', href: l.tiktok, texto: l.tiktokTexto, Icone: TikTok, campo: 'tiktok' },
  ].filter((c) => c.href || rascunho)

  return (
    <section id="contato" aria-labelledby="titulo-contato" className="relative overflow-hidden border-t border-papel/10 py-24 md:py-40">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[60%] bg-[radial-gradient(ellipse_50%_60%_at_50%_0%,rgb(216_178_122/0.12),transparent_70%)]" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1500px] px-5 md:px-10">
        <p className="rotulo flex items-center gap-4 text-nevoa" data-revelar>
          <span className="text-luz">{String(numero).padStart(2, '0')}</span>
          <span className="h-px w-10 bg-papel/25" aria-hidden="true" />
          Contato · Booking
        </p>
        <h2 id="titulo-contato" className="mt-6 max-w-5xl font-serif text-[clamp(3rem,9vw,8.5rem)] leading-[0.9] tracking-[-0.015em]" data-revelar>
          {t1} <em className="text-luz">{t2}</em>
        </h2>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-papel/75 md:text-xl" data-revelar>{perfil.contatoTexto}</p>

        {l.whatsapp && (
          <a href={l.whatsapp} target="_blank" rel="noopener noreferrer" className="botao botao--cheio mt-10 w-full sm:w-auto" data-revelar>
            <WhatsApp /> Chamar no WhatsApp
          </a>
        )}

        <ul className="mt-16 border-t border-papel/15" data-revelar>
          {canais.map(({ nome, href, texto, Icone, campo }) => (
            <li key={nome} className="border-b border-papel/15">
              {href ? (
                <a
                  href={href}
                  {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="group flex min-h-20 items-center gap-5 py-5 transition-colors hover:text-luz md:min-h-24"
                >
                  <Icone className="size-5 shrink-0 text-nevoa transition-colors group-hover:text-luz" />
                  <span className="rotulo w-24 shrink-0 text-nevoa md:w-40">{nome}</span>
                  <span className="min-w-0 flex-1 truncate font-serif text-2xl md:text-4xl">{texto}</span>
                  <Seta className="size-5 shrink-0 -translate-x-2 opacity-50 transition duration-500 group-hover:translate-x-0 group-hover:opacity-100" />
                  {href.startsWith('http') && <span className="sr-only">(abre em nova aba)</span>}
                </a>
              ) : (
                <div className="flex min-h-20 items-center gap-5 py-5 text-cinza md:min-h-24">
                  <Icone className="size-5 shrink-0" />
                  <span className="rotulo w-24 shrink-0 md:w-40">{nome}</span>
                  <span className="text-sm italic">a configurar em <code>perfil.js → contato.{campo}</code> (só aparece no rascunho)</span>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
