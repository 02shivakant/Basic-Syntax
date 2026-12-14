"use client";

import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { ChevronDown, Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/layout/logo";
import { MagneticButton } from "@/components/motion/magnetic-button";
import { buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ctaLink, navItems, type NavLink } from "@/data/site";
import { cn } from "@/lib/utils";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

const linkClass = (active: boolean) =>
  cn(
    "relative isolate rounded-full px-3.5 py-2 text-sm font-medium outline-none transition-colors",
    active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
  );

function ActivePill() {
  return (
    <motion.span
      layoutId="nav-pill"
      className="absolute inset-0 -z-10 rounded-full bg-white/10"
      transition={{ type: "spring", stiffness: 380, damping: 32 }}
    />
  );
}

const mobileLinks: NavLink[] = navItems.flatMap((i) => ("children" in i ? i.children : [i]));

export function Navbar() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > prev && y > 160 && !menuOpen);
  });

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5"
      animate={{ y: hidden ? "-120%" : "0%" }}
      transition={{ duration: reduce ? 0 : 0.35, ease: EASE }}
    >
      <div
        className={cn(
          "mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 rounded-full border py-2 pl-4 pr-2 transition-[background-color,border-color,box-shadow] duration-300",
          scrolled ? "glass" : "border-transparent",
        )}
      >
        <Logo />

        <nav aria-label="Primary" className="hidden items-center gap-1 xl:flex">
          {navItems.map((item) => {
            if ("children" in item) {
              const active = item.children.some((c) => isActive(pathname, c.href));
              return (
                <DropdownMenu key={item.label}>
                  <DropdownMenuTrigger className={cn(linkClass(active), "group inline-flex items-center gap-1")}>
                    {active && <ActivePill />}
                    {item.label}
                    <ChevronDown className="size-3.5 transition-transform group-data-[state=open]:rotate-180" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="end"
                    sideOffset={12}
                    className="min-w-44 rounded-2xl border-border bg-popover/95 p-1.5 backdrop-blur-xl"
                  >
                    {item.children.map((c) => (
                      <DropdownMenuItem
                        key={c.href}
                        asChild
                        className="cursor-pointer rounded-xl px-3 py-2 text-sm focus:bg-white/10"
                      >
                        <Link href={c.href}>{c.label}</Link>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              );
            }
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={linkClass(active)}
              >
                {active && <ActivePill />}
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden xl:block">
            <MagneticButton>
              <Link href={ctaLink.href} className={buttonVariants({ variant: "gradient", size: "sm" })}>
                {ctaLink.label}
              </Link>
            </MagneticButton>
          </div>

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger
              aria-label="Open menu"
              className="grid size-10 place-items-center rounded-full border border-border bg-white/5 transition-colors hover:bg-white/10 xl:hidden"
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[88%] max-w-sm gap-0 border-l border-border bg-background/95 p-0 backdrop-blur-2xl"
            >
              <SheetHeader className="border-b border-border p-5">
                <SheetTitle asChild>
                  <div>
                    <SheetClose asChild>
                      <Logo />
                    </SheetClose>
                  </div>
                </SheetTitle>
                <SheetDescription className="sr-only">Site navigation</SheetDescription>
              </SheetHeader>

              <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-3 py-4">
                <ul className="space-y-1">
                  {mobileLinks.map((l, i) => {
                    const active = isActive(pathname, l.href);
                    return (
                      <motion.li
                        key={l.href}
                        initial={reduce ? false : { opacity: 0, x: 28 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.08 + i * 0.05, duration: 0.4, ease: EASE }}
                      >
                        <SheetClose asChild>
                          <Link
                            href={l.href}
                            aria-current={active ? "page" : undefined}
                            className="flex items-baseline gap-3 rounded-2xl px-3 py-3 transition-colors hover:bg-white/5"
                          >
                            <span className="font-mono text-xs text-muted-foreground">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            <span
                              className={cn(
                                "font-heading text-2xl font-semibold",
                                active ? "gradient-text" : "text-foreground",
                              )}
                            >
                              {l.label}
                            </span>
                          </Link>
                        </SheetClose>
                      </motion.li>
                    );
                  })}
                </ul>
              </nav>

              <div className="border-t border-border p-5">
                <SheetClose asChild>
                  <Link
                    href={ctaLink.href}
                    className={cn(buttonVariants({ variant: "gradient", size: "lg" }), "w-full")}
                  >
                    {ctaLink.label}
                  </Link>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  );
}