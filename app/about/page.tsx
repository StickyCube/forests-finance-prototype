import Image from 'next/image'
import Link from 'next/link'

const members = [
  {
    name: 'Rainforest Action Network',
    logo: 'https://www.ran.org/wp-content/uploads/2019/10/ran-logo.png',
    url: 'https://ran.org',
    description:
      'Rainforest Action Network (RAN) preserves forests, protects the climate and upholds human rights by challenging corporate power and systemic injustice through frontline partnerships and strategic campaigns. RAN is primarily responsible for international campaigning and media outreach, website maintenance and expansion and building a grassroots network of local CSOs in tropical forest countries.',
  },
  {
    name: 'TuK Indonesia',
    logo: 'https://tuk.or.id/wp-content/uploads/2020/01/tuk-logo.png',
    url: 'https://tuk.or.id',
    description:
      'TuK Indonesia is an Indonesian CSO working for the respect, protection and fulfilment of human rights and social justice by the state and non-state actors in the fields of policies, programmes and activities of agribusiness and natural resources management. TuK Indonesia works on campaigning and lobbying in Indonesia, developing case studies and capacity building and mobilisation of Indonesian CSOs.',
  },
  {
    name: 'Profundo',
    logo: 'https://www.profundo.nl/images/logo.png',
    url: 'https://profundo.nl',
    description:
      "Profundo's objective is to provide policy, economic, financial and legal research with a high social relevance, supporting the transition to a sustainable economy and increasing social justice at a global level. Profundo is primarily responsible for the research carried out in Forests & Finance. This includes financial flows research, financial institution policy assessments, and report writing.",
  },
  {
    name: 'Amazon Watch',
    logo: 'https://amazonwatch.org/assets/images/amazon-watch-logo.png',
    url: 'https://amazonwatch.org',
    description:
      'Amazon Watch is a nonprofit organization founded to protect the rainforest and advance the rights of Indigenous peoples in the Amazon Basin. It partners with Indigenous and environmental organizations in campaigns for human rights, corporate accountability and the preservation of the Amazon\'s ecological systems. Amazon Watch works with the Forests & Finance Coalition on collaborating with Indigenous organizations in Brazil, reaching out to the media in the US, as well as campaigning, lobbying and engaging with financial institutions in the US.',
  },
  {
    name: 'Milieudefensie',
    logo: 'https://milieudefensie.nl/img/logos/milieudefensie-logo.svg',
    url: 'https://milieudefensie.nl',
    description:
      'Milieudefensie (Friends of the Earth Netherlands) campaigns for a liveable world for everyone, now and in the future, from the Netherlands. Their natural resources work is guided by the principles of environmental justice, working closely with indigenous, fishing, farming and other local communities and advocating for improved policies and laws. SAM works with the Forests & Finance Coalition on reaching out to the financial sector, government bodies, media and CSOs in Malaysia.',
  },
  {
    name: 'CED Cameroon',
    logo: 'https://cedcameroun.org/wp-content/uploads/2019/06/logo-ced.png',
    url: 'https://cedcameroun.org',
    description:
      "CED (Centre pour l'Environnement et le Développement) emerged out of concerns about the forest management crisis experienced in Cameroon during the early 1990s. Its scope of intervention has gradually expanded to include issues related to the extractive industries (oil, mining), perceived as threats to the rights of populations and the environment. CED has developed expertise in environmental advocacy, mainly in Cameroon and Central Africa, with a focus on the rights of local and indigenous communities.",
  },
  {
    name: 'Repórter Brasil',
    logo: 'https://reporterbrasil.org.br/wp-content/uploads/2019/10/logo-reporter-brasil.png',
    url: 'https://reporterbrasil.org.br',
    description:
      'Repórter Brasil is a Brazilian CSO which aims to identify and make public situations that hurt labour rights and cause socio-environmental damage in Brazil with a view to mobilizing social, political and economic leaders to build a more just, equal and democratic society that respects human rights. Repórter Brasil works with the Forests & Finance Coalition on campaigning and lobbying in Brazil, developing case studies and capacity building and mobilisation of Brazilian CSOs.',
  },
  {
    name: 'Observatório da Mineração',
    logo: 'https://observatoriodamineracao.com.br/wp-content/uploads/2021/05/logo-observatorio-da-mineracao.png',
    url: 'https://observatoriodamineracao.com.br',
    description:
      'Observatório da Mineração monitors and reports on the impacts of mining in Brazil, with a focus on environmental damage, human rights violations, and the role of financial institutions in funding extractive industries.',
  },
  {
    name: 'BankTrack',
    logo: 'https://www.banktrack.org/images/logo.png',
    url: 'https://banktrack.org',
    description:
      'BankTrack is the international tracking, campaigning and CSO support organisation targeting private sector commercial banks and the activities they finance. BankTrack works with the Forests & Finance Coalition on reaching out to international CSOs, the financial sector and media worldwide. BankTrack also plays a role in engagement with banks and capacity building in tropical forest countries.',
  },
  {
    name: 'Sahabat Alam Malaysia',
    logo: 'https://www.salam.org.my/images/logo.png',
    url: 'https://salam.org.my',
    description:
      'Sahabat Alam Malaysia (SAM) — Friends of the Earth Malaysia — is a membership-based NGO working to protect the environment and the rights of local and indigenous communities. SAM works with the Forests & Finance Coalition on reaching out to the financial sector, government bodies, media and CSOs in Malaysia. SAM also works on finance-campaign capacity building with local CSOs.',
  },
  {
    name: 'Friends of the Earth US',
    logo: 'https://foe.org/wp-content/uploads/2019/01/foe-logo.png',
    url: 'https://foe.org',
    description:
      'Friends of the Earth US defends the environment and champions a healthy and just world through public policy advocacy, corporate campaigning, strategic litigation and grassroots mobilization. FoE US defends and protects forests, lands and human rights by pushing for change at the largest financial institutions in the U.S. As part of efforts on forests & finance, it co-manages DeforestationFreeFunds.org.',
  },
]

