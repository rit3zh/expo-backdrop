"use client"

import type { JSX } from "react"
import { useSyncExternalStore } from "react"
import { flushSync } from "react-dom"
import { MonitorIcon, MoonIcon, SunIcon } from "lucide-react"
import { motion } from "motion/react"
import { useTheme } from "next-themes"

import { cn } from "@/lib/cn"
import { cancelPreparedRipple, prepareRipple, rippleTheme } from "@/lib/theme-ripple"

function centerOf(element: Element) {
  const box = element.getBoundingClientRect()
  return { x: box.left + box.width / 2, y: box.top + box.height / 2 }
}

function ThemeOption({
  icon,
  value,
  isActive,
  onClick,
}: {
  icon: JSX.Element
  value: string
  isActive?: boolean
  onClick: (value: string, button: HTMLButtonElement) => void
}) {
  return (
    <button
      type="button"
      data-active={isActive}
      className="relative flex size-8 items-center max-sm:size-7 justify-center rounded-full text-muted-foreground transition-[color] hover:text-foreground data-[active=true]:text-foreground [&_svg]:size-4"
      role="radio"
      aria-checked={isActive}
      aria-label={`Switch to ${value} theme`}
      onPointerEnter={(event) => !isActive && prepareRipple(centerOf(event.currentTarget))}
      onPointerLeave={cancelPreparedRipple}
      onClick={(event) => onClick(value, event.currentTarget)}
    >
      {icon}

      {isActive && (
        <motion.span
          layoutId="theme-option"
          transition={{ type: "spring", bounce: 0.3, duration: 0.6 }}
          className="absolute inset-0 rounded-full border"
        />
      )}
    </button>
  )
}

const THEME_OPTIONS = [
  {
    icon: <MonitorIcon />,
    value: "system",
  },
  {
    icon: <SunIcon />,
    value: "light",
  },
  {
    icon: <MoonIcon />,
    value: "dark",
  },
]

function ThemeSwitcher({ className }: { className?: string }) {
  const { theme, resolvedTheme, systemTheme, setTheme } = useTheme()

  function pick(value: string, button: HTMLButtonElement) {
    const next = value === "system" ? systemTheme : value
    // Nothing on the page changes color, so there's nothing to ripple.
    if (next === resolvedTheme) return setTheme(value)

    rippleTheme(centerOf(button), () => flushSync(() => setTheme(value)))
  }

  const isMounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  )

  if (!isMounted) {
    return <div className={cn("flex h-8 w-24 max-sm:h-7 max-sm:w-21", className)} />
  }

  return (
    <motion.div
      key={String(isMounted)}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className={cn(
        "inline-flex items-center overflow-clip rounded-full bg-background inset-ring-1 inset-ring-border",
        className
      )}
      role="radiogroup"
      aria-label="Theme"
    >
      {THEME_OPTIONS.map((option) => (
        <ThemeOption
          key={option.value}
          icon={option.icon}
          value={option.value}
          isActive={theme === option.value}
          onClick={pick}
        />
      ))}
    </motion.div>
  )
}

export { ThemeSwitcher }
