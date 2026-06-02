export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <div className="bg-[#1a3a2a] text-white py-14 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">About</h1>
          <p className="text-white/70">The coalition behind the Forests &amp; Finance database.</p>
        </div>
      </div>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8 text-gray-700 leading-relaxed">
        <p className="text-xl text-[#1a3a2a] font-medium">
          The Forests &amp; Finance Coalition is a group of civil society organisations that research and campaign on the financial links to tropical deforestation.
        </p>
        <p>
          Our database tracks lending, underwriting, and investment flows from over 300 financial institutions to more than 350 companies operating in forest-risk sectors including soy, palm oil, cattle, timber, pulp and paper, rubber, and mining.
        </p>
        <p>
          We publish our findings to hold financial institutions accountable and to equip journalists, researchers, civil society organisations, and policymakers with the evidence they need to drive change.
        </p>
        <h2 className="text-2xl font-bold text-[#1a3a2a] mt-10">Coalition members</h2>
        <ul className="list-disc list-inside space-y-2">
          {['Rainforest Action Network', 'Global Witness', 'Profundo', 'Banktrack', 'Friends of the Earth International', 'Rainforest Foundation Norway'].map(m => (
            <li key={m}>{m}</li>
          ))}
        </ul>
        <h2 className="text-2xl font-bold text-[#1a3a2a] mt-10">Methodology</h2>
        <p>
          Our data is drawn from public filings, Bloomberg financial data, and company disclosures. Financial flows are attributed to forest-risk sectors using revenue share and operational footprint data. Full methodology is available on the Downloads page.
        </p>
      </div>
    </div>
  )
}
