/* =====================================================================
   PERFIL — informações pessoais, textos, ficha técnica e contatos.
   ---------------------------------------------------------------------
   Este é o arquivo principal para editar o site.
   Regra geral: campo vazio ('' ou null) = não aparece no site.
   Nada aqui pode ser inventado — só informação real.
   ===================================================================== */

export const perfil = {
  /* -------------------------------------------------------------------
     MODO RASCUNHO
     true  → mostra os espaços reservados ("foto a enviar", "a preencher")
             para você visualizar onde cada material vai entrar.
     false → esconde tudo o que ainda não foi preenchido. Use `false`
             quando for mandar o link para produtores e agências.
     ------------------------------------------------------------------- */
  modoRascunho: false,

  nome: 'Adilson Serafim',
  nomeArtistico: 'Dídi Duarte',
  funcoes: ['Ator', 'Comediante', 'Publicidade'],
  frase: 'Entre o palco, a câmera e todas as histórias que ainda quero contar.',

  // Título da seção "Sobre" — a segunda parte aparece em itálico, na cor de destaque
  sobreTitulo: ['Do palco', 'à câmera.'],

  sobre: [
    'Sou Adilson Serafim, ator e comediante. Minha trajetória artística passa pelo teatro, pelo stand-up comedy e pela criação de conteúdo. Tenho experiência com interpretação, improvisação e comunicação diante das câmeras e do público.',
    'Transito entre o humor e diferentes possibilidades de interpretação, buscando sempre construir personagens, contar histórias e criar conexões com quem assiste.',
  ],

  /* -------------------------------------------------------------------
     FICHA TÉCNICA / CASTING PROFILE
     Preencha entre as aspas. Deixe '' para ocultar o campo.
     Exemplos: idade: '32 anos'  ·  altura: '1,78 m'  ·  calcado: '41'
     ------------------------------------------------------------------- */
  ficha: [
    { rotulo: 'Nome', valor: 'Adilson Serafim' },
    { rotulo: 'Nome artístico', valor: 'Dídi Duarte' },
    { rotulo: 'Idade', valor: '30 anos' },
    { rotulo: 'Altura', valor: '1,78 m' },
    { rotulo: 'Manequim', valor: '' }, // a confirmar — vazio fica oculto
    { rotulo: 'Calçado', valor: '44' },
    { rotulo: 'Cidade', valor: 'São Paulo – SP, Brasil' },
    { rotulo: 'Idiomas', valor: '' },
    { rotulo: 'DRT', valor: 'Em andamento' }, // trocar pelo número quando o registro sair
  ],

  habilidades: [
    'Stand-up comedy',
    'Improvisação',
    'Interpretação',
    'Teatro',
    'Comunicação diante das câmeras',
    'Criação de conteúdo',
  ],

  /* -------------------------------------------------------------------
     CONTATO
     whatsapp: só números, com DDI e DDD. Ex.: '5511999998888'
     instagram / tiktok: só o @usuario, sem o link. Ex.: 'issoeadilson'
     ------------------------------------------------------------------- */
  contato: {
    whatsapp: '5511975999561',
    mensagemWhatsapp: 'Olá, Adilson! Vi seu portfólio e gostaria de falar sobre um trabalho.',
    email: '', // e-mail profissional: preencher quando definir
    instagram: 'issoeadilson',
    tiktok: 'issoeadilson',
  },

  contatoTitulo: 'Vamos contar uma história juntos?',
  contatoTexto:
    'Disponível para castings, campanhas publicitárias, produções audiovisuais, projetos artísticos e novas oportunidades.',

  /* -------------------------------------------------------------------
     SEO / COMPARTILHAMENTO (prévia do link no WhatsApp, Instagram etc.)
     url: endereço final do site, quando publicado. Ex.: 'https://adilsonserafim.com.br'
          Enquanto estiver vazio, na Vercel o site usa sozinho o endereço
          de produção do projeto (ex.: https://nome-do-projeto.vercel.app).
     imagemCompartilhamento: arquivo dentro de /public (1200×630 px)
     ------------------------------------------------------------------- */
  seo: {
    titulo: 'Adilson Serafim — Ator, Comediante e Talento para Publicidade',
    descricao:
      'Portfólio de Adilson Serafim (Dídi Duarte): ator, comediante de stand-up e talento para campanhas publicitárias em São Paulo. Vídeos, fotos, ficha técnica e contato.',
    url: '',
    imagemCompartilhamento: '/og.jpg',
  },
}
