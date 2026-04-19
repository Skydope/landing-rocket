import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import { LocaleProvider } from '@/components/locale-provider'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: 'Rocket Updater - La forma más fácil de actualizar tus apps en Windows',
    template: '%s | Rocket Updater',
  },
  description: 'Interfaz gráfica moderna, segura y open source para winget. Actualiza todas tus aplicaciones de Windows con un solo clic. 100% código abierto.',
  keywords: ['winget', 'winget gui', 'windows updater', 'actualizador windows', 'open source', 'gestor de paquetes', 'rocket updater', 'windows apps'],
  authors: [{ name: 'Augusto Natiello', url: 'https://github.com/Skydope' }],
  creator: 'Augusto Natiello',
  metadataBase: new URL('https://rocket-updater.vercel.app'),
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    alternateLocale: 'en_US',
    siteName: 'Rocket Updater',
    title: 'Rocket Updater - La forma más fácil de actualizar tus apps en Windows',
    description: 'Interfaz gráfica moderna, segura y open source para winget. Actualiza todas tus aplicaciones de Windows con un solo clic.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Rocket Updater - Modern Windows Package Manager GUI',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rocket Updater - La forma más fácil de actualizar tus apps en Windows',
    description: 'Interfaz gráfica moderna, segura y open source para winget. 100% código abierto.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="bg-background" suppressHydrationWarning>
      <body className="font-sans antialiased bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <LocaleProvider>
            {children}
          </LocaleProvider>
        </ThemeProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
