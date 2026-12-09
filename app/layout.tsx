import type { Metadata, Viewport } from 'next'
import './globals.css'
import { ServiceWorkerRegistration } from '@/components/pwa/ServiceWorkerRegistration'
import { AuthProvider } from '@/contexts/AuthContext'
import PWAInstallPrompt from '@/components/PWAInstallPrompt'

export const metadata: Metadata = {
  title: 'Tabeza Crew',
  description: 'The crew app for Tabeza hospitality and events venues',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Tabeza Crew',
    startupImage: '/icons/icon-512.png',
  },
  other: {
    // Prevent phone number detection on iOS
    'format-detection': 'telephone=no',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FF0000' },
    { media: '(prefers-color-scheme: dark)',  color: '#FF0000' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        {/* Capture beforeinstallprompt BEFORE React hydrates — avoids missing the event */}
        <script dangerouslySetInnerHTML={{ __html: `
          window.__pwaPrompt = null;
          window.addEventListener('beforeinstallprompt', function(e) {
            e.preventDefault();
            window.__pwaPrompt = e;
            window.dispatchEvent(new Event('pwapromptready'));
          });
        `}} />
        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" sizes="48x48" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#ff0000" />

        {/* iOS PWA splash / status bar */}
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Tabeza Crew" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="theme-color" content="#FF0000" />
        <meta name="application-name" content="Tabeza Crew" />

        {/* MS Tile */}
        <meta name="msapplication-TileColor" content="#FF0000" />
        <meta name="msapplication-tap-highlight" content="no" />

        {/* Brand typeface */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <AuthProvider>
          {children}
          <PWAInstallPrompt />
        </AuthProvider>
        <ServiceWorkerRegistration />
      </body>
    </html>
  )
}
