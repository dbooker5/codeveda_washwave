import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowRight, Sparkles, Clock, ShieldCheck } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden bg-gradient-to-b from-blue-50 to-white dark:from-blue-950/20 dark:to-background">
        <div className="container relative z-10 px-4 md:px-6">
          <div className="flex flex-col items-center gap-4 text-center">
            <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-primary/10 text-primary hover:bg-primary/20">
              New: Premium Ceramic Coating Available
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
              The Ultimate Shine <br className="hidden sm:inline" />
              For Your Ride
            </h1>
            <p className="max-w-[42rem] leading-normal text-muted-foreground sm:text-xl sm:leading-8">
              Experience the future of car verification. Book your wash in seconds, 
              track real-time status, and enjoy a premium eco-friendly clean.
            </p>
            <div className="flex gap-4 mt-6">
              <Link href="/services">
                <Button size="lg" className="px-8">
                  Book Now <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/about">
                <Button variant="outline" size="lg">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-muted/40">
        <div className="container px-4 md:px-6">
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
            <Card className="bg-background/60 backdrop-blur-sm border-none shadow-md">
              <CardHeader>
                <Clock className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Fast & Efficient</CardTitle>
                <CardDescription>
                  In and out in under 20 minutes for our express wash packages. We value your time.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="bg-background/60 backdrop-blur-sm border-none shadow-md">
              <CardHeader>
                <Sparkles className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Premium Products</CardTitle>
                <CardDescription>
                  We use only top-tier, eco-friendly waxes and soaps that protect your paint.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="bg-background/60 backdrop-blur-sm border-none shadow-md">
              <CardHeader>
                <ShieldCheck className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Satisfaction Guaranteed</CardTitle>
                <CardDescription>
                  Not happy with the shine? let us know within 24 hours and we'll fix it for free.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="rounded-3xl bg-primary px-6 py-16 md:px-16 md:py-24 flex flex-col items-center text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
              Ready to feel the shine?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg text-blue-100">
              Join thousands of happy customers who trust WashWave for their weekly clean.
            </p>
            <div className="mt-10">
              <Link href="/register">
                <Button size="lg" variant="secondary" className="px-8 text-primary font-bold">
                  Create Free Account
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
