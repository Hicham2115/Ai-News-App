"use client";

import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { api } from "@/lib/axios";

type Period = "daily" | "weekly";

export function useSendDigest() {
  return useMutation({
    mutationFn: async (period: Period) => {
      const { data } = await api.post<{ sent: number }>("/api/trigger", { period });
      return { period, ...data };
    },
    onSuccess: (data) => {
      toast.success(`Sent ${data.period} digest with ${data.sent} article(s)`);
    },
    onError: (error) => {
      toast.error(error instanceof Error ? error.message : "Failed to send digest");
    },
  });
}
