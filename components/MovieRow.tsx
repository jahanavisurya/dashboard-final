'use client'
import Link from 'next/link'
import Image from 'next/image'

interface Movie { id: string; title: string; image: string; description?: string }
interface MovieRowProps { movies: Movie[]; categoryTitle: string }

export default function MovieRow({ movies, categoryTitle }: MovieRowProps) {
  return (
    <section className="space-y-3">
      <h2 className="text-xl font-semibold">{categoryTitle}</h2>
      <div className="flex space-x-3 overflow-x-auto pb-4">
        {movies.map((m) => (
          <Link href={`/movie/${m.id}`} key={m.id} className="min-w-[140px] block">
            <div className="relative h-44 w-32 rounded overflow-hidden">
              <Image src={m.image} alt={m.title} fill style={{objectFit:"cover"}}/>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
