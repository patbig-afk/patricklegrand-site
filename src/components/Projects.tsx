interface StackBadgeProps {
  label: string
}

function StackBadge({ label }: StackBadgeProps): JSX.Element {
  return (
    <span className="inline-flex items-center px-2.5 py-1 bg-slate-100 border border-slate-200 rounded-full text-xs font-medium text-slate-600">
      {label}
    </span>
  )
}

interface ProjectCardProps {
  tag: string
  title: string
  problem: string
  solution: string
  stack: string[]
  result: string
}

function ProjectCard({ tag, title, problem, solution, stack, result }: ProjectCardProps): JSX.Element {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 flex flex-col gap-6">
      <div>
        <span className="inline-flex items-center px-3 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded-full border border-blue-100">
          {tag}
        </span>
        <h3 className="mt-4 text-xl font-bold text-slate-900">{title}</h3>
      </div>

      <div className="space-y-4">
        <div>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Problème</p>
          <p className="text-slate-600 text-sm leading-relaxed">{problem}</p>
        </div>
        <div>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Solution</p>
          <p className="text-slate-600 text-sm leading-relaxed">{solution}</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {stack.map((item) => (
          <StackBadge key={item} label={item} />
        ))}
      </div>

      <div className="pt-2 border-t border-slate-100">
        <p className="text-sm font-semibold text-slate-700">{result}</p>
      </div>
    </div>
  )
}

export default function Projects(): JSX.Element {
  return (
    <section id="projets" className="bg-white py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">Projets récents</h2>
          <p className="mt-3 text-slate-500 text-lg">Des cas concrets, des résultats mesurables.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <ProjectCard
            tag="Automatisation métier"
            title="Paysagiste francilien"
            problem="Un paysagiste gérait 100% de son cycle client manuellement — devis sur papier, relances oubliées, PV d'intervention perdus, facturation en retard."
            solution="Pipeline automatisé de bout en bout. Airtable comme base centrale, Make orchestre les étapes : génération de devis PDF, envoi automatique, PV signé, synchronisation Pennylane."
            stack={['Airtable', 'Make', 'Pennylane', 'Google Workspace']}
            result="~3h/semaine récupérées · Zéro erreur de facturation"
          />
          <ProjectCard
            tag="SaaS"
            title="VisitePlanner"
            problem="Les agents immobiliers passent des heures à organiser leurs tournées de visites manuellement."
            solution="SaaS de planification et d'optimisation de tournées. Sélection des biens, créneaux automatiques, confirmations envoyées, route optimisée."
            stack={['Lovable', 'Supabase', 'TanStack']}
            result="Prototype fonctionnel · En cours de développement"
          />
          <ProjectCard
            tag="Automatisation IA"
            title="Veille Techno — Second Cerveau"
            problem="Rester à jour sur l'IA sans y passer 10h/semaine — podcasts, articles, tendances — c'est un job à plein temps."
            solution="Pipeline automatisé : scraping RSS → transcription Whisper → filtrage LLM → rapport PDF hebdomadaire. Une API RAG déployée sur Cloud Run pour interroger toute la base de connaissances."
            stack={['Python', 'Whisper', 'OpenAI', 'ChromaDB', 'Cloud Run']}
            result="Veille hebdomadaire automatisée · Pipeline complet en local"
          />
        </div>
      </div>
    </section>
  )
}
