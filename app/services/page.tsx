import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";

const services = [
  {
    title: "Express Wash",
    price: "$15",
    description: "Perfect for a quick clean.",
    features: ["Exterior Hand Wash", "Wheel Cleaning", "Tire Shine", "Air Dry"],
    recommended: false,
  },
  {
    title: "Premium Detail",
    price: "$45",
    description: "Full interior and exterior care.",
    features: [
      "Everything in Express",
      "Interior Vacuum",
      "Window Cleaning (In & Out)",
      "Spray Wax Application",
      "Dashboard Wipe Down",
    ],
    recommended: true,
  },
  {
    title: "Ultimate Protection",
    price: "$85",
    description: "The showroom finish for your car.",
    features: [
      "Everything in Premium",
      "Clay Bar Treatment",
      "Hand Wax Application",
      "Leather Conditioning",
      "Odor Eliminator",
    ],
    recommended: false,
  },
];

export default function ServicesPage() {
  return (
    <div className="container py-16 md:py-24">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-4">
          Simple, Transparent Pricing
        </h1>
        <p className="text-lg text-muted-foreground">
          Choose the package that fits your needs. No hidden fees.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-3 lg:gap-12">
        {services.map((service) => (
          <Card 
            key={service.title} 
            className={`flex flex-col ${service.recommended ? "border-primary shadow-lg scale-105" : ""}`}
          >
            <CardHeader>
              <CardTitle className="text-2xl">{service.title}</CardTitle>
              <CardDescription>{service.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="text-4xl font-bold mb-6">{service.price}</div>
              <ul className="space-y-3">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center">
                    <Check className="mr-2 h-4 w-4 text-primary" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Link href={`/book?service=${encodeURIComponent(service.title)}`} className="w-full">
                <Button className="w-full" variant={service.recommended ? "default" : "outline"}>
                  Choose {service.title}
                </Button>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
