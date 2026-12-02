import { useState } from 'react'
import { lerVideo } from '../lib/links.js'
import { Play } from './Icones.jsx'

/* Player leve: mostra a capa e só carrega o YouTube/Vimeo no clique
   (o site abre rápido mesmo com muitos vídeos). */
export default function Video({ video, grande = false, prioridade = false }) {
  const [tocando, setTocando] = useState(false)
  const [capaFalhou, setCapaFalhou] = useState(false)
  const info = lerVideo(video.link)
  const vertical = video.vertical ?? info?.vertical
  const proporcao = vertical ? '9 / 16' : '16 / 9'

  // Arquivo de vídeo próprio (public/videos)
  if (video.arquivo) {
    return (
      <div className="relative overflow-hidden bg-carvao" style={{ aspectRatio: proporcao }}>
        <video className="size-full object-contain" controls playsInline preload="metadata" poster={video.capa || undefined}>
          <source src={video.arquivo} />
          Seu navegador não reproduz este vídeo. <a href={video.arquivo}>Baixar o vídeo</a>.
        </video>
      </div>
    )
  }
  if (!info) return null

  const capa =
    video.capa ||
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
          <span
            className={
              'absolute grid place-items-center rounded-full border border-papel/60 bg-tinta/30 text-papel backdrop-blur-sm transition duration-500 group-hover:scale-110 group-hover:border-luz group-hover:text-luz ' +
              (grande ? 'left-1/2 top-1/2 size-20 -translate-x-1/2 -translate-y-1/2 md:size-24' : 'bottom-4 right-4 size-12')
            }
            aria-hidden="true"
          >
            <Play className={grande ? 'ml-1 size-7' : 'ml-0.5 size-5'} />
          </span>
        </button>
      )}
    </div>
  )
}
