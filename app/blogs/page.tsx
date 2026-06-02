import { Suspense } from 'react'
import BlogsClient from './BlogsClient'

export const metadata = {
  title: 'Insights | Forests & Finance',
}

export default function BlogsPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-[#1a3a2a] text-white py-14 px-4">
        <div className="max-w-7xl mx-auto">
          <h1
            className="font-extrabold uppercase leading-none mb-2"
            style={{ fontFamily: 'var(--font-barlow)', fontSize: 'clamp(60px, 7vw, 80px)' }}
          >
            INSIGHTS
          </h1>
          <p className="text-white/70">Analysis, investigations and campaign updates from the coalition.</p>
        </div>
      </div>
      <Suspense>
        <BlogsClient />
      </Suspense>
    </div>
  )
}
