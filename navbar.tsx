import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/images/ecowires-logo.png" alt="EcoWires Logo" width={40} height={40} className="h-10 w-auto" />
          </Link>

          <div className="flex items-center gap-6">
            <Link href="#about" className="text-muted-foreground hover:text-foreground transition-colors font-medium">
              About
            </Link>
            <Button asChild>
              <Link href="#contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
