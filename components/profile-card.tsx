"use client"

import Image from "next/image"

interface ProfileCardProps {
  name: string | null
  email: string | null
  picture: string | null
}

export default function ProfileCard({ name, email, picture }: ProfileCardProps) {
  return (
    <div className="flex items-center gap-2">
      {picture ? (
        <Image
          src={picture}
          alt={name ?? "User avatar"}
          width={28}
          height={28}
          className="rounded-full"
        />
      ) : (
        <div className="flex size-7 items-center justify-center rounded-full bg-[#e2e8f0] text-xs font-medium text-[#64748b]">
          {(name ?? email ?? "U").charAt(0).toUpperCase()}
        </div>
      )}
      <span className="hidden text-sm text-[#64748b] sm:inline">
        {name ?? email}
      </span>
    </div>
  )
}
