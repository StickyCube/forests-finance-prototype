export default function SoftCommoditiesPage() {
  return (
    <div className="min-h-screen">
      <div className="bg-[#1a3a2a] text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <p className="text-[#EAF3DE] text-sm font-semibold uppercase tracking-widest mb-3">Context</p>
          <h1 className="font-barlow font-extrabold uppercase leading-none mb-4" style={{ fontSize: 'clamp(60px, 7vw, 80px)' }}>Soft Commodities</h1>
          <p className="text-white/70 max-w-2xl leading-relaxed">
            Soy, palm oil, cattle and timber are among the leading drivers of tropical deforestation. This page sets out the key dynamics in how these commodities are produced, traded and financed.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-10">
          <section>
            <h2 className="text-2xl font-bold text-[#1a3a2a] mb-4">Overview</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Agricultural expansion for soft commodities is responsible for a substantial share of global tropical deforestation. The four major soft commodities — soy, palm oil, beef cattle, and timber — are produced predominantly in tropical regions including the Amazon, Congo Basin, and forests of Southeast Asia.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Financial institutions in Europe, North America and Asia provide the capital that enables the expansion of these supply chains. Through loans, bond underwriting, share issuances and investment, banks and asset managers are directly connected to forest-risk activities, even when their own operations are far removed from the land.
            </p>
          </section>

          {/* Flourish embed placeholder 1 */}
          <section>
            <h2 className="text-xl font-bold text-[#1a3a2a] mb-3">Finance flows by commodity, 2016–2024</h2>
            <div className="bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg h-80 flex items-center justify-center text-gray-400 text-sm">
              Flourish chart embed placeholder
            </div>
          </section>

          {/* Flourish embed placeholder 2 */}
          <section>
            <h2 className="text-xl font-bold text-[#1a3a2a] mb-3">Top financiers by soft commodity exposure</h2>
            <div className="bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg h-80 flex items-center justify-center text-gray-400 text-sm">
              Flourish chart embed placeholder
            </div>
          </section>
        </div>

        {/* Key stats sidebar */}
        <aside>
          <div className="bg-[#EAF3DE] rounded-lg p-6 sticky top-24">
            <h3 className="font-bold text-[#1a3a2a] text-lg mb-5">Key Statistics</h3>
            <ul className="space-y-5">
              {[
                { stat: '$2.1 trillion', label: 'Finance to soft commodity companies since 2016' },
                { stat: '240+', label: 'Financial institutions tracked in this sector' },
                { stat: '180+', label: 'Soft commodity companies in the database' },
                { stat: '73%', label: 'Of finance concentrated in top 20 banks' },
              ].map(({ stat, label }) => (
                <li key={stat} className="border-b border-[#1a3a2a]/10 pb-4 last:border-0 last:pb-0">
                  <p className="text-2xl font-bold text-[#3B6D11]">{stat}</p>
                  <p className="text-sm text-gray-700 mt-0.5">{label}</p>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  )
}
