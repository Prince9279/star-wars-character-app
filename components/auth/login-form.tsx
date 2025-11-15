"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/lib/auth-context";

export function LoginForm() {
  const [email, setEmail] = useState("demo@starwars.com");
  const [password, setPassword] = useState("demo123");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Mock credentials
      if (email === "demo@starwars.com" && password === "demo123") {
        login({ email, name: "Star Wars Fan" });
        toast({
          title: "Success!",
          description: "Logged in successfully",
        });
      } else {
        toast({
          title: "Error",
          description: "Invalid credentials. Use demo@starwars.com / demo123",
          variant: "destructive",
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm mb-2" style={{ color: "var(--color-text-muted)" }}>
          Email
        </label>
        <Input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            backgroundColor: "var(--color-secondary)",
            borderColor: "var(--color-border)",
            color: "var(--color-text-light)"
          }}
          placeholder="demo@starwars.com"
        />
      </div>
      <div>
        <label className="block text-sm mb-2" style={{ color: "var(--color-text-muted)" }}>
          Password
        </label>
        <Input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            backgroundColor: "var(--color-secondary)",
            borderColor: "var(--color-border)",
            color: "var(--color-text-light)"
          }}
          placeholder="demo123"
        />
      </div>
      <Button
        type="submit"
        disabled={isLoading}
        style={{
          width: "100%",
          backgroundColor: "var(--color-primary)",
          color: "var(--color-secondary)",
        }}
      >
        {isLoading ? "Logging in..." : "Login"}
      </Button>
      <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>
        Demo: demo@starwars.com / demo123
      </p>
    </form>
  );
}
