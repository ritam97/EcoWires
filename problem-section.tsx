import { AlertTriangle, Battery, Globe } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export function ProblemSection() {
  return (
    <section id="about" className="py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">The Problem We&apos;re Solving</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            The IoT revolution is creating an unprecedented challenge for our planet.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <Card className="bg-secondary border-border">
            <CardContent className="p-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-primary/10 rounded-xl">
                  <Globe className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">40 Billion Devices by 2030</h3>
              </div>
              <p className="text-muted-foreground">
                The explosive growth of IoT devices demands a sustainable power solution. Current infrastructure cannot
                keep up without environmental consequences.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-secondary border-border">
            <CardContent className="p-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-destructive/10 rounded-xl">
                  <Battery className="h-8 w-8 text-destructive" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">Traditional Batteries Fail</h3>
              </div>
              <p className="text-muted-foreground">
                Conventional batteries are highly pollutant, contain toxic materials, and have decreasing
                lifespans—creating mountains of electronic waste.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 flex justify-center">
          <div className="inline-flex items-center gap-3 bg-primary/10 rounded-full px-6 py-3">
            <AlertTriangle className="h-5 w-5 text-primary" />
            <span className="text-foreground font-medium">It&apos;s time for a sustainable alternative.</span>
          </div>
        </div>
      </div>
    </section>
  )
}
