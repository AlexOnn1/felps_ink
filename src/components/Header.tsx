export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-obsidian">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
        <a href="#topo" className="font-display text-2xl leading-none font-extrabold tracking-[-0.02em] uppercase">
          FELPS INK
        </a>
        <nav aria-label="Principal" className="flex items-center gap-6 text-sm">
          <a href="#galeria" className="hidden text-muted hover:text-paper sm:inline">Galeria</a>
          <a href="#processo" className="hidden text-muted hover:text-paper sm:inline">Processo</a>
          <a href="#cuidados" className="hidden text-muted hover:text-paper md:inline">Cuidados</a>
          <a
            href="#orcamento"
            className="border-b border-crimson pb-0.5 font-medium text-paper"
          >
            Orçamento
          </a>
        </nav>
      </div>
    </header>
  )
}
