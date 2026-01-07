import type React from "react"
import type { Metadata, Viewport } from "next"
import { DM_Sans, Cormorant_Garamond } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
})

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-cormorant",
})

export const metadata: Metadata = {
  title: "Karthik S Gowda | Developer & Storyteller | karthik.tech",
  description:
    "Hi, I'm Karthik – a developer and storyteller who brings discipline from karate, strategy from cricket, and passion from coding. BCA student at Jain University, building applications that matter.",
  keywords: [
    "Karthik S Gowda",
    "Developer",
    "Web Developer",
    "React",
    "Full Stack Developer",
    "BCA Student",
    "Bangalore",
    "Portfolio",
    "Jain University",
  ],
  authors: [{ name: "Karthik S Gowda" }],
  creator: "Karthik S Gowda",
  publisher: "Karthik S Gowda",
  metadataBase: new URL("https://karthik.tech"),
  alternates: {
    canonical: "https://karthik.tech",
  },
  openGraph: {
    type: "website",
    url: "https://karthik.tech",
    title: "Karthik S Gowda | Developer & Storyteller",
    description:
      "A developer and storyteller who brings discipline from karate, strategy from cricket, and passion from coding. Building applications that matter.",
    siteName: "Karthik - Developer Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Karthik S Gowda | Developer & Storyteller",
    description:
      "A developer and storyteller who brings discipline from karate, strategy from cricket, and passion from coding.",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
  },
    generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: "#f8f7f5",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Karthik S Gowda",
              url: "https://karthik.tech",
              email: "karthiksgowda28@gmail.com",
              telephone: "+918050828798",
              jobTitle: "Developer & Storyteller",
              worksFor: {
                "@type": "Organization",
                name: "Karthik S Gowda Portfolio",
              },
              knowsAbout: ["React", "Web Development", "Full Stack Development", "JavaScript", "TypeScript", "Next.js"],
              sameAs: ["https://github.com", "https://linkedin.com", "https://twitter.com"],
            }),
          }}
        />
      </head>
      <body className={`${dmSans.variable} ${cormorant.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
