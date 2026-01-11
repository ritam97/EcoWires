import { Mail } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export function Footer() {
  return (
    <footer id="contact" className="py-12 bg-accent text-accent-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Image src="/images/ecowires-logo.png" alt="EcoWires Logo" width={32} height={32} className="h-8 w-auto" />
            <span className="text-lg font-bold">EcoWires</span>
          </div>

          <Link
            href="mailto:ecowires.feup@gmail.com"
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <Mail className="h-5 w-5" />
            <span>ecowires.feup@gmail.com</span>
          </Link>

          <p className="text-sm opacity-80">© 2026 EcoWires. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
