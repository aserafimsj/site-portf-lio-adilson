/* =====================================================================
   ATUAÇÃO E PERFORMANCE — trabalhos por área
   ---------------------------------------------------------------------
   Cada área tem uma lista `itens`. Para adicionar um trabalho, copie o
   modelo e preencha só o que for real (campos vazios não aparecem):

   {
     titulo: 'Nome do espetáculo / show / campanha',
     papel: 'Personagem ou função',        // ex.: 'Protagonista', 'Comediante'
     ano: '2025',
     local: 'Teatro, casa de comédia, produtora ou marca',
     descricao: 'Uma ou duas frases.',
     link: 'https://www.youtube.com/watch?v=XXXXXXXXXXX', // vídeo (opcional)
     fotos: ['01-foto.jpg', '02-foto.jpg'], // fotos da galeria (opcional)
   },

   `fotos` usa o nome de arquivos que já estão em /fotos (qualquer pasta).
   Elas aparecem em uma faixa clicável dentro do trabalho.

   Área sem itens não aparece no site (só no modo rascunho).
   IMPORTANTE: em "Publicidade", cadastre apenas campanhas das quais você
   realmente participou.
   ===================================================================== */

export const areas = [
  {
    id: 'teatro',
    nome: 'Teatro',
    descricao: 'Espetáculos, musicais e trabalhos cênicos.',
    itens: [
      {
        titulo: 'Wicked',
        papel: 'Mágico de Oz',
        ano: '',
        local: '',
        descricao: '',
        fotos: [
          '01-wicked-magico-de-oz-retrato.jpg',
          '02-wicked-magico-de-oz-em-cena.webp',
          '03-wicked-em-cena-com-elenco.webp',
          '04-wicked-no-palco.webp',
          '05-wicked-ensaio-fotografico.jpg',
        ],
      },
    ],
  },
  {
    id: 'standup',
    nome: 'Stand-up Comedy',
    descricao: 'Timing cômico, improvisação, presença de palco e comunicação.',
    itens: [],
  },
  {
    id: 'interpretacao',
    nome: 'Interpretação',
    descricao: 'Monólogos e cenas dramáticas ou cômicas.',
    itens: [],
  },
  {
    id: 'publicidade',
    nome: 'Publicidade',
    descricao: 'Comerciais e campanhas.',
    itens: [],
  },
]
