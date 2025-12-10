"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { format } from "date-fns";
import { Calendar as CalendarIcon, CheckCircle2 } from "lucide-react";

function BookingWizard() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get("service") || "";
  
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    service: initialService,
    date: "",
    time: "",
    name: "",
    email: "",
    plate: "",
  });

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  const steps = [
    { number: 1, title: "Service" },
    { number: 2, title: "Time" },
    { number: 3, title: "Details" },
    { number: 4, title: "Confirm" },
  ];

  return (
    <div className="container py-16 md:py-24 max-w-2xl">
      <div className="mb-12">
        <div className="flex justify-between relative">
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-muted -z-10" />
          {steps.map((s) => (
            <div key={s.number} className="flex flex-col items-center bg-background px-2">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold mb-2 transition-colors ${
                  step >= s.number ? "bg-primary text-white" : "bg-muted text-muted-foreground"
                }`}
              >
                {step > s.number ? <CheckCircle2 className="h-5 w-5" /> : s.number}
              </div>
              <span className="text-xs font-medium text-muted-foreground">{s.title}</span>
            </div>
          ))}
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>
            {step === 1 && "Select Service"}
            {step === 2 && "Choose Date & Time"}
            {step === 3 && "Your Details"}
            {step === 4 && "Confirm Booking"}
          </CardTitle>
          <CardDescription>
            {step === 1 && "Start by choosing the perfect wash for your car."}
            {step === 2 && "When should we expect you?"}
            {step === 3 && "Where should we send the ticket?"}
            {step === 4 && "Review your booking details before payment."}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {step === 1 && (
            <div className="space-y-4">
              {["Express Wash", "Premium Detail", "Ultimate Protection"].map((svc) => (
                <div
                  key={svc}
                  onClick={() => setFormData({ ...formData, service: svc })}
                  className={`p-4 rounded-lg border cursor-pointer hover:border-primary transition-all ${
                    formData.service === svc ? "border-primary bg-primary/5 ring-1 ring-primary" : ""
                  }`}
                >
                  <div className="font-semibold">{svc}</div>
                </div>
              ))}
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div className="grid gap-2">
                <Label>Date</Label>
                <Input 
                  type="date" 
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label>Time</Label>
                <select 
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                >
                  <option value="">Select a time</option>
                  <option value="09:00">09:00 AM</option>
                  <option value="10:00">10:00 AM</option>
                  <option value="11:00">11:00 AM</option>
                  <option value="13:00">01:00 PM</option>
                  <option value="14:00">02:00 PM</option>
                  <option value="15:00">03:00 PM</option>
                </select>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Full Name</Label>
                <Input 
                  id="name" 
                  placeholder="John Doe" 
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="plate">License Plate</Label>
                <Input 
                  id="plate" 
                  placeholder="ABC-123"
                  value={formData.plate}
                  onChange={(e) => setFormData({ ...formData, plate: e.target.value })}
                />
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4 rounded-lg border p-4 bg-muted/20">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="font-semibold text-muted-foreground">Service</div>
                <div className="text-right font-medium">{formData.service}</div>
                
                <div className="font-semibold text-muted-foreground">Date</div>
                <div className="text-right font-medium">{formData.date}</div>
                
                <div className="font-semibold text-muted-foreground">Time</div>
                <div className="text-right font-medium">{formData.time}</div>
                
                <div className="font-semibold text-muted-foreground">Name</div>
                <div className="text-right font-medium">{formData.name}</div>
                
                <div className="font-semibold text-muted-foreground">Vehicle</div>
                <div className="text-right font-medium uppercase">{formData.plate}</div>
              </div>
            </div>
          )}
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button variant="outline" onClick={handleBack} disabled={step === 1}>
            Back
          </Button>
          {step < 4 ? (
            <Button onClick={handleNext}>Continue</Button>
          ) : (
            <Button className="w-full sm:w-auto">Confirm Booking</Button>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={<div className="container py-24 text-center">Loading booking wizard...</div>}>
      <BookingWizard />
    </Suspense>
  );
}
