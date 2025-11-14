export async function getMovies() {
  const res = await fetch("https://ghibliapi.vercel.app/films")
  return await res.json()
}

export async function getMovieById(id) {
  const res = await fetch(`https://ghibliapi.vercel.app/films/${id}`)
  if (!res.ok) return null
  return await res.json()
}
