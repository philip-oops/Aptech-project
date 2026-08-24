const insights = [
  {
    title: 'Suspension Design',
    icon: '🌉',
    desc: 'Uses main cables strung across towers to support vertical suspender cables holding the deck. Ideal for long-distance spans.'
  },
  {
    title: 'Arch Mechanics',
    icon: '🏛️',
    desc: 'Transfers structural weight into lateral thrust toward abutments at both sides, creating immense durability over rivers and valleys.'
  },
  {
    title: 'Cable-Stayed Tech',
    icon: '🗼',
    desc: 'Cables run directly from pylon towers down to the deck without a main cable loop, allowing light and cost-effective designs.'
  }
];

export default function EngineeringInsights() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16 border-t border-slate-800">
      <div className="text-center max-w-xl mx-auto mb-12">
        <h2 className="text-2xl font-extrabold text-white mb-2">Engineering Insights</h2>
        <p className="text-slate-400 text-xs">Understanding structural mechanics behind global landmarks.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {insights.map((item) => (
          <div key={item.title} className="bg-slate-900/50 border border-slate-800/80 p-6 rounded-2xl">
            <span className="text-3xl mb-4 block">{item.icon}</span>
            <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
            <p className="text-slate-400 text-xs leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}