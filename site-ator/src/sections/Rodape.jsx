import { perfil } from '../data/perfil.js'

export default function Rodape() {
  return (
    <footer className="border-t border-papel/10 pb-28 pt-10 lg:pb-10">
      <div className="mx-auto flex max-w-[1500px] flex-col gap-4 px-5 text-sm text-nevoa md:flex-row md:items-center md:justify-between md:px-10">
        <p>
          © {new Date().getFullYear()} {perfil.nome}
          {perfil.nomeArtistico && <> · {perfil.nomeArtistico}</>} · São Paulo – SP
        </p>
        <a href="#inicio" className="rotulo sublinha self-start pb-1 hover:text-papel md:self-auto">Voltar ao topo ↑</a>
      </div>
    </footer>
  )
}
