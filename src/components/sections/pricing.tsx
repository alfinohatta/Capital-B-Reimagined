import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";
import Image from "next/image";

const pricingTiers = [
  {
    name: "Explorer",
    price: "€49",
    period: "/month",
    description: "Perfect for getting started. Unlock the core features needed to explore the frontiers of digital finance and AI.",
    features: ["Real-time Market Data API", "Access to Foundational AI Models", "Standard Email & Community Forum", "1 Project License", "Weekly Market Insights"],
    isFeatured: false,
    hint: "dynamic rocket launching from a digital landscape, leaving a trail of light particles, hyper-realistic, volumetric lighting",
  },
  {
    name: "Innovator",
    price: "€199",
    period: "/month",
    description: "Designed for builders. The ideal toolkit for businesses ready to innovate and scale with advanced technology.",
    features: ["All Explorer Features", "Advanced AI Model Suite", "Priority Support (48-hour response)", "10 Project Licenses", "On-demand Web3 Infrastructure"],
    isFeatured: true,
    hint: "hyper-realistic image of a futuristic architectural structure being assembled by holographic cranes, glowing with blue and gold light"
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "A complete, bespoke solution for organizations requiring dedicated resources and premier support.",
    features: ["All Innovator Features", "Dedicated AI & Blockchain Engineers", "24/7/365 Premier Support", "Unlimited Project Licenses", "Bespoke Bitcoin Treasury Solutions"],
    isFeatured: false,
    hint: "hyper-realistic image of a sprawling futuristic city with intricate, glowing networks connecting towering skyscrapers, at sunrise",
  },
];

export function Pricing() {
  return (
    <Section id="pricing" className="bg-primary/5">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold font-headline">
          Flexible Pricing Plans
        </h2>
        <p className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">
          Choose a plan that fits your needs. Scale as you grow.
        </p>
      </div>
      <div className="grid lg:grid-cols-3 gap-8 items-start">
        {pricingTiers.map((tier) => (
          <Card
            key={tier.name}
            className={cn(
              "flex flex-col shadow-md overflow-hidden",
              tier.isFeatured && "border-2 border-accent shadow-accent/20 shadow-xl"
            )}
          >
            <CardHeader className="p-0">
               <Image
                src="https://placehold.co/600x400.png"
                alt={tier.name}
                width={600}
                height={400}
                className="object-cover aspect-video"
                data-ai-hint={tier.hint}
              />
            </CardHeader>
            <CardContent className="p-6">
                <CardTitle className="font-headline text-2xl mb-2">{tier.name}</CardTitle>
                <CardDescription>{tier.description}</CardDescription>
                <div className="flex items-baseline pt-4">
                    <span className="text-4xl font-bold">{tier.price}</span>
                    <span className="text-muted-foreground">{tier.period}</span>
                </div>
                 <ul className="space-y-3 mt-6">
                    {tier.features.map((feature) => (
                    <li key={feature} className="flex items-center">
                        <Check className="w-5 h-5 text-green-500 mr-2 shrink-0" />
                        <span>{feature}</span>
                    </li>
                    ))}
                </ul>
            </CardContent>
            <CardFooter className="mt-auto">
              <Button className="w-full" variant={tier.isFeatured ? "default" : "outline"}>
                {tier.name === "Enterprise" ? "Contact Sales" : "Get Started"}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </Section>
  );
}
