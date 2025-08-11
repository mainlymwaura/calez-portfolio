import Image from 'next/image';
import Link from 'next/link';
import './globals.css';


export default function Home() {
  return (
    <main className="bg-gradient-to-br from-indigo-900 via-purple-800 to-pink-600 min-h-screen text-white flex flex-col items-center p-10">
      {/* Navbar */}
      <nav className="flex justify-between items-center w-full max-w-6xl mb-16">
        <h1 className="text-3xl font-bold">Calez Portfolio</h1>
        <div className="space-x-6">
          <Link href="/about" className="hover:text-pink-300 transition">About</Link>
          <Link href="/projects" className="hover:text-pink-300 transition">Projects</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center text-center">
        <Image
          src="/developer-img.jpeg"
          alt="coder"
          width={150}
          height={150}
          className="rounded-full border-4 border-pink-400 shadow-lg"
        />
        <h2 className="mt-6 text-4xl font-bold">Hey, I am Caleb Mwaura </h2>
        <p className="mt-4 text-lg max-w-2xl">
          A full-stack developer specializing in MERN and next-gen web experiences.  
          I turn ideas into functional, beautiful, and impactful products.
        </p>
        <div className="mt-8 space-x-4">
          <Link href="/projects" className="bg-pink-500 px-6 py-3 rounded-full shadow-lg hover:bg-pink-400 transition">
            View My Work
          </Link>
          <Link href="/contact" className="border-2 border-white px-6 py-3 rounded-full hover:bg-white hover:text-black transition">
            Contact Me
          </Link>
        </div>
      </section>
      <footer className="mt-20 text-center text-sm text-gray-300">
  © {new Date().getFullYear()} Caleb Mwaura. All rights reserved.
</footer>

    </main>
  );
}
