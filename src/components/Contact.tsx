export default function Contact(): JSX.Element {
  return (
    <section id="contact" className="bg-slate-900 py-28 px-6">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
          Un projet en tête ?
        </h2>
        <p className="text-slate-400 text-lg leading-relaxed mb-10">
          Décrivez-moi votre idée en deux phrases. Je vous réponds sous 24h avec une première réflexion — sans engagement.
        </p>
        <a
          href="mailto:contact@patricklegrand.com"
          className="inline-flex items-center px-8 py-4 bg-white text-slate-900 font-semibold rounded-xl hover:bg-slate-100 transition-colors duration-200 text-base shadow-lg"
        >
          Envoyer un email
        </a>
      </div>
    </section>
  )
}
