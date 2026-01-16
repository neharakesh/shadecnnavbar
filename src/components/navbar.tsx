"use client"

import React, { useEffect, useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { LucideIcon } from "lucide-react"

/* ----------------------------------
   Local cn utility (registry-safe)
----------------------------------- */
function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(" ")
}

/* ----------------------------------
   Types
----------------------------------- */
export interface NavItem {
  name: string
  url: string
  icon: LucideIcon
}

export interface NavBarProps {
  items: NavItem[]
  className?: string
}

/* ----------------------------------
   Component
----------------------------------- */
export function NavBar({ items, className }: NavBarProps) {
  const [activeTab, setActiveTab] = useState(items?.[0]?.name ?? "")
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
    }

    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  if (!items || items.length === 0) return null

  return (
    <div
      className={cn(
        "fixed bottom-0 sm:top-0 left-1/2 -translate-x-1/2 z-50 mb-6 sm:pt-6",
        className
      )}
    >
      <div className="flex items-center gap-1 bg-background/10 border border-border backdrop-blur-xl px-1 py-1 rounded-full shadow-lg">
        {items.map((item) => {
          const Icon = item.icon
          const isActive = activeTab === item.name

          return (
            <Link
              key={item.name}
              href={item.url}
              onClick={() => setActiveTab(item.name)}
              className={cn(
                "relative flex items-center justify-center gap-2",
                "text-sm font-medium px-5 py-2 rounded-full",
                "transition-colors duration-200",
                "text-foreground/70 hover:text-primary",
                isActive && "text-primary"
              )}
            >
              {/* Desktop label */}
              <span className="hidden md:inline">{item.name}</span>

              {/* Mobile icon */}
              <span className="md:hidden">
                <Icon size={18} strokeWidth={2.5} />
              </span>

              {/* Active indicator */}
              {isActive && (
                <motion.div
                  layoutId="navbar-indicator"
                  className="absolute inset-0 rounded-full bg-primary/10 -z-10"
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 28,
                  }}
                >
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-1 bg-primary rounded-t-full">
                    <div className="absolute w-12 h-6 bg-primary/20 blur-md -top-2 -left-2 rounded-full" />
                    <div className="absolute w-6 h-4 bg-primary/20 blur-sm top-0 left-1 rounded-full" />
                  </div>
                </motion.div>
              )}
            </Link>
          )
        })}
      </div>
    </div>
  )
}
