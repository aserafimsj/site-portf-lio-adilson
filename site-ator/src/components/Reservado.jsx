/* Espaço reservado elegante para material ainda não enviado.
   Sempre identificado como tal — nunca simula um trabalho real. */
export default function Reservado({ titulo, detalhe, proporcao, className = '', children }) {
  return (
    <div
      className={'reservado grid place-items-center text-center ' + className}
      style={proporcao ? { aspectRatio: proporcao } : undefined}
      role="img"
      aria-label={`Espaço reservado: ${titulo}${detalhe ? ` (${detalhe})` : ''}`}
    >
      <span className="reservado__marcas absolute inset-0" aria-hidden="true"><i /></span>
      <div className="relative px-6" aria-hidden="true">
        {children}
        <p className="rotulo text-luz/90">Espaço reservado</p>
        <p className="mt-2 font-serif text-2xl leading-tight text-papel/85">{titulo}</p>
        {detalhe && <p className="mt-2 text-xs text-nevoa/70">{detalhe}</p>}
      </div>
    </div>
  )
}
