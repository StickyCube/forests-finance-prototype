const campaigns = [
  {
    title: 'STOP FINANCING FIRES!',
    description:
      'Banks and investors are funding the companies burning the Amazon, Cerrado and forests across Southeast Asia. Demand they cut ties with deforestation-linked companies now.',
  },
  {
    title: 'NO PROFITEERING ON HUNGER!',
    description:
      'Financial institutions are bankrolling agribusiness giants driving land grabs and food insecurity. It\'s time to hold them accountable.',
  },
  {
    title: 'DEFEND OUR FOOD, FORESTS, RIVERS, LIFE!',
    description:
      'Communities on the frontlines of deforestation are fighting back. Stand with them and demand finance that protects not destroys.',
  },
]

export default function CampaignsPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-[#111111] text-white py-16 px-6 lg:px-20">
        <h1
          className="font-barlow font-extrabold uppercase leading-none"
          style={{ fontSize: 'clamp(52px, 7vw, 100px)' }}
        >
          CAMPAIGNS
        </h1>
      </section>

      {/* Campaign cards */}
      <section className="max-w-4xl mx-auto px-6 lg:px-8 py-16 flex flex-col gap-8">
        {campaigns.map((c) => (
          <div
            key={c.title}
            className="border border-gray-200 rounded-xl p-10 flex flex-col gap-5 shadow-sm"
          >
            <h2
              className="font-barlow font-extrabold uppercase text-[#1a3a2a] leading-tight"
              style={{ fontSize: 'clamp(28px, 4vw, 48px)' }}
            >
              {c.title}
            </h2>
            <p className="text-gray-700 leading-relaxed text-[15px]">{c.description}</p>
            <div>
              <a
                href="/contact"
                className="inline-block bg-[#e87722] text-white font-bold px-6 py-3 rounded hover:bg-[#cf6a1a] transition-colors"
              >
                Take Action
              </a>
            </div>
          </div>
        ))}
      </section>
    </div>
  )
}
