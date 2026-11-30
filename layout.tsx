import type { Metadata } from 'next'
import { Jost, Inter } from 'next/font/google'
import './globals.css'

const jost = Jost({ subsets: ['latin'], weight: ['300', '400', '500'], variable: '--font-jost' })
const inter = Inter({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-inter' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'Auren Lab | Agência de UGC Tech e Creator Economy', template: '%s | Auren Lab' },
  description: 'Conectamos marcas a uma nova geração de criadores, transformando conteúdo autêntico em crescimento escalável.',
  openGraph: { title: 'Auren Lab', description: 'Agência internacional de UGC Tech e Creator Economy, baseada no Brasil.', type: 'website', locale: 'pt_BR' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${jost.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  )
}
