'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useState, useMemo } from 'react'

interface DJ {
  id: number
  name: string
  genres: string
  rate: number
  rating: number
  img: string
}

interface SearchParams {
  date: string
  location: string
  genre: string
}

interface StepProps {
  num: string | number
  title: string
  desc: string
}

interface DJCardProps {
  dj: DJ
}

const featuredDJs: DJ[] = [
  { id: 1, name: 'DJ Uncle K', genres: 'Amapiano, Sgija', rate: 150, rating: 4.9, img: 'https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=500' },
  { id: 2, name: 'DJ Kabza Jr', genres: 'Private School', rate: 200, rating: 4.8, img: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=500' },
  { id: 3, name: 'Queen Waffles', genres: 'Amapiano', rate: 250, rating: 5.0, img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500' },
]

const AVAILABLE_GENRES = ['Amapiano', 'Sgija', 'Private School', 'Gqom', 'House', 'Techno']

export default function Home() {
  const [searchParams, setSearchParams] = useState<SearchParams>({
    date: '',
    location: 'Kigali',
    genre: '',
  })

  const filteredDJs = useMemo(() => {
    return featuredDJs.filter(dj => {
      if (searchParams.genre && !dj.genres.includes(searchParams.genre)) {
        return false
      }
      return true
    })
  }, [searchParams])

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // Here you would typically navigate to results page
    console.log('Searching with params:', searchParams)
  }

  return (
    <main className="bg-[#0D0D0D] text-white min-h-screen">
      <NavBar />
      
      {/* Hero */}
      <section className="px-6 py-20 md:py-32 text-center max-w-5xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
          Book Top <span className="text-[#D4AF37]">Amapiano DJs</span> in Kigali
        </h1>
        <p className="text-gray-400 text-lg mb-10">From Private School to Sgija. Find your vibe, book in 2 mins.</p>
        <SearchBar searchParams={searchParams} setSearchParams={setSearchParams} onSubmit={handleSearch} />
      </section>

      {/* Featured DJs */}
      <section className="px-6 py-16 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-8">
          {searchParams.genre ? `${searchParams.genre} DJs` : 'Featured DJs This Week'}
        </h2>
        {filteredDJs.length > 0 ? (
          <div className="grid md:grid-cols-3 gap-6">
            {filteredDJs.map(dj => <DJCard key={dj.id} dj={dj} />)}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">No DJs found for "{searchParams.genre}". Try another genre!</p>
          </div>
        )}
      </section>

      {/* How it works */}
      <section className="px-6 py-16 bg-[#1A1A1A]">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12">Bikorwa Gute? (How it works)</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Step num="1" title="Shakisha" desc="Hitamo genre, itariki, na location"/>
            <Step num="2" title="Book" desc="Ishyura deposit via MoMo wemeze booking"/>
            <Step num="3" title="Dance" desc="DJ aza, mucye umuziki"/>
          </div>
        </div>
      </section>
    </main>
  )
}

function NavBar(): JSX.Element {
  return (
    <nav className="px-6 py-4 flex justify-between items-center border-b border-gray-800">
      <Link href="/" className="text-2xl font-black hover:opacity-80 transition">
        <span className="text-[#D4AF37]">Yanos</span>Book
      </Link>
      <div className="flex gap-4">
        <Link href="/login" className="px-4 py-2 hover:text-[#D4AF37] transition">
          Login
        </Link>
        <Link 
          href="/become-dj" 
          className="px-4 py-2 bg-[#8B5CF6] rounded-lg font-bold hover:bg-[#7C3AED] transition"
        >
          Become a DJ
        </Link>
      </div>
    </nav>
  )
}

interface SearchBarProps {
  searchParams: SearchParams
  setSearchParams: (params: SearchParams) => void
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void
}

function SearchBar({ searchParams, setSearchParams, onSubmit }: SearchBarProps): JSX.Element {
  return (
    <form onSubmit={onSubmit} className="bg-[#1A1A1A] p-2 rounded-xl flex flex-col md:flex-row gap-2 max-w-3xl mx-auto">
      <input 
        type="date"
        value={searchParams.date}
        onChange={(e) => setSearchParams({ ...searchParams, date: e.target.value })}
        className="bg-transparent p-3 flex-1 outline-none focus:ring-2 focus:ring-[#D4AF37] rounded transition"
        placeholder="Itariki (Date)"
        aria-label="Date"
      />
      <input 
        type="text"
        value={searchParams.location}
        onChange={(e) => setSearchParams({ ...searchParams, location: e.target.value })}
        className="bg-transparent p-3 flex-1 outline-none focus:ring-2 focus:ring-[#D4AF37] rounded transition"
        placeholder="Location"
        aria-label="Location"
      />
      <select 
        value={searchParams.genre}
        onChange={(e) => setSearchParams({ ...searchParams, genre: e.target.value })}
        className="bg-transparent p-3 flex-1 outline-none focus:ring-2 focus:ring-[#D4AF37] rounded transition"
        aria-label="Genre"
      >
        <option value="">All Genres</option>
        {AVAILABLE_GENRES.map(genre => (
          <option key={genre} value={genre}>{genre}</option>
        ))}
      </select>
      <button 
        type="submit"
        className="bg-[#D4AF37] text-black px-6 py-3 rounded-lg font-bold hover:bg-[#E5C158] transition"
        aria-label="Search DJs"
      >
        Shakisha
      </button>
    </form>
  )
}

function DJCard({ dj }: DJCardProps): JSX.Element {
  const [imageError, setImageError] = useState(false)

  return (
    <Link 
      href={`/dj/${dj.id}`} 
      className="bg-[#1A1A1A] rounded-xl overflow-hidden hover:scale-[1.02] transition-transform block"
    >
      <div className="relative h-64 w-full bg-[#2A2A2A]">
        {!imageError ? (
          <Image
            src={dj.img}
            alt={`${dj.name} - DJ Profile`}
            fill
            className="object-cover"
            onError={() => setImageError(true)}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-700">
            <span className="text-gray-400">Image unavailable</span>
          </div>
        )}
      </div>
      <div className="p-5">
        <h3 className="text-xl font-bold hover:text-[#D4AF37] transition">{dj.name}</h3>
        <p className="text-gray-400 text-sm mt-1">{dj.genres}</p>
        <div className="flex justify-between items-center mt-4">
          <span className="text-sm flex items-center gap-1" aria-label={`Rating: ${dj.rating} stars`}>
            <span className="text-[#D4AF37]">★</span> {dj.rating}
          </span>
          <span className="text-[#D4AF37] font-bold">From ${dj.rate}/hr</span>
        </div>
      </div>
    </Link>
  )
}

function Step({ num, title, desc }: StepProps): JSX.Element {
  return (
    <div>
      <div 
        className="w-12 h-12 rounded-full bg-[#8B5CF6] flex items-center justify-center text-xl font-black mx-auto mb-4"
        aria-hidden="true"
      >
        {num}
      </div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-400">{desc}</p>
    </div>
  )
}
