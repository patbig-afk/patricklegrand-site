export default function Nav(): JSX.Element {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="text-slate-900 font-semibold text-lg tracking-tight hover:text-blue-600 transition-colors duration-200">
          Patrick Le Grand
        </a>

        <nav className="hidden md:flex items-center gap-8">
          <a href="#services" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors duration-200">
            Services
          </a>
          <a href="#projets" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors duration-200">
            Projets
          </a>
          <a href="#a-propos" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors duration-200">
            À propos
          </a>
          <a
            href="mailto:contact@patricklegrand.com"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200"
          >
            Parlons-en
          </a>
        </nav>

        <a
          href="mailto:contact@patricklegrand.com"
          className="md:hidden inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200"
        >
          Parlons-en
        </a>
      </div>
    </header>
  )
}