function MemberCard({ member }: { member: typeof members[0] }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 flex flex-col gap-4 shadow-sm">
      {/* Logo */}
      <div className="h-16 w-full flex items-center">
        <div className="relative h-12 w-40">
          <Image
            src={member.logo}
            alt={`${member.name} logo`}
            fill
            className="object-contain object-left"
            unoptimized
            onError={undefined}
          />
        </div>
      </div>
      <h3 className="font-bold text-[#1a3a2a] text-base leading-snug">{member.name}</h3>
      <p className="text-gray-600 text-sm leading-relaxed flex-1">{member.description}</p>
      <a
        href={member.url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm font-semibold text-[#3B6D11] hover:underline mt-auto"
      >
        Learn More →
      </a>
    </div>
  )
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-[#1a3a2a] text-white py-16 px-6 lg:px-20">
        <h1
          className="font-extrabold uppercase leading-none mb-8"
          style={{ fontFamily: 'var(--font-barlow)', fontSize: 'clamp(52px, 7vw, 100px)' }}
        >
          ABOUT US
        </h1>
        <p className="text-white/80 text-lg leading-relaxed max-w-4xl">
          Forests &amp; Finance is an initiative by a coalition of campaign and research organisations
          including Rainforest Action Network, TuK Indonesia, Profundo, Amazon Watch, Milieudefensie,
          CED Cameroon, Repórter Brasil, Observatório da Mineração, BankTrack, Sahabat Alam Malaysia
          and Friends of the Earth US. Collectively we seek to prevent financial institutions from
          facilitating environmental and social abuses common in forest risk commodities. We seek to
          achieve this through improved financial sector transparency, policies, systems and regulations.
          The content of the website is updated on a regular basis. Below is a description of the main
          roles of each organization in the Forests &amp; Finance Coalition.
        </p>
      </section>

      {/* Coalition members */}
      <section className="px-6 lg:px-20 py-16">
        <h2
          className="text-[#1a3a2a] mb-10"
          style={{ fontFamily: 'var(--font-barlow)', fontWeight: 800, fontSize: 'clamp(28px, 3.5vw, 48px)', textTransform: 'uppercase' }}
        >
          A Coalition Seeking Change
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {members.map(m => <MemberCard key={m.name} member={m} />)}
        </div>
      </section>

      {/* CTA banner */}
      <section className="bg-[#1a3a2a] text-white px-6 lg:px-20 py-16">
        <h2
          className="font-extrabold uppercase text-white leading-tight mb-4"
          style={{ fontFamily: 'var(--font-barlow)', fontSize: 'clamp(28px, 4vw, 56px)' }}
        >
          WANT TO WORK WITH US?
        </h2>
        <p className="text-white/80 text-lg mb-8 max-w-xl">
          Have questions about the data, want to collaborate, or looking to connect with the coalition?
        </p>
        <Link
          href="/contact"
          className="inline-block bg-[#e87722] text-white font-bold px-6 py-3 rounded hover:bg-[#cf6a1a] transition-colors"
        >
          Contact Us
        </Link>
      </section>
    </div>
  )
}
