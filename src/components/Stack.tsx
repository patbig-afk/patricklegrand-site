const tools = [
  'Lovable',
  'Claude Code',
  'Make',
  'n8n',
  'Supabase',
  'Airtable',
  'Anthropic API',
]

export default function Stack(): JSX.Element {
  return (
    <section id="stack" className="bg-slate-50 py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-10">
          Mon terrain de jeu
        </h2>
        <div className="flex flex-wrap gap-3">
          {tools.map((tool) => (
            <span
              key={tool}
              className="inline-flex items-center px-5 py-2.5 bg-white border border-slate-200 rounded-full text-sm font-medium text-slate-700 hover:border-blue-200 hover:text-blue-700 transition-colors duration-200"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
