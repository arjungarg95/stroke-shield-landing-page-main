"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Menu, X, Instagram } from "lucide-react";

const navLinks = [
  { name: "Awareness", href: "/awareness" },
  { name: "The Crisis", href: "/crisis" },
  { name: "Technology", href: "/technology" },
  { name: "The Science", href: "/science" },
  { name: "Impact", href: "/impact" },
  { name: "Achievements", href: "/achievements" },
  { name: "Research", href: "/research" },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed z-50 transition-all duration-500 ${
        isScrolled ? "top-4 left-4 right-4" : "top-0 left-0 right-0"
      }`}
    >
      <nav
        className={`mx-auto transition-all duration-500 ${
          isScrolled || isMobileMenuOpen
            ? "bg-background/80 backdrop-blur-xl border border-primary/15 rounded-2xl shadow-lg shadow-primary/5 max-w-[1280px]"
            : "bg-transparent max-w-[1400px]"
        }`}
      >
        <div
          className={`flex items-center justify-between gap-4 transition-all duration-500 px-6 lg:px-8 ${
            isScrolled ? "min-h-14 py-2" : "min-h-20 py-2"
          }`}
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group shrink-0" aria-label="StrokeShield home">
            <div className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-background/90 p-1 shadow-sm ring-1 ring-primary/10">
              <Image
                src="/actual_logo.png"
                alt="StrokeShield logo"
                width={48}
                height={48}
                className="h-full w-full object-cover scale-[1.4]"
                priority
              />
            </div>
            <span className={`font-display tracking-tight transition-all duration-500 ${isScrolled ? "text-xl" : "text-2xl"}`}>
              StrokeShield
            </span>
            <span className={`text-primary/70 font-mono transition-all duration-500 ${isScrolled ? "text-[10px] mt-0.5" : "text-xs mt-1"}`}>
              ™
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-5 lg:gap-8 flex-1 justify-center min-w-0 px-4">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`whitespace-nowrap text-sm transition-colors duration-300 relative group ${
                    active ? "text-primary" : "text-foreground/70 hover:text-foreground"
                  }`}
                >
                  {link.name}
                  <span
                    className={`absolute -bottom-1 left-0 h-px bg-primary transition-all duration-300 ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4 shrink-0">
            <a
              href="https://www.instagram.com/stroke.shield"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="StrokeShield on Instagram"
              className="flex items-center justify-center h-8 w-8 rounded-full text-foreground/70 hover:text-primary hover:bg-primary/10 transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <Link
              href="/research"
              className={`whitespace-nowrap text-foreground/70 hover:text-foreground transition-all duration-500 ${isScrolled ? "text-xs" : "text-sm"}`}
            >
              Read the paper
            </Link>
            <Button
              size="sm"
              className={`bg-primary hover:bg-primary/90 text-primary-foreground rounded-full transition-all duration-500 ${isScrolled ? "px-4 h-8 text-xs" : "px-6"}`}
              asChild
            >
              <Link href="/contact">Partner with us</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2"
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu - Full Screen Overlay */}
      <div
        className={`md:hidden fixed inset-0 bg-background z-40 transition-all duration-500 ${
          isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        style={{ top: 0 }}
      >
        <div className="absolute inset-0 aura-navy opacity-60 pointer-events-none" />
        <div className="relative flex flex-col h-full px-8 pt-28 pb-8">
          <div className="flex-1 flex flex-col justify-center gap-6">
            {navLinks.map((link, i) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-5xl font-display transition-all duration-500 ${
                    active ? "text-primary" : "text-foreground hover:text-primary"
                  } ${isMobileMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                  style={{ transitionDelay: isMobileMenuOpen ? `${i * 70}ms` : "0ms" }}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          <div
            className={`flex items-center justify-center gap-2 pt-6 transition-all duration-500 ${
              isMobileMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: isMobileMenuOpen ? "280ms" : "0ms" }}
          >
            <a
              href="https://www.instagram.com/stroke.shield"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-2 text-foreground/70 hover:text-primary transition-colors text-sm"
            >
              <Instagram className="w-4 h-4" />
              @stroke.shield
            </a>
          </div>

          <div
            className={`flex gap-4 pt-6 border-t border-primary/15 transition-all duration-500 ${
              isMobileMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: isMobileMenuOpen ? "320ms" : "0ms" }}
          >
            <Button variant="outline" className="flex-1 rounded-full h-14 text-base border-primary/30" onClick={() => setIsMobileMenuOpen(false)} asChild>
              <Link href="/awareness">Awareness</Link>
            </Button>
            <Button className="flex-1 bg-primary text-primary-foreground rounded-full h-14 text-base" onClick={() => setIsMobileMenuOpen(false)} asChild>
              <Link href="/contact">Partner with us</Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
