import type { Metadata } from "next";import "./globals.css";
export const metadata:Metadata={title:"FitForge AI — Train with intelligence",description:"Personalized fitness planning, interactive exercise demonstrations and progress tracking."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
