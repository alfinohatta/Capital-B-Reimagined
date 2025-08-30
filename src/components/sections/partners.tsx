import Image from "next/image";
import { Section } from "@/components/layout/section";

const partnerLogos = [
  { name: "TechCrunch", hint: "futuristic tech logo" },
  { name: "Forbes", hint: "elegant financial logo" },
  { name: "Euronext", hint: "professional stock exchange" },
  { name: "Web3 Foundation", hint: "decentralized network logo" },
  { name: "AI Innovate", hint: "innovative AI logo" },
  { name: "Crypto Ledger", hint: "secure blockchain logo" },
];

export function Partners() {
  return (
    <Section id="partners" className="bg-primary/5">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">
          Our Valued Partners & Backers
        </h2>
        <p className="text-lg text-muted-foreground mb-12 max-w-3xl mx-auto">
          We collaborate with leading organizations in technology, finance, and media.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {partnerLogos.map((logo) => (
            <div key={logo.name} className="flex justify-center">
              <Image
                src="https://placehold.co/150x60.png"
                alt={logo.name}
                width={150}
                height={60}
                className="object-contain"
                data-ai-hint={logo.hint}
              />
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
