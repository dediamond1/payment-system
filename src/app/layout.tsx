import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import { Toaster } from 'sonner'
import { CartProvider } from '@/context/CartContext'
import { cookies } from 'next/headers'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'EcomStore - Your One-Stop Shop',
  description: 'Discover amazing products at great prices. Shop electronics, fashion, and lifestyle products.',
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const nonce = (await cookies()).get('nonce')?.value

  return (
    <html lang="en">
      <head>
        {/* SumUp SDK */}
        <script src="https://gateway.sumup.com/gateway/sdk.js" async nonce={nonce}></script>
      </head>
      <body className={inter.className}>
        <CartProvider>
          <div className="min-h-screen bg-background">
            <Header />
            <main>{children}</main>
            {/* ...your footer here... */}
          </div>
          <Toaster richColors position="top-right" />
        </CartProvider>
      </body>
    </html>
  )
}
