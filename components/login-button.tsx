"use client"

import { Button } from "@/components/ui/button"

export default function LoginButton({ className }: { className?: string }) {
  return (
    <a href="/auth/login">
      <Button
        size="lg"
        className={className ?? "rounded-xl bg-[#1e293b] px-8 text-white hover:bg-[#334155]"}
      >
        Log In
      </Button>
    </a>
  )
}
