import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Building, Mail, Phone } from "lucide-react";
import Image from "next/image";

export function Contact() {
  return (
    <Section id="contact" className="bg-primary/5">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold font-headline">
          Connect With Us
        </h2>
        <p className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">
          Whether you have a question about our services, are interested in a partnership, or want to explore a career with us, we're here to help. Reach out and let's start a conversation.
        </p>
      </div>
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Send a Direct Message</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <Input placeholder="First Name" />
                <Input placeholder="Last Name" />
              </div>
              <Input type="email" placeholder="Your Email Address" />
              <Input placeholder="Subject of your message" />
              <Textarea placeholder="Please describe your inquiry in detail..." rows={5} />
              <Button type="submit" size="lg" className="w-full">Submit Inquiry</Button>
            </form>
          </CardContent>
        </Card>
        <div className="space-y-8">
            <div className="relative aspect-video">
                <Image
                    src="https://placehold.co/600x400.png"
                    alt="A hyper-realistic 3D rendering of a sophisticated, interactive holographic map of the world, with glowing data streams connecting major financial hubs, symbolizing global connectivity and advanced communication."
                    width={600}
                    height={400}
                    className="rounded-lg object-cover shadow-2xl"
                    data-ai-hint="holographic world map"
                />
            </div>
          <div className="flex items-start gap-4">
            <div className="p-3 bg-primary/10 rounded-full text-primary"><Building className="w-6 h-6" /></div>
            <div>
              <h3 className="font-semibold text-lg">Corporate Headquarters</h3>
              <p className="text-muted-foreground">123 Avenue des Champs-Élysées, 75008 Paris, France</p>
            </div>
          </div>
           <div className="flex items-start gap-4">
            <div className="p-3 bg-primary/10 rounded-full text-primary"><Mail className="w-6 h-6" /></div>
            <div>
              <h3 className="font-semibold text-lg">General Inquiries</h3>
              <p className="text-muted-foreground">contact@capitalb.example.com</p>
            </div>
          </div>
           <div className="flex items-start gap-4">
            <div className="p-3 bg-primary/10 rounded-full text-primary"><Phone className="w-6 h-6" /></div>
            <div>
              <h3 className="font-semibold text-lg">Investor Relations</h3>
              <p className="text-muted-foreground">+33 1 23 45 67 89</p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
