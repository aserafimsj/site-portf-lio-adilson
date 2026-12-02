/* =====================================================================
   VÍDEOS — seção "Vídeos / Demo Reel"
   ---------------------------------------------------------------------
   Para adicionar um vídeo, copie o modelo abaixo para dentro da lista
   `videos` e preencha. O PRIMEIRO vídeo da lista vira o destaque grande.

   {
     titulo: 'Demo reel 2026',
     categoria: 'Demo reel',     // veja a lista `categoriasVideo` abaixo
     descricao: 'Uma ou duas frases sobre o vídeo.',
     link: 'https://www.youtube.com/watch?v=XXXXXXXXXXX',
   },

   `link` aceita YouTube (watch, youtu.be, shorts) ou Vimeo.
   Para um arquivo de vídeo próprio, coloque o .mp4 em public/videos/
   e use:   arquivo: '/videos/nome-do-video.mp4'   no lugar de `link`.
   Opcional: capa: '/videos/capa.jpg' para escolher a imagem de capa.
   ===================================================================== */

export const categoriasVideo = [
  'Demo reel',
  'Apresentação',
  'Interpretação',
  'Cena',
  'Stand-up',
  'Publicidade',
  'Outros',
]

export const videos = [
  {
    titulo: 'Vídeo de apresentação',
    categoria: 'Apresentação',
    descricao: 'Apresentação pessoal para casting.',
    link: 'https://www.youtube.com/watch?v=P5an5b91aE4',
    capa: '/videos/capa-apresentacao.jpg',
  },
  {
    titulo: 'Monólogo',
    categoria: 'Interpretação',
    descricao: 'Monólogo gravado.',
    link: 'https://www.youtube.com/watch?v=hILb2RjTN78',
  },
]

/* Espaços reservados mostrados SOMENTE no modo rascunho (perfil.modoRascunho).
   Servem para visualizar o layout — não aparecem com o site em produção. */
export const videosReservados = [
  { categoria: 'Demo reel', titulo: 'Demo reel', descricao: 'Vídeo principal com os melhores trechos.' },
  { categoria: 'Apresentação', titulo: 'Vídeo de apresentação', descricao: 'Apresentação pessoal para casting.' },
  { categoria: 'Interpretação', titulo: 'Monólogo', descricao: 'Interpretação dramática ou cômica.' },
  { categoria: 'Cena', titulo: 'Cena de atuação', descricao: 'Trecho de cena ou exercício gravado.' },
]
