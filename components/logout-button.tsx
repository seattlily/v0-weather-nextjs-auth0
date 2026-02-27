"use client"

import { Button } from "@/components/ui/button"

export default function LogoutButton() {
  return (
    <a href="/auth/logout">
      <Button
        variant="ghost"
        size="sm"
        className="rounded-xl text-xs text-[#94a3b8] hover:text-[#ef4444]"
      >
        Log out
      </Button>
    </a>
  )
}
