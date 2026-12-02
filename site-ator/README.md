# Portfólio de ator — Adilson Serafim (Dídi Duarte)

Site de portfólio para casting, produtoras, agências e marcas: primeira tela com foto e nome,
sobre, vídeos/demo reel, galeria com visualização ampliada, atuação e performance, ficha técnica
e contato.

React + Vite + Tailwind CSS. As fotos são otimizadas automaticamente (WebP em vários tamanhos,
sem cortes na galeria).

---

## Onde editar cada coisa

| Quero mudar… | Arquivo |
|---|---|
| Textos, ficha técnica, contatos, SEO, **modo rascunho** | `src/data/perfil.js` |
| Vídeos (YouTube, Vimeo ou .mp4) | `src/data/videos.js` |
| Trabalhos: teatro, stand-up, interpretação, publicidade | `src/data/trabalhos.js` |
| Legendas das fotos | `src/data/fotos.js` |
| **Fotos** | soltar os arquivos nas pastas de `fotos/` (veja abaixo) |

Você não precisa mexer em nenhum outro arquivo para atualizar o portfólio.

### Adicionar fotos

Coloque o arquivo (.jpg, .png ou .webp) na pasta certa. Pronto: ele aparece no site.

```
fotos/hero/          foto principal da primeira tela (1 arquivo, vertical de preferência)
fotos/sobre/         foto da seção Sobre (1 arquivo)
fotos/headshots/     galeria · Headshots
fotos/studio/        galeria · Studio
fotos/performance/   galeria · Performance
fotos/lifestyle/     galeria · Lifestyle
```

- Use a foto na **maior resolução que tiver**: o site gera as versões leves sozinho.
- A ordem é a alfabética: comece os nomes com números (`01-sorriso.jpg`, `02-perfil.jpg`).
- Uma categoria sem fotos some do site. As abas e o menu se ajustam sozinhos.
- Para descrever uma foto (acessibilidade e legenda), use `src/data/fotos.js`.
- Se o rosto ficar cortado no hero, ajuste `focoHero` em `src/data/fotos.js`.

### Adicionar um vídeo

Em `src/data/videos.js`, copie o modelo para dentro da lista `videos`:

```js
{
  titulo: 'Demo reel 2026',
  categoria: 'Demo reel',
  descricao: 'Uma frase sobre o vídeo.',
  link: 'https://www.youtube.com/watch?v=XXXXXXXXXXX',
},
```

O primeiro vídeo da lista é o destaque grande. Links do YouTube (inclusive Shorts e youtu.be)
e do Vimeo funcionam. O player só carrega quando a pessoa clica, então o site continua leve.

### Adicionar um trabalho (teatro, stand-up, interpretação, publicidade)

Em `src/data/trabalhos.js`, dentro de `itens` da área certa:

```js
{ titulo: 'Nome do espetáculo', papel: 'Personagem', ano: '2025', local: 'Teatro X',
  descricao: 'Uma frase.', link: 'https://youtu.be/XXXXXXXXXXX' },
```

Só o que for preenchido aparece. Área sem trabalhos (ex.: Stand-up, Publicidade) fica oculta até
receber o primeiro item. Em **Publicidade**, cadastre apenas campanhas reais.

Para mostrar fotos dentro de um trabalho (como em Wicked), coloque as fotos em `fotos/performance/`
e liste os nomes dos arquivos no campo `fotos` do trabalho:

```js
fotos: ['01-wicked-magico-de-oz-retrato.jpg', '02-wicked-magico-de-oz-em-cena.webp'],
```

Elas aparecem numa faixa clicável que abre a visualização ampliada.

### Vídeos de stand-up

Adicione em `src/data/videos.js` com `categoria: 'Stand-up'` (dá para filtrar por categoria quando
houver mais de 4 vídeos) e/ou em `src/data/trabalhos.js`, na área `standup`, com o `link` do vídeo.

---

## Modo rascunho × publicação

Em `src/data/perfil.js`:

- `modoRascunho: true` mostra os **espaços reservados** identificados ("Espaço reservado · foto
  principal", "a preencher"…), para você ver onde cada material entra.
- `modoRascunho: false` esconde tudo o que ainda não foi preenchido: seções sem material, campos
  vazios da ficha e contatos não configurados. **Use `false` antes de mandar o link.**

Nenhum conteúdo fictício é exibido nos dois modos.

---

## Situação atual e pendências

O site está em **modo publicação** (`modoRascunho: false`): nada vazio aparece.

Já no ar: fotos (Headshots, Studio, Performance), vídeo de apresentação, monólogo, Wicked
(Teatro, como Mágico de Oz), ficha técnica, WhatsApp, Instagram e TikTok.

Pendente (cada item aparece sozinho quando for preenchido):

- [ ] Manequim (`perfil.js → ficha`)
- [ ] Idiomas (`perfil.js → ficha`)
- [ ] DRT: trocar "Em andamento" pelo número quando o registro sair
- [ ] E-mail profissional (`perfil.js → contato.email`)
- [ ] Ano, local e descrição de Wicked (`trabalhos.js`)
- [ ] Vídeos e fotos de stand-up (Stand-up e Performance)
- [ ] Fotos lifestyle (`fotos/lifestyle/`)
- [ ] Publicidade: quando houver campanhas reais
- [ ] `seo.url`, se usar domínio próprio (na Vercel, o endereço `.vercel.app` já entra sozinho)

---

## Rodar no computador

Precisa do [Node.js](https://nodejs.org) 20 ou mais novo.

```bash
cd site-ator
npm install
npm run dev        # abre em http://localhost:5173 e atualiza ao salvar
npm run build      # gera a versão final em dist/
npm run preview    # testa a versão final
```

## Publicar (Vercel)

1. Em <https://vercel.com/new>, importe este repositório do GitHub.
2. Em **Root Directory**, escolha `site-ator`. O framework (Vite) é detectado sozinho.
3. Clique em **Deploy**.

A partir daí, todo push no GitHub republica o site sozinho. A prévia do link (imagem e título no
WhatsApp) usa automaticamente o endereço de produção da Vercel; com domínio próprio, preencha
`seo.url` em `perfil.js`. Para adicionar uma foto ou um vídeo
basta enviar o arquivo e/ou editar o arquivo de dados, mesmo pela interface web do GitHub, sem
instalar nada. A Vercel refaz a versão otimizada em cerca de 1 minuto.
Domínio próprio: *Project → Settings → Domains*.

Netlify também funciona: base directory `site-ator`, build `npm run build`, publish `dist`.

---

## Estrutura

```
site-ator/
├── fotos/              suas fotos (entram sozinhas no site)
├── public/
│   ├── videos/         arquivos .mp4 próprios (opcional)
│   ├── og.jpg          imagem de compartilhamento do link
│   └── favicon.svg
├── src/
│   ├── data/           ← TUDO o que é editável
│   ├── sections/       uma seção do site por arquivo
│   ├── components/     peças reutilizáveis (foto, vídeo, lightbox, menu…)
│   ├── lib/            leitura automática das fotos, links e SEO
│   └── styles/         identidade visual (cores e fontes em global.css → @theme)
└── index.html
```

Identidade: preto quente, off-white e uma única luz âmbar. Tipografia Instrument Serif (títulos)
e Inter Tight (texto), hospedadas no próprio site, sem depender do Google Fonts.
