"use client";

import { Mail, Send, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useSendDigest } from "@/hooks/use-send-digest";

export default function DashboardPage() {
  const sendDigest = useSendDigest();

  return (
    <main className="min-h-screen flex items-center justify-center p-6 bg-secondary/40">
      <Card className="w-full max-w-md">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Mail className="h-5 w-5" />
            <CardTitle>AI News Digest</CardTitle>
          </div>
          <CardDescription>
            This runs automatically every day and every Monday. Use the buttons below to send
            a digest right now, for testing.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <Button
            onClick={() => sendDigest.mutate("daily")}
            disabled={sendDigest.isPending}
            className="w-full"
          >
            <Send className="h-4 w-4 mr-2" />
            Send daily digest now
          </Button>
          <Button
            onClick={() => sendDigest.mutate("weekly")}
            disabled={sendDigest.isPending}
            variant="outline"
            className="w-full"
          >
            <Calendar className="h-4 w-4 mr-2" />
            Send weekly digest now
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
