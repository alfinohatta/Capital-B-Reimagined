import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, MapPin } from "lucide-react";
import Image from "next/image";

const events = [
  {
    title: "Web3 Innovators Summit",
    date: "October 28, 2024",
    location: "Paris, France",
    description: "A premier gathering of Web3 pioneers, where our team will unveil a groundbreaking protocol for decentralized identity management. This is a must-attend for anyone serious about the future of digital sovereignty.",
    hint: "modern conference stage"
  },
  {
    title: "AI in Finance Conference",
    date: "November 15, 2024",
    location: "Online",
    description: "Our CEO will deliver a keynote on the transformative potential of AI in treasury management, showcasing our latest predictive analytics engine that has consistently outperformed market benchmarks.",
    hint: "glowing financial data"
  },
  {
    title: "Annual Bitcoin Strategy Meetup",
    date: "December 5, 2024",
    location: "Lyon, France",
    description: "An exclusive, invitation-only event where we will present our comprehensive 2025 Bitcoin strategy, including innovative derivatives products and a deep dive into our risk management framework.",
    hint: "dynamic bitcoin chart"
  },
];

export function Events() {
  return (
    <Section id="events">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold font-headline">
          Upcoming Events
        </h2>
        <p className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">
          Connect with us at these leading industry events.
        </p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {events.map((event) => (
          <Card key={event.title} className="flex flex-col shadow-md hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="p-0">
               <Image
                src="https://placehold.co/600x400.png"
                alt={event.title}
                width={600}
                height={400}
                className="object-cover aspect-video"
                data-ai-hint={event.hint}
              />
            </CardHeader>
            <CardContent className="p-6 flex-grow">
                <CardTitle className="font-headline mb-2">{event.title}</CardTitle>
                <CardDescription>{event.description}</CardDescription>
                 <div className="flex items-center text-muted-foreground pt-4">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>{event.date}</span>
                </div>
                <div className="flex items-center text-muted-foreground">
                    <MapPin className="w-4 h-4 mr-2" />
                    <span>{event.location}</span>
                </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline">Learn More</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </Section>
  );
}
