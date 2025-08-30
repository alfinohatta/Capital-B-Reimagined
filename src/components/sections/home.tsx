import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/layout/section";
import { ArrowRight } from "lucide-react";

export function Home() {
  return (
    <Section id="home" className="pt-24 md:pt-32 bg-primary/5">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 text-center lg:text-left">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-headline tracking-tight">
            Pioneering the Future of Bitcoin Treasury & AI
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0">
            Capital B is Europe's first Bitcoin Treasury Company, merging
            long-term crypto strategy with cutting-edge AI and Web3
            innovation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Button size="lg" asChild>
              <a href="#services">
                Explore Our Solutions
                <ArrowRight className="ml-2" />
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="#contact">Get in Touch</a>
            </Button>
          </div>
        </div>
        <div className="relative aspect-square max-w-lg mx-auto lg:max-w-none">
          <Image
            src="https://placehold.co/800x800.png"
            alt="A hyper-realistic 3D rendering of a human bust made of polished chrome, with intricate details and reflective surfaces, symbolizing the fusion of humanity and technology."
            width={800}
            height={800}
            className="rounded-full object-cover shadow-2xl shadow-primary/20"
            data-ai-hint="detailed human bust"
            priority
          />
          <div className="absolute inset-0 rounded-full border-4 border-primary/20 animate-pulse"></div>
          <div className="absolute inset-2 rounded-full border-2 border-accent/20 animate-pulse animation-delay-200"></div>
        </div>
      </div>
    </Section>
  );
}
