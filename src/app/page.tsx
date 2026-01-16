"use client"

import { Home, User, Settings } from "lucide-react"
import { NavBar } from "@/components/navbar"

export default function Page() {
  return (
    <main className="min-h-screen bg-background flex items-center justify-center">
      <h1 className="text-4xl font-bold">Home Page</h1>

      <NavBar
        items={[
          {
            name: "Home",
            url: "/",
            icon: Home,
          },
          {
            name: "Profile",
            url: "/",
            icon: User,
          },
          {
            name: "Settings",
            url: "/",
            icon: Settings,
          },
        ]}
      />
    </main>
  )
}
