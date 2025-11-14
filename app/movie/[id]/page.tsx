import Image from 'next/image'
import { getMovieById } from '../../../lib/dummyapi'

interface MoviePageProps {
  params: { id: string }
}

export default async function MoviePage({ params }: MoviePageProps) {
  const movie = await getMovieById(params.id)
  if (!movie) return <div className="p-10">Not found</div>

  return (
    <div className="grid md:grid-cols-3 gap-6 p-4">
      <div className="relative h-96 rounded overflow-hidden">
        <Image src={movie.image} alt={movie.title} fill style={{objectFit:"cover"}}/>
      </div>
      <div className="md:col-span-2">
        <h1 className="text-3xl font-bold">{movie.title}</h1>
        <p className="mt-4">{movie.description}</p>
      </div>
    </div>
  )
}
