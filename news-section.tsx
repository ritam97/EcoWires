import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Linkedin, ArrowUpRight } from "lucide-react"
import Link from "next/link"

export function NewsSection() {
  return (
    <section className="py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Stay Updated</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Follow our journey as we revolutionize sustainable electronics.
          </p>
        </div>

        <Card className="max-w-xl mx-auto bg-secondary border-border hover:border-primary/50 transition-colors">
          <CardContent className="p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-[#0077B5]/10 rounded-xl">
                <Linkedin className="h-8 w-8 text-[#0077B5]" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground">Follow us on LinkedIn</h3>
                <p className="text-muted-foreground">Get the latest updates and news</p>
              </div>
            </div>
            <Button className="w-full" size="lg" asChild>
              <Link href="https://www.linkedin.com/company/ecowires/" target="_blank" rel="noopener noreferrer">
                Visit our LinkedIn
                <ArrowUpRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
