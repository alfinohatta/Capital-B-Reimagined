import Image from "next/image";
import { Section } from "@/components/layout/section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const collections = [
  {
    title: "Quantum Ledger",
    description: "A dynamic visualization of blockchain transactions.",
    image: "https://placehold.co/600x400.png",
    hint: "abstract geometric structures"
  },
  {
    title: "AI Synapse",
    description: "Interactive model of a neural network in action.",
    image: "https://placehold.co/600x400.png",
    hint: "bioluminescent neural network"
  },
  {
    title: "Decentralized Orbits",
    description: "An artistic rendering of decentralized network nodes.",
    image: "https://placehold.co/600x400.png",
    hint: "cosmic network nodes"
  },
  {
    title: "Crypto Crystals",
    description: "A collection of 3D assets representing various cryptocurrencies.",
    image: "https://placehold.co/600x400.png",
    hint: "iridescent crystalline coins"
  },
];

export function Collections() {
  return (
    <Section id="collections">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold font-headline">
          3D Collections
        </h2>
        <p className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">
          Explore our interactive 3D collections, showcasing the art of technology.
        </p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {collections.map((item) => (
          <Card key={item.title} className="overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 group">
            <CardHeader className="p-0">
              <Image
                src={item.image}
                alt={item.title}
                width={600}
                height={400}
                className="object-cover aspect-video group-hover:scale-105 transition-transform duration-500"
                data-ai-hint={item.hint}
              />
            </CardHeader>
            <CardContent className="p-6">
              <CardTitle className="font-headline text-xl mb-2">{item.title}</CardTitle>
              <p className="text-muted-foreground">{item.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}
