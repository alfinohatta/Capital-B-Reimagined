import { Section } from "@/components/layout/section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bot, Coins, Database, Zap } from "lucide-react";

const serviceIcons = [
  <Coins key="1" className="w-8 h-8 text-primary" />,
  <Bot key="2" className="w-8 h-8 text-primary" />,
  <Database key="3" className="w-8 h-8 text-primary" />,
  <Zap key="4" className="w-8 h-8 text-primary" />,
];

const services = [
    {
        title: "Bitcoin Treasury Management",
        description: "Strategic management of Bitcoin assets on corporate balance sheets, optimizing for long-term value and stability."
    },
    {
        title: "Enterprise AI Solutions",
        description: "Custom artificial intelligence services to enhance data analysis, automate processes, and drive business growth."
    },
    {
        title: "Web3 Infrastructure Development",
        description: "Building and supporting the decentralized technologies that power the next generation of the internet."
    },
    {
        title: "Data Intelligence Services",
        description: "Advanced data analytics and insights for the crypto and traditional finance markets."
    }
];

export function Services() {
  return (
    <Section id="services" className="bg-primary/5">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold font-headline">
          Our Innovative Services
        </h2>
        <p className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">
          We leverage our expertise in crypto, AI, and data to deliver
          next-generation solutions.
        </p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((service, index) => {
          return (
            <Card key={index} className="flex flex-col text-center items-center shadow-md hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <div className="p-4 bg-primary/10 rounded-full mb-4">
                  {serviceIcons[index % serviceIcons.length]}
                </div>
                <CardTitle className="font-headline">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground flex-grow">
                <p>{service.description}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </Section>
  );
}
