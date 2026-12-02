/* Cabeçalho editorial das seções: número + rótulo + título grande. */
export default function CabecalhoSecao({ numero, rotulo, titulo, children, id }) {
  return (
    <header className="mb-12 grid gap-6 md:mb-20 md:grid-cols-12 md:items-end">
      <div className="md:col-span-7" data-revelar>
        <p className="rotulo flex items-center gap-4 text-nevoa">
          <span className="text-luz">{String(numero).padStart(2, '0')}</span>
          <span className="h-px w-10 bg-papel/25" aria-hidden="true" />
          {rotulo}
        </p>
        <h2 id={id} className="mt-5 font-serif text-[clamp(2.75rem,8vw,6.5rem)] leading-[0.92] tracking-[-0.01em]">
          {titulo}
        </h2>
      </div>
      {children && (
        <div className="text-sm leading-relaxed text-nevoa md:col-span-4 md:col-start-9" data-revelar style={{ '--atraso': '120ms' }}>
          {children}
        </div>
      )}
    </header>
  )
}
