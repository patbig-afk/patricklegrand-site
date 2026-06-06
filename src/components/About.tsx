export default function About(): JSX.Element {
  return (
    <section id="a-propos" className="bg-white py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-8">
              À propos
            </h2>
            <div className="space-y-5 text-slate-600 leading-relaxed">
              <p>
                Profil atypique — école de commerce, TDAH, ISTP. Analytique et pragmatique : je vais droit au but, je construis ce qui marche.
              </p>
              <p>
                Après des années à identifier des opportunités produit sans pouvoir les concrétiser faute de ressources techniques, j'ai appris à builder. Lovable, Claude Code, Make — aujourd'hui je construis seul ce qu'une équipe de 3 aurait mis 3 mois à livrer.
              </p>
              <p>
                Je travaille avec des entrepreneurs qui ont une idée claire et peu de temps, et des PME qui veulent automatiser sans recruter une équipe tech.
              </p>
            </div>
            <div className="mt-10">
              <a
                href="mailto:contact@patricklegrand.com"
                className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition-colors duration-200 text-base"
              >
                Me contacter
              </a>
            </div>
          </div>

          <div className="hidden lg:flex items-center justify-center">
            <div className="relative w-72 h-72">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-slate-100 rounded-3xl rotate-6" />
              <div className="absolute inset-0 bg-gradient-to-tr from-slate-100 to-blue-50 rounded-3xl -rotate-3" />
              <div className="absolute inset-4 bg-white rounded-2xl shadow-sm flex flex-col items-center justify-center gap-4 p-6">
                <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white text-2xl font-bold">
                  PL
                </div>
                <div className="text-center">
                  <p className="font-semibold text-slate-900">Patrick Le Grand</p>
                  <p className="text-sm text-slate-500 mt-1">Product Builder · IA</p>
                </div>
                <div className="flex gap-2 flex-wrap justify-center">
                  <span className="text-xs px-2 py-1 bg-blue-50 text-blue-700 rounded-full border border-blue-100">ISTP</span>
                  <span className="text-xs px-2 py-1 bg-slate-50 text-slate-600 rounded-full border border-slate-200">Builder</span>
                  <span className="text-xs px-2 py-1 bg-blue-50 text-blue-700 rounded-full border border-blue-100">Pragmatique</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
