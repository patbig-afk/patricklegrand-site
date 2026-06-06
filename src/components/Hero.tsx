export default function Hero(): JSX.Element {
  return (
    <section className="bg-white pt-24 pb-28 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-50 border border-blue-100 rounded-full text-blue-700 text-sm font-medium mb-8">
          Product Builder · AI Automation
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight tracking-tight mb-6">
          Je transforme vos idées en produits qui tournent.
        </h1>

        <p className="text-lg sm:text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed mb-10">
          Product builder & automatisation IA pour entrepreneurs et PME — du MVP au workflow automatisé, livré vite, sans friction.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="mailto:contact@patricklegrand.com"
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition-colors duration-200 text-base shadow-sm"
          >
            Parlons de votre projet
          </a>
          <a
            href="#projets"
            className="inline-flex items-center text-slate-600 hover:text-slate-900 font-medium text-base transition-colors duration-200 group"
          >
            Voir les projets
            <span className="ml-1 group-hover:translate-y-0.5 transition-transform duration-200 inline-block">↓</span>
          </a>
        </div>
      </div>
    </section>
  )
}
