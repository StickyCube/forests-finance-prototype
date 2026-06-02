import Image from 'next/image'

const campaigns = [
  {
    title: 'STOP FINANCING FIRES!',
    description: 'Banks and investors are funding the companies burning the Amazon, Cerrado and forests across Southeast Asia. Demand they cut ties with deforestation-linked companies now.',
    image: 'https://images.unsplash.com/photo-1544198365-f5d60b6d8190?w=800',
    imageAlt: 'Aerial view of deforestation and fires',
    signers: '47,382',
    label: 'CAMPAIGN',
  },
  {
    title: 'NO PROFITEERING ON HUNGER!',
    description: 'Financial institutions are bankrolling agribusiness giants driving land grabs and food insecurity. It\'s time to hold them accountable.',
    image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=800',
    imageAlt: 'Farming and agricultural land',
    signers: '23,891',
    label: 'CAMPAIGN',
  },
  {
    title: 'DEFEND OUR FOOD, FORESTS, RIVERS, LIFE!',
    description: 'Communities on the frontlines of deforestation are fighting back. Stand with them and demand finance that protects not destroys.',
    image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800',
    imageAlt: 'Forest river landscape',
    signers: '31,204',
    label: 'CAMPAIGN',
  },
]

export default function CampaignsPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-[#111111] text-white py-16 px-6 lg:px-20">
        <h1
          className="font-extrabold uppercase leading-none mb-6"
          style={{ fontFamily: 'var(--font-barlow)', fontSize: 'clamp(52px, 7vw, 100px)' }}
        >
          CAMPAIGNS
        </h1>
        <p className="text-white/80 text-lg leading-relaxed max-w-3xl">
          Finance is fuelling a crisis. Banks and investors continue to fund the companies burning forests, grabbing land, and violating the rights of Indigenous communities. Together we can change that.
        </p>
      </section>

      {/* Campaign sections */}
      {campaigns.map((c, i) => {
        const imageLeft = i % 2 === 0
        return (
          <div key={c.title} className="flex flex-col md:flex-row min-h-[400px]">
            {/* Image */}
            <div className={`relative w-full md:w-1/2 min-h-[260px] md:min-h-[400px] ${imageLeft ? 'md:order-1' : 'md:order-2'}`}>
              <Image
                src={c.image}
                alt={c.imageAlt}
                fill
                className="object-cover"
                unoptimized
              />
            </div>
            {/* Content */}
            <div className={`w-full md:w-1/2 bg-[#111111] text-white flex flex-col justify-center px-10 py-12 gap-5 ${imageLeft ? 'md:order-2' : 'md:order-1'}`}>
              <span className="text-xs font-bold uppercase tracking-widest text-[#e87722]">{c.label}</span>
              <h2
                className="font-extrabold uppercase leading-tight"
                style={{ fontFamily: 'var(--font-barlow)', fontSize: 'clamp(28px, 3.5vw, 48px)' }}
              >
                {c.title}
              </h2>
              <p className="text-white/80 text-base leading-relaxed">{c.description}</p>
              <p className="text-[#EAF3DE] text-sm font-medium">
                {c.signers} people have signed — add your name
              </p>
              <div>
                <a
                  href="/contact"
                  className="inline-block bg-[#e87722] text-white font-bold px-6 py-3 rounded hover:bg-[#cf6a1a] transition-colors"
                >
                  Take Action →
                </a>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
