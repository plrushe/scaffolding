import type { Metadata } from "next"; import "./globals.css";
export const metadata: Metadata = { title:"TeachRoute | International Teaching Jobs", description:"Find international teaching jobs and manage the complete recruitment process with TeachRoute." };
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
