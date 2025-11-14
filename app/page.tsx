import Image from 'next/image'
import Link from 'next/link'
import MovieRow from '../components/MovieRow'
import { getMovies } from '../lib/dummyapi'

export default async function Home() {
  const movies = await getMovies()
  const hero = movies[0]

  return (
    <section className="space-y-8">
      {hero && (
        <div className="relative h-96 rounded overflow-hidden">
          <Image src={hero.image} alt={hero.title} fill priority style={{objectFit:"cover"}}/>
          <div className="absolute bottom-6 left-6 text-white max-w-md">
            <h1 className="text-4xl font-bold">{hero.title}</h1>
            <p className="mt-2">{hero.description}</p>
            <Link href={`/movie/${hero.id}`} className="inline-block mt-4 bg-white text-black px-4 py-2 rounded">View</Link>
          </div>
        </div>
      )}

      <MovieRow movies={movies.slice(0,10)} categoryTitle="Popular"/>
      <MovieRow movies={movies.slice(10,20)} categoryTitle="Trending"/>
      <MovieRow movies={movies.slice(20,30)} categoryTitle="Recommended"/>
    </section>
  )
}
