import { Leaf, Zap, Recycle } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const features = [
  {
    icon: Leaf,
    title: "Sustainable Materials",
    description: "Cellulose matrix and carbon ink. No toxic metals. Made from nature, for nature.",
  },
  {
    icon: Zap,
    title: "Efficient Process",
    description: "1-step fabrication, low-temperature, and time-efficient manufacturing process.",
  },
  {
    icon: Recycle,
    title: "Eco-Friendly",
    description: "Fully biodegradable, transparent, and lightweight. Zero environmental footprint.",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Our Technology</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Revolutionary supercapacitors designed with sustainability at their core.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="bg-card border-border hover:border-primary/50 transition-colors group">
              <CardContent className="p-8 text-center">
                <div className="inline-flex p-4 bg-primary/10 rounded-2xl mb-6 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
