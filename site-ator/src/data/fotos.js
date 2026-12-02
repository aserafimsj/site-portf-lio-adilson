/* =====================================================================
   FOTOS — legendas e ordem (opcional)
   ---------------------------------------------------------------------
   As fotos entram SOZINHAS no site: basta colocar o arquivo
   (.jpg, .jpeg, .png ou .webp) na pasta certa dentro de /fotos:

     fotos/hero/          → foto principal da primeira tela (use 1 arquivo)
     fotos/sobre/         → foto da seção "Sobre" (use 1 arquivo)
     fotos/headshots/     → galeria · Headshots
     fotos/studio/        → galeria · Studio
     fotos/performance/   → galeria · Performance
     fotos/lifestyle/     → galeria · Lifestyle

   O site gera versões leves (WebP) em vários tamanhos e mantém a
   proporção original — nenhuma foto é cortada.

   As fotos aparecem em ordem alfabética do nome do arquivo. Dica:
   comece os nomes com números (01-sorrindo.jpg, 02-serio.jpg...).

   LEGENDAS: abaixo você pode descrever cada foto, usando o nome do
   arquivo. A descrição é lida por leitores de tela e aparece na
   visualização ampliada. Sem descrição, o site usa uma genérica.

   Exemplo:
     '01-sorrindo.jpg': 'Headshot em fundo cinza, sorrindo',
   ===================================================================== */

export const legendas = {
  '01-sorriso-jaqueta.jpg': 'Headshot sorrindo, jaqueta marrom e camiseta branca',
  '02-sorriso-camisa-branca.jpg': 'Headshot sorrindo, camisa branca',
  '03-olhar-lateral.jpg': 'Retrato com olhar lateral, jaqueta marrom',
  '01-banqueta-camisa-branca.jpg': 'Corpo inteiro, sentado em banqueta, camisa branca',
  '02-banqueta-jaqueta.jpg': 'Sentado em banqueta, jaqueta marrom, olhar lateral',
  'adilson-serafim-hero.jpg': 'Retrato com olhar lateral, jaqueta marrom',
  'adilson-serafim-sobre.jpg': 'Corpo inteiro, sentado em banqueta, camisa branca',
}

export const categoriasFoto = [
  { id: 'headshots', nome: 'Headshots', descricao: 'Rosto e expressões.' },
  { id: 'studio', nome: 'Studio', descricao: 'Ensaios em estúdio.' },
  { id: 'performance', nome: 'Performance', descricao: 'Palco e stand-up.' },
  { id: 'lifestyle', nome: 'Lifestyle', descricao: 'Naturalidade e versatilidade.' },
]

/* Ponto de foco da foto do hero, que preenche uma área fixa.
   Ex.: '50% 20%' mantém o rosto quando a foto for mais alta que a área.
   (A galeria nunca corta: ela mostra a foto inteira.) */
export const focoHero = '50% 22%'
