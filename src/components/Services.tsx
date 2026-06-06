interface ServiceCardProps {
  icon: string
  title: string
  description: string
}

function ServiceCard({ icon, title, description }: ServiceCardProps): JSX.Element {
  return (
    <div className="bg-white border border-slate-100 rounded-2xl p-8 hover:border-blue-100 hover:shadow-sm transition-all duration-200">
      <div className="text-3xl mb-5">{icon}</div>
      <h3 className="text-lg font-semibold text-slate-900 mb-3">{title}</h3>
      <p className="text-slate-500 leading-relaxed text-sm">{description}</p>
    </div>
  )
}

export default function Services(): JSX.Element {
  return (
    <section id="services" className="bg-slate-50 py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">Ce que je fais</h2>
          <p className="mt-3 text-slate-500 text-lg">Trois offres, un objectif : vous livrer de la valeur vite.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ServiceCard
            icon="⚡"
            title="MVP Digital"
            description="Vous avez une idée de produit ? Je la construis. Front Lovable, back Supabase, déployé en quelques jours. Pas de specs interminables, pas de dev agency : un produit fonctionnel que vos utilisateurs peuvent tester tout de suite."
          />
          <ServiceCard
            icon="🤖"
            title="Automatisation IA"
            description="Make, n8n, API Claude — je connecte vos outils et j'injecte de l'intelligence là où c'est utile. Zéro ressaisie, zéro erreur, vos équipes se concentrent sur ce qui compte."
          />
          <ServiceCard
            icon="🧭"
            title="Conseil Produit"
            description="Cadrage d'idée, choix de stack, priorisation features. Profil école de commerce + terrain : je parle produit ET technique. Vous prenez les bonnes décisions dès le départ."
          />
        </div>
      </div>
    </section>
  )
}
