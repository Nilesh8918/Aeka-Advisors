
import { Link } from 'react-router-dom'

export default function Landing() {
  return (
    <div className="max-w-7xl mx-auto px-10 py-20">
      {/* HERO / AD SECTION */}
      <section className="text-center mb-20">
        <h1 className="text-6xl font-extrabold mb-6">
          Creative Showcase
        </h1>
        <p className="text-xl text-slate-300 mb-8">
          A professional platform for artists to showcase memories, artwork, and creativity.
        </p>
        <div className="flex justify-center gap-6">
          <Link to="/signup" className="px-8 py-3 bg-gradient-to-r from-pink-500 to-purple-600 rounded-xl font-semibold">
            Get Started
          </Link>
          <Link to="/login" className="px-8 py-3 bg-white/10 rounded-xl">
            Login
          </Link>
        </div>
      </section>

      {/* FEATURE ADVERTISEMENT */}
      <section className="grid md:grid-cols-3 gap-8 mb-20 text-center">
        <div className="bg-slate-900 p-6 rounded-xl">
          <h3 className="text-xl font-bold mb-2">🎨 Upload Art</h3>
          <p className="text-slate-400">Upload images securely using Cloudinary.</p>
        </div>
        <div className="bg-slate-900 p-6 rounded-xl">
          <h3 className="text-xl font-bold mb-2">🌍 Public Profiles</h3>
          <p className="text-slate-400">Share your public gallery with anyone.</p>
        </div>
        <div className="bg-slate-900 p-6 rounded-xl">
          <h3 className="text-xl font-bold mb-2">🔐 Secure Access</h3>
          <p className="text-slate-400">Only logged-in users can manage dashboards.</p>
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section>
        <h2 className="text-3xl font-bold mb-6 text-center">Community Highlights</h2>
        <div className="columns-2 md:columns-3 lg:columns-4 gap-6 space-y-6">
          {Array.from({ length: 12 }).map((_, i) => (
            <img
              key={i}
              src={`https://picsum.photos/500/7${i}`}
              className="rounded-xl shadow-xl"
            />
          ))}
        </div>
      </section>
    </div>
  )
}
