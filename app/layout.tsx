import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import { Inter, Playfair_Display, Geist_Mono } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import './globals.css'

const inter = Inter({ variable: '--font-inter', subsets: ['latin'] })
const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
})
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  metadataBase: new URL('https://advancedsprinklerrepair.com'),
  title: {
    default:
      'Advanced Sprinkler Repair, Design & Install | Irrigation & Landscaping North Texas',
    template: '%s | Advanced Sprinkler Repair, Design & Install',
  },
  description:
    'Professional sprinkler repair, irrigation design, drainage solutions, and landscaping serving Farmersville, McKinney, Plano, Frisco and all of North Texas. Licensed irrigation professional. Free estimates.',
  keywords: [
    'Sprinkler Repair Farmersville TX',
    'Sprinkler Repair McKinney TX',
    'Irrigation Repair Near Me',
    'Drainage Solutions North Texas',
    'French Drain Installation',
    'Landscape Design Texas',
    'Sprinkler System Installation',
  ],
  authors: [{ name: 'Advanced Sprinkler Repair, Design & Install' }],
  generator: 'v0.app',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title:
      'Advanced Sprinkler Repair, Design & Install | North Texas Irrigation Experts',
    description:
      'Expert sprinkler repair, irrigation, drainage, and landscaping serving homeowners and businesses across North Texas.',
    siteName: 'Advanced Sprinkler Repair, Design & Install',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Advanced Sprinkler Repair, Design & Install',
    description:
      'Expert sprinkler repair, irrigation, drainage, and landscaping serving North Texas.',
  },
}

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Advanced Sprinkler Repair, Design & Install',
  image: 'https://advancedsprinklerrepair.com/og.png',
  '@id': 'https://advancedsprinklerrepair.com',
  url: 'https://advancedsprinklerrepair.com',
  telephone: '+1-972-881-3335',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '4421 County Road 660',
    addressLocality: 'Farmersville',
    addressRegion: 'TX',
    postalCode: '75442',
    addressCountry: 'US',
  },
  founder: 'Dan Newberg',
  areaServed: [
    'Farmersville',
    'McKinney',
    'Allen',
    'Plano',
    'Frisco',
    'Prosper',
    'Anna',
    'Melissa',
    'Princeton',
    'Celina',
    'Fairview',
    'Lucas',
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    reviewCount: '100',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${playfair.variable} ${geistMono.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <SiteHeader />
          <main className="min-h-screen">{children}</main>
          <SiteFooter />
        </ThemeProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
