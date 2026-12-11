export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-obsidian">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
        <a href="#topo" className="flex min-h-11 items-center font-display text-2xl leading-none font-extrabold tracking-[-0.02em] uppercase">
          FELPS INK
        </a>
        <nav aria-label="Principal" className="label flex items-center gap-5 sm:gap-6">
          <a href="#galeria" className="flex min-h-11 items-center text-muted hover:text-paper">Galeria</a>
          <a href="#processo" className="hidden min-h-11 items-center text-muted hover:text-paper sm:flex">Processo</a>
          <a href="#cuidados" className="hidden min-h-11 items-center text-muted hover:text-paper md:flex">Cuidados</a>
          <a href="#orcamento" className="flex min-h-11 items-center font-medium text-paper">
            <span className="border-b border-crimson pb-0.5">Orçamento</span>
          </a>
        </nav>
      </div>
      <span aria-hidden className="scroll-progress" />
    </header>
  )
}
