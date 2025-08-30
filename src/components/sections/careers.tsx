import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { ArrowRight, Briefcase, MapPin } from "lucide-react";
import Image from "next/image";

const openPositions = [
  {
    title: "Senior Blockchain Engineer",
    location: "Paris, France",
    type: "Full-time",
    description: "Architect and build our next-generation decentralized financial protocols. You will be at the core of our technical innovation, developing secure, scalable, and high-performance blockchain solutions that will redefine the future of finance."
  },
  {
    title: "AI Research Scientist",
    location: "Remote",
    type: "Full-time",
    description: "Join our advanced research division to pioneer cutting-edge AI models for predictive market analysis and algorithmic trading. Your work will directly influence our investment strategies and the development of intelligent financial products."
  },
  {
    title: "Head of Treasury Operations",
    location: "Lyon, France",
    type: "Full-time",
    description: "Lead our treasury management team, overseeing a diverse portfolio of digital assets. You will be responsible for optimizing our capital allocation, managing risk, and ensuring the seamless execution of our financial strategies in a dynamic market."
  },
];

export function Careers() {
  return (
    <Section id="careers">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">
            Shape the Future With Us
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            At Capital B, we are not just building a company; we are cultivating a hub of innovation where the brightest minds in finance and technology converge. We seek passionate, driven individuals who are ready to challenge the status quo and build the financial ecosystem of tomorrow. Explore a career with us and be at the forefront of the digital asset revolution.
          </p>
          <div className="space-y-4 mb-8">
            {openPositions.map((pos) => (
              <Card key={pos.title} className="shadow-md hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <CardTitle>{pos.title}</CardTitle>
                  <CardDescription className="flex items-center pt-2">
                    <span className="flex items-center mr-4"><Briefcase className="w-4 h-4 mr-1.5" /> {pos.type}</span>
                    <span className="flex items-center"><MapPin className="w-4 h-4 mr-1.5" /> {pos.location}</span>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{pos.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <Button size="lg">
            Explore All Career Opportunities <ArrowRight className="ml-2" />
          </Button>
        </div>
        <div className="relative aspect-square max-w-lg mx-auto lg:max-w-none">
            <Image
                src="https://placehold.co/800x800.png"
                alt="A hyper-realistic 3D rendering of a diverse team of professionals collaborating in a futuristic, light-filled office space, with holographic displays showing financial data and blockchain networks."
                width={800}
                height={800}
                className="rounded-lg object-cover shadow-2xl"
                data-ai-hint="futuristic office collaboration"
            />
        </div>
      </div>
    </Section>
  );
}
