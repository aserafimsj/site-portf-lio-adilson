import { useState } from 'react'
import { lerVideo } from '../lib/links.js'
import { Play } from './Icones.jsx'

/* Player leve: mostra a capa e só carrega o YouTube/Vimeo no clique
   (o site abre rápido mesmo com muitos vídeos). */
export default function Video({ video, grande = false, prioridade = false }) {
  const [tocando, setTocando] = useState(false)
  const [capaFalhou, setCapaFalhou] = useState(false)
  // Caminhos de /public funcionam também quando o site não está na raiz do domínio
  const doPublic = (c) => (c && c.startsWith('/') ? import.meta.env.BASE_URL + c.slice(1) : c)
  const info = lerVideo(video.link)
  const vertical = video.vertical ?? info?.vertical
  const proporcao = vertical ? '9 / 16' : '16 / 9'

  // Arquivo de vídeo próprio (public/videos)
  if (video.arquivo) {
    return (
      <div className="relative overflow-hidden bg-carvao" style={{ aspectRatio: proporcao }}>
        <video className="size-full object-contain" controls playsInline preload="metadata" poster={doPublic(video.capa) || undefined}>
          <source src={doPublic(video.arquivo)} />
          Seu navegador não reproduz este vídeo. <a href={video.arquivo}>Baixar o vídeo</a>.
        </video>
      </div>
    )
  }
  if (!info) return null

  const capa =
    doPublic(video.capa) ||
    (info.tipo === 'youtube'
      ? `https://i.ytimg.com/vi/${info.id}/${grande ? 'maxresdefault' : 'hqdefault'}.jpg`
      : `https://vumbnail.com/${info.id}.jpg`)

  const src =
    info.tipo === 'youtube'
      ? `https://www.youtube-nocookie.com/embed/${info.id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`
      : `https://player.vimeo.com/video/${info.id}?autoplay=1&dnt=1${info.hash ? `&h=${info.hash}` : ''}`

  return (
    <div className="group relative overflow-hidden bg-carvao" style={{ aspectRatio: proporcao }}>
      {tocando ? (
        <iframe
          className="absolute inset-0 size-full"
          src={src}
          title={video.titulo || 'Vídeo'}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <button
          type="button"
          onClick={() => setTocando(true)}
          className="absolute inset-0 size-full cursor-pointer text-left"
          aria-label={`Reproduzir vídeo: ${video.titulo || 'sem título'}`}
        >
          {!capaFalhou && (
            <img
              src={capa}
              alt=""
              loading={prioridade ? 'eager' : 'lazy'}
              decoding="async"
              onError={(e) => {
                // maxresdefault nem sempre existe: cai para hqdefault, depois para o fundo
                if (info.tipo === 'youtube' && e.currentTarget.src.includes('maxresdefault')) {
                  e.currentTarget.src = `https://i.ytimg.com/vi/${info.id}/hqdefault.jpg`
                } else setCapaFalhou(true)
              }}
              className="absolute inset-0 size-full object-cover opacity-80 transition duration-[1.2s] ease-[var(--ease-cine)] group-hover:scale-[1.03] group-hover:opacity-100"
            />
          )}
          <span className="absolute inset-0 bg-gradient-to-t from-tinta/85 via-tinta/10 to-transparent" aria-hidden="true" />
          {capaFalhou && (
            <span className="reservado absolute inset-0 grid place-items-center p-6 text-center" aria-hidden="true">
              <span className="font-serif text-2xl text-papel/80 md:text-3xl">{video.titulo}</span>
            </span>
          )}
          {grande ? (
            <span
              className="absolute bottom-4 left-4 flex items-center gap-3 rounded-full border border-papel/50 bg-tinta/40 py-2 pl-2 pr-5 text-papel backdrop-blur-sm transition duration-500 group-hover:border-luz group-hover:text-luz md:bottom-8 md:left-8"
              aria-hidden="true"
            >
              <span className="grid size-10 place-items-center rounded-full bg-papel text-tinta transition-colors duration-500 group-hover:bg-luz md:size-12">
                <Play className="ml-0.5 size-5" />
              </span>
              <span className="rotulo">Assistir</span>
            </span>
          ) : (
            <span
              className="absolute bottom-4 right-4 grid size-12 place-items-center rounded-full border border-papel/60 bg-tinta/30 text-papel backdrop-blur-sm transition duration-500 group-hover:scale-110 group-hover:border-luz group-hover:text-luz"
              aria-hidden="true"
            >
              <Play className="ml-0.5 size-5" />
            </span>
          )}
        </button>
      )}
    </div>
  )
}
