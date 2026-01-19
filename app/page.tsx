"use client"
// Inline SVG used for the coffee cup; no external image import needed

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function Home() {
  const router = useRouter()
  const [book, setBook] = useState("")

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="w-full flex items-center gap-3 text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            <span className="flex-1">You are Home, welcome. Enjoy your stay! Get a cup of coffee and select your book below.</span>

            <a
              href="https://www.starbucks.com/menu"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Order coffee from Starbucks"
              className="inline-flex items-center self-center"
            >
              <svg className="h-6 w-6 align-middle" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                <path d="M3 7h14v5a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7z" stroke="#0f172a" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M7 7V5a3 3 0 0 1 6 0v2" stroke="#0f172a" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M20 9a3 3 0 0 1-3 3" stroke="#0f172a" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M20 6a3 3 0 0 1-3 3" stroke="#0f172a" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>

          </h1>

          <div className="w-full mt-4">
            <select
              aria-label="Select a book"
              value={book}
              onChange={(e) => {
                const v = e.target.value
                setBook(v)
                if (v) router.push(`/bookDetail?book=${encodeURIComponent(v)}`)
              }}
              className="h-12 w-full rounded-full border border-solid border-black/[.08] px-4 text-base text-black bg-white"
            >
              <option value="">Select a book...</option>
              <option value="Pirate Latitude">Pirate Latitude</option>
              <option value="Project Hail Mary">Project Hail Mary</option>
              <option value="Eruption">Eruption</option>
            </select>
          </div>

          
        </div>
        <div className="w-full flex justify-end gap-4 text-base font-medium">
          <a
            className="flex h-12 items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
            href="/help"
          >
            Helpful tips
          </a>
        </div>
      </main>
    </div>
  );
}
