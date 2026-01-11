import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Users } from "lucide-react"

const founders = [
  {
    name: "Rita Martins",
    role: "Co-Founder",
    expertise: "Biotechnology",
    image: "/images/rita-ecowires.png",
  },
  {
    name: "Inês Freitas",
    role: "Co-Founder",
    expertise: "Chemical Engineering",
    image: "/images/ines-ecowires.png",
  },
]

const advisors = [
  {
    name: "Adélio Mendes",
    role: "Advisor",
    image: "/images/adelio-ecowires.png",
  },
  {
    name: "Joaquim Gabriel",
    role: "Advisor",
    image: "/images/joaquim-ecowires.png",
  },
]

export function TeamSection() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2 mb-4">
            <Users className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Our Team</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Meet the Founders</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A passionate team combining expertise in biotechnology and engineering.
          </p>
        </div>

        {/* Founders */}
        <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto mb-12">
          {founders.map((person, index) => (
            <Card key={index} className="bg-card border-border hover:border-primary/50 transition-colors">
              <CardContent className="p-8 text-center">
                <div className="w-24 h-24 rounded-full mx-auto mb-4 overflow-hidden border-4 border-primary/20">
                  <Image
                    src={person.image || "/placeholder.svg"}
                    alt={person.name}
                    width={96}
                    height={96}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-1">{person.name}</h3>
                <p className="text-primary font-medium mb-1">{person.role}</p>
                <p className="text-sm text-muted-foreground">{person.expertise}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Advisors */}
        <div className="text-center mb-8">
          <h3 className="text-xl font-semibold text-foreground">Advisors</h3>
        </div>
        <div className="grid md:grid-cols-2 gap-6 max-w-xl mx-auto">
          {advisors.map((person, index) => (
            <Card key={index} className="bg-secondary border-border">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 rounded-full mx-auto mb-3 overflow-hidden border-4 border-primary/20">
                  <Image
                    src={person.image || "/placeholder.svg"}
                    alt={person.name}
                    width={64}
                    height={64}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <h4 className="font-semibold text-foreground">{person.name}</h4>
                <p className="text-sm text-muted-foreground">{person.role}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
