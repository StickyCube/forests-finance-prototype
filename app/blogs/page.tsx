import { Suspense } from 'react'
import BlogsClient from './BlogsClient'

export default function BlogsPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-[#1a3a2a] text-white py-14 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-barlow font-extrabold uppercase leading-none mb-2" style={{ fontSize: 'clamp(60px, 7vw, 80px)' }}>Research &amp; Publications</h1>
          <p className="text-white/70">Analysis, investigations and campaign updates from the coalition.</p>
        </div>
      </div>
      <Suspense>
        <BlogsClient />
      </Suspense>
    </div>
  )
}
