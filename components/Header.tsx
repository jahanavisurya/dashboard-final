'use client'
import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-black text-white py-4 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex justify-between px-4">
        <Link href="/" className="text-xl font-bold">StreamClone</Link>
      </div>
    </header>
  )
}
