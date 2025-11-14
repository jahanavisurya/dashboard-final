/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental:{appDir:true},
  images:{domains:["ghibliapi.vercel.app","image.tmdb.org","www.themoviedb.org"]}
}
module.exports = nextConfig;
