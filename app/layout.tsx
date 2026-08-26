import { Geist_Mono, Inter, IBM_Plex_Serif, Geist } from "next/font/google"
import type { Metadata } from "next";
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});


// import { cn } from "@/lib/utils";

const inter = Inter({subsets:['latin'],variable:'--font-inter'})
const ibmPlexSerif = IBM_Plex_Serif({
  subsets:['latin'],
  weight:['400', '700'],
  variable:'--font-ibm-plex-serif'

})

export const metadata: Metadata = {
    title: "Mide Bank",
    description: "Mide Bank is a simple banking app built .",
    icons: {
      icon: '/icons/logo.svg'
    }
};

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en" className={cn("font-sans", geist.variable)}
     
    >
      <body className={`${inter.variable} ${ibmPlexSerif.variable}`}>{children}
      </body>
    </html>
  )
}
