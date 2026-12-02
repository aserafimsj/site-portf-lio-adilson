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
   },

   IMPORTANTE: em "Publicidade", cadastre apenas campanhas das quais você
   realmente participou. Sem itens, a área mostra só um aviso discreto de
   disponibilidade — nenhum trabalho é simulado.
   ===================================================================== */

export const areas = [
  {
    id: 'teatro',
    nome: 'Teatro',
    descricao: 'Espetáculos, musicais e trabalhos cênicos.',
    itens: [],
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
    // Texto mostrado (sempre) enquanto não houver campanhas cadastradas:
    vazio: 'Disponível para campanhas publicitárias e comerciais.',
  },
]
