"use client";

import { Section } from "@/components/layout/section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Image from "next/image";

const faqItems = [
    {
        question: "What is Capital B's primary mission?",
        answer: "Capital B's primary mission is to build a leading Bitcoin Treasury company in Europe. We aim to merge a sophisticated, long-term crypto asset strategy with the development of pioneering solutions in Web3 and AI, empowering enterprises to thrive in the new digital economy."
    },
    {
        question: "What specific services does Capital B offer to enterprises?",
        answer: "Capital B provides a suite of services including institutional-grade Bitcoin treasury management, bespoke enterprise AI solutions for data-driven decision making, development of robust Web3 infrastructure, and comprehensive data intelligence services that offer deep insights into both crypto and traditional financial markets."
    },
    {
        question: "How does Capital B approach Bitcoin treasury management for its clients?",
        answer: "We utilize a strategic, long-term methodology for managing Bitcoin on corporate balance sheets. Our approach is centered on prudent asset preservation, sustainable growth, and seamless integration with cutting-edge financial technologies to unlock maximum value and mitigate risk."
    },
    {
        question: "How does Capital B ensure the security of its digital asset operations?",
        answer: "Security is the bedrock of our operations. We employ a multi-layered security architecture that includes institutional-grade custody solutions, rigorous risk management protocols, and continuous monitoring to safeguard digital assets against all potential threats, ensuring peace of mind for our clients."
    },
    {
        question: "What is Capital B's role in the development of Web3 infrastructure?",
        answer: "Capital B is an active contributor to the Web3 ecosystem. We are dedicated to building and supporting the decentralized technologies that form the foundation of the next-generation internet, fostering a more secure, transparent, and user-empowered digital landscape."
    },
    {
        question: "How does Capital B integrate Artificial Intelligence into its service offerings?",
        answer: "We harness the power of AI to supercharge our data intelligence capabilities. This includes automating complex financial processes, providing clients with predictive analytics for market forecasting, and developing advanced analytical tools tailored for the intricacies of the crypto and finance sectors."
    }
];

export function Faq() {
  return (
    <Section id="faq" className="bg-primary/5">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-square max-w-lg mx-auto lg:max-w-none">
                 <Image
                    src="https://placehold.co/800x800.png"
                    alt="A hyper-realistic 3D rendering of an intricate, glowing question mark made of crystalline structures, symbolizing clarity and insight."
                    width={800}
                    height={800}
                    className="rounded-lg object-cover shadow-2xl"
                    data-ai-hint="glowing crystalline question mark"
                />
            </div>
            <div>
                 <div className="text-center lg:text-left mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold font-headline">
                    Frequently Asked Questions
                    </h2>
                    <p className="text-lg text-muted-foreground mt-4 max-w-3xl">
                    Find answers to common questions about our company and services.
                    </p>
                </div>
                <div className="max-w-3xl mx-auto">
                    <Accordion type="single" collapsible className="w-full">
                    {faqItems.map((item, index) => (
                        <AccordionItem key={index} value={`item-${index}`}>
                        <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline">
                            {item.question}
                        </AccordionTrigger>
                        <AccordionContent className="text-base text-muted-foreground">
                            {item.answer}
                        </AccordionContent>
                        </AccordionItem>
                    ))}
                    </Accordion>
                </div>
            </div>
      </div>
    </Section>
  );
}
