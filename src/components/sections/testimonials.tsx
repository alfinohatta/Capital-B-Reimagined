import Image from "next/image";
import { Section } from "@/components/layout/section";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const testimonials = [
  {
    quote: "Capital B's AI-driven analytics provided us with unprecedented market insights, allowing us to optimize our Bitcoin treasury with a 15% increase in performance. Their platform is an indispensable tool for any company serious about digital asset management.",
    name: "Jean-Pierre Dubois",
    title: "CEO, Tech Innovators SAS",
    avatar: "JP",
    hint: "professional male portrait"
  },
  {
    quote: "The seamless integration of Capital B's Web3 infrastructure transformed our legacy systems. We experienced a 40% reduction in operational overhead and a significant enhancement in data security. Their team's expertise is unmatched.",
    name: "Isabelle Moreau",
    title: "CFO, Future Invest",
    avatar: "IM",
    hint: "professional female portrait"
  },
  {
    quote: "As a publicly-listed company, regulatory compliance is paramount. Capital B's transparent and auditable solutions gave our board and investors the confidence to embrace a Bitcoin treasury strategy. They are true pioneers in the European market.",
    name: "Lucas Chevalier",
    title: "CTO, Decentralized Solutions GmbH",
    avatar: "LC",
    hint: "professional male portrait"
  },
];

export function Testimonials() {
  return (
    <Section id="testimonials">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold font-headline">
          What Our Clients Say
        </h2>
        <p className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">
          Discover how industry leaders are leveraging our expertise to navigate the future of finance.
        </p>
      </div>
      <div className="grid lg:grid-cols-3 gap-8">
        {testimonials.map((testimonial) => (
          <Card key={testimonial.name} className="flex flex-col justify-between shadow-md hover:shadow-xl transition-shadow duration-300">
            <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                    <Avatar className="w-16 h-16 border-2 border-primary">
                        <AvatarImage src={`https://placehold.co/64x64.png`} data-ai-hint={testimonial.hint} />
                        <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                    </Avatar>
                    <div className="ml-4">
                        <p className="font-semibold text-lg">{testimonial.name}</p>
                        <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                    </div>
                </div>
              <p className="text-muted-foreground italic">"{testimonial.quote}"</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}
