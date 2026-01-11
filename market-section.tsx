import { TrendingUp } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const marketData = [
  {
    label: "TAM",
    value: "€20B",
    description: "Total Addressable Market",
  },
  {
    label: "SAM",
    value: "€5B",
    description: "Serviceable Addressable Market",
  },
  {
    label: "SOM",
    value: "€100M",
    description: "Serviceable Obtainable Market",
  },
]

export function MarketSection() {
  return (
    <section className="py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2 mb-4">
            <TrendingUp className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Market Opportunity</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">A Growing Market</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            The sustainable electronics market is expanding rapidly, and we&apos;re positioned to lead.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {marketData.map((item, index) => (
            <Card key={index} className="bg-secondary border-border text-center">
              <CardContent className="p-8">
                <span className="text-sm font-semibold text-primary uppercase tracking-wider">{item.label}</span>
                <div className="text-5xl font-bold text-accent mt-2 mb-3">{item.value}</div>
                <p className="text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
