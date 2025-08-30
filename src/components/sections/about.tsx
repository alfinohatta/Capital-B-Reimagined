import { Section } from "@/components/layout/section";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function About() {
  return (
    <Section id="about">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div className="relative aspect-square max-w-lg mx-auto lg:max-w-none">
            <Image
                src="https://placehold.co/800x800.png"
                alt="A hyper-realistic 3D rendering of a complex, glowing crystalline structure, representing the fusion of finance and technology."
                width={800}
                height={800}
                className="rounded-xl object-cover shadow-2xl"
                data-ai-hint="hyper-realistic intricate crystalline structure"
            />
        </div>
        <div className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">
            Forging the Future of Digital Assets
          </h2>
          <div className="text-lg text-muted-foreground space-y-4">
              <p>Capital B is a pioneering Euronext-listed Bitcoin Treasury Company headquartered in France. We are dedicated to bridging the gap between traditional finance and the transformative power of digital assets. Our core mission is to build a robust, secure, and intelligent financial ecosystem for the decentralized world.</p>
              <p>We believe in a future where technology empowers financial sovereignty. Our strategy is twofold: prudently managing a significant Bitcoin treasury to preserve and grow long-term value, while actively developing next-generation enterprise solutions that leverage the power of data intelligence, artificial intelligence, and Web3 infrastructure.</p>
              <p>As Europe’s first publicly-traded Bitcoin Treasury Company, we are setting new standards for transparency, security, and innovation in the digital asset space. We are more than just investors; we are builders, thinkers, and visionaries committed to creating lasting value for our stakeholders and shaping a more inclusive financial future.</p>
          </div>
           <Button size="lg" variant="outline" asChild>
              <a href="#contact">
                Learn More About Our Vision
                <ArrowRight className="ml-2" />
              </a>
            </Button>
        </div>
      </div>
    </Section>
  );
}
