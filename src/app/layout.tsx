import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Suvadip Mondal | Developer & Data Science Student',
  description: 'Portfolio of Suvadip Mondal - BTech CSE Data Science student passionate about web development, AI, and software projects.',
  keywords: ['Suvadip Mondal', 'Developer', 'Data Science', 'Portfolio', 'Web Development', 'React', 'Next.js'],
  authors: [{ name: 'Suvadip Mondal' }],
  openGraph: {
    title: 'Suvadip Mondal | Developer Portfolio',
    description: 'BTech CSE Data Science student passionate about web development, AI, and software projects.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
