import type { Metadata } from "next"
import localFont from "next/font/local"
import "./globals.css"
import { ThemeProvider } from "@/components/ThemeProvider"

// Font inclusi nel progetto (sottoinsieme latin): la build non dipende da Google Fonts
const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "100 900",
  display: "swap",
})
const playfair = localFont({
  src: "./fonts/playfair-display-latin.woff2",
  weight: "400 900",
  variable: "--font-playfair",
  display: "swap",
  adjustFontFallback: "Times New Roman",
})
const cormorant = localFont({
  src: "./fonts/cormorant-garamond-latin.woff2",
  weight: "300 700",
  variable: "--font-cormorant",
  display: "swap",
  adjustFontFallback: "Times New Roman",
})
const montserrat = localFont({
  src: "./fonts/montserrat-latin.woff2",
  weight: "100 900",
  variable: "--font-montserrat",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Bird Restaurant - Cucina di Pesce a Terrasini",
  description: "Ristorante di pesce a Terrasini, Sicilia. Cucina tradizionale siciliana con ingredienti freschi del territorio.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="it" suppressHydrationWarning>
      <body className={`${inter.className} ${playfair.variable} ${cormorant.variable} ${montserrat.variable} relative`}>
        <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-gradient-to-b from-muted/20 to-background" />
        <div className="relative z-10 min-h-screen">
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem
            disableTransitionOnChange
          >
            {children}
          </ThemeProvider>
        </div>
      </body>
    </html>
  )
}
