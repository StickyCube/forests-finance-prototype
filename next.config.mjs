/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'www.ran.org' },
      { protocol: 'https', hostname: 'tuk.or.id' },
      { protocol: 'https', hostname: 'www.profundo.nl' },
      { protocol: 'https', hostname: 'amazonwatch.org' },
      { protocol: 'https', hostname: 'milieudefensie.nl' },
      { protocol: 'https', hostname: 'cedcameroun.org' },
      { protocol: 'https', hostname: 'reporterbrasil.org.br' },
      { protocol: 'https', hostname: 'observatoriodamineracao.com.br' },
      { protocol: 'https', hostname: 'www.banktrack.org' },
      { protocol: 'https', hostname: 'www.salam.org.my' },
      { protocol: 'https', hostname: 'foe.org' },
      { protocol: 'https', hostname: 'picsum.photos' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
}

export default nextConfig
