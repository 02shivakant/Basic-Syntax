"use client";

import { Check, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setStatus("loading");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "newsletter", email }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("done");
      setEmail("");
      toast.success("You're in! Watch your inbox.");
    } catch {
      setStatus("idle");
      toast.error("Couldn't subscribe right now. Please try again.");
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex gap-2">
      <Input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@college.edu"
        aria-label="Email address"
        autoComplete="email"
        className="h-11 rounded-full border-border bg-white/5 px-4"
      />
      <Button
        type="submit"
        variant="gradient"
        size="icon"
        className="size-11"
        aria-label="Subscribe"
        disabled={status === "loading"}
      >
        {status === "loading" ? (
          <span className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
        ) : status === "done" ? (
          <Check />
        ) : (
          <Send />
        )}
      </Button>
    </form>
  );
}