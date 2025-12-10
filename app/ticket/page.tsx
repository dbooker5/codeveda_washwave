"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, Share2 } from "lucide-react";

export default function TicketPage() {
  return (
    <div className="container flex items-center justify-center min-h-[calc(100vh-8rem)] py-10">
      <Card className="w-full max-w-md bg-white border-2 border-dashed border-gray-200 shadow-xl overflow-hidden relative">
        {/* Decorative semi-circles */}
        <div className="absolute top-1/2 left-0 w-8 h-8 -mt-4 -ml-4 rounded-full bg-background border-r-2 border-dashed border-gray-200" />
        <div className="absolute top-1/2 right-0 w-8 h-8 -mt-4 -mr-4 rounded-full bg-background border-l-2 border-dashed border-gray-200" />

        <CardHeader className="bg-primary/5 text-center pb-8 border-b-2 border-dashed border-gray-200">
          <div className="mx-auto w-12 h-12 bg-primary rounded-full flex items-center justify-center mb-4">
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <CardTitle className="text-2xl font-bold text-primary">Booking Confirmed!</CardTitle>
          <CardDescription>Your wash is scheduled.</CardDescription>
        </CardHeader>
        
        <CardContent className="pt-8 space-y-6">
          <div className="space-y-2 text-center">
            <p className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">Service</p>
            <h3 className="text-xl font-bold">Premium Detail</h3>
          </div>

          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <p className="text-xs text-muted-foreground uppercase font-semibold">Date</p>
              <p className="font-medium">Oct 24, 2024</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase font-semibold">Time</p>
              <p className="font-medium">10:00 AM</p>
            </div>
          </div>

          <div className="flex justify-center py-4">
            {/* Simulated QR Code */}
            <div className="w-48 h-48 bg-white border-4 border-gray-900 mx-auto p-2">
                <div className="w-full h-full bg-gray-900 pattern-isometric" />
            </div>
          </div>
          <p className="text-center text-xs text-muted-foreground">
            Scan this code at the terminal upon arrival.
          </p>
        </CardContent>

        <CardFooter className="flex gap-2 justify-center bg-muted/20 py-6">
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" /> Download
          </Button>
          <Button variant="outline" size="sm">
            <Share2 className="mr-2 h-4 w-4" /> Share
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
