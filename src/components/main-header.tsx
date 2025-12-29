
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState, useEffect } from "react";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import {
  Menu,
  Briefcase,
  Users,
  GraduationCap,
  BarChart,
  CircleUser,
  Award,
  IdCard,
  BookMarked
} from "lucide-react";
import { Logo } from "./logo";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "./language-switcher";
import { useLanguage } from "@/hooks/use-language";
import { useUserStore } from "@/hooks/use-user-store";

const navItemsList = [
    { href: "/jobs", i18nKey: 'nav_jobs', icon: Briefcase },
    { href: "/learning", i18nKey: 'nav_learning', icon: GraduationCap },
    { href: "/courses-by-govt", i18nKey: 'nav_courses_by_govt', icon: BookMarked },
    { href: "/skill-credentials", i18nKey: 'nav_skill_credentials', icon: Award },
    { href: "/digital-id", i18nKey: 'nav_digital_id', icon: IdCard },
    { href: "/analytics", i18nKey: 'nav_analytics', icon: BarChart },
    { href: "/community", i18nKey: 'nav_community', icon: Users },
];

const NavLinks = () => {
    const pathname = usePathname();
    const { t } = useLanguage();
  
    const isActive = (href: string) => {
      return pathname === href;
    }

    return (
        <nav className="hidden md:flex items-center space-x-4 text-sm font-medium">
          {navItemsList.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "font-bold transition-colors hover:text-foreground/80",
                isActive(item.href)
                  ? "text-foreground"
                  : "text-foreground/60"
              )}
            >
              {t(item.i18nKey as any)}
            </Link>
          ))}
        </nav>
    )
}

const MobileNav = () => {
  const { t } = useLanguage();
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label="Toggle navigation menu"
        >
          <Menu className="h-6 w-6" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-[300px] sm:w-[400px]">
        <nav className="flex h-full flex-col p-6">
          <Link href="/" className="mb-8 flex items-center space-x-2">
            <Logo />
            <span className="font-bold">Gramin Jobs Connect</span>
          </Link>
          <div className="flex-1 space-y-2">
            {navItemsList.map((item) => (
              <SheetClose asChild key={item.href}>
                <Link
                  href={item.href}
                  className="flex items-center space-x-3 rounded-md p-2 font-bold hover:bg-muted"
                >
                  <item.icon className="h-5 w-5 text-muted-foreground" />
                  <span>{t(item.i18nKey as any)}</span>
                </Link>
              </SheetClose>
            ))}
          </div>
        </nav>
      </SheetContent>
    </Sheet>
  );
};


const UserAuth = () => {
  const { user, clearUser } = useUserStore();

  if (!user) {
    return (
      <Link href="/login">
        <Button variant="outline" size="sm">Login</Button>
      </Link>
    )
  }

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm font-medium hidden sm:inline-block">{user}</span>
      <Button variant="outline" size="sm" onClick={clearUser}>Logout</Button>
    </div>
  )
}

export function MainHeader() {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm">
      <div className="container flex h-16 items-center">
        <div className="flex items-center mr-4">
            <div className="md:hidden mr-2">
                 {mounted ? <MobileNav /> : <div className="w-10 h-10" />}
            </div>
            <Link href="/" className="flex items-center space-x-2">
                <Logo />
                <span className="hidden sm:inline-block font-bold">Gramin Jobs Connect</span>
            </Link>
        </div>
        
        {mounted ? <NavLinks /> : <div className="hidden md:block h-8 w-[580px]" /> }
        
        <div className="flex flex-1 items-center justify-end space-x-2">
           <LanguageSwitcher />
           {mounted ? <UserAuth /> : (
             <Button variant="outline" size="sm" disabled>Login</Button>
           )}
           <Link href="/profile">
            <Button variant="ghost" size="icon" aria-label="Profile">
              <CircleUser className="h-6 w-6" />
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
