import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

const CATEGORIES = [
  "Technology",
  "Lifestyle",
  "Business",
  "Education",
  "Real Estate"
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [location] = useLocation();

  // Handle scroll effect for sticky header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  // Helper to check if link is active
  const isActive = (path: string) => {
    if (path === "/" && location === "/") return true;
    if (path !== "/" && location.startsWith(path)) return true;
    return false;
  };

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-300 border-b border-border/40 backdrop-blur-md ${
        isScrolled ? "bg-background/95 shadow-sm py-3" : "bg-background py-5"
      }`}
    >
      <div className="container-wide flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-2">
          <div className="h-8 w-8 bg-primary text-primary-foreground flex items-center justify-center font-display font-bold text-xl rounded-sm">
            E
          </div>
          <span className="font-display font-bold text-2xl tracking-tight text-foreground group-hover:opacity-80 transition-opacity">
            Editorial
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <Link 
            href="/" 
            className={`nav-link ${isActive("/") && location === "/" ? "active" : ""}`}
          >
            Home
          </Link>
          <Link 
            href="/blog" 
            className={`nav-link ${isActive("/blog") && location === "/blog" ? "active" : ""}`}
          >
            All Posts
          </Link>
          {CATEGORIES.slice(0, 3).map((cat) => (
            <Link 
              key={cat} 
              href={`/category/${cat}`}
              className={`nav-link ${isActive(`/category/${cat}`) ? "active" : ""}`}
            >
              {cat}
            </Link>
          ))}
          <Button variant="outline" className="ml-2 font-medium" asChild>
            <Link href="/about">About</Link>
          </Button>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 text-foreground hover:bg-secondary rounded-full transition-colors"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-background border-b border-border animate-in slide-in-from-top-2">
          <nav className="flex flex-col p-6 space-y-4">
            <Link href="/" className="text-lg font-medium" onClick={() => setIsOpen(false)}>
              Home
            </Link>
            <Link href="/blog" className="text-lg font-medium" onClick={() => setIsOpen(false)}>
              Latest Posts
            </Link>
            <div className="h-px bg-border my-2" />
            <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
              Categories
            </span>
            {CATEGORIES.map((cat) => (
              <Link 
                key={cat} 
                href={`/category/${cat}`}
                className="text-base text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {cat}
              </Link>
            ))}
            <div className="pt-4">
              <Button className="w-full" asChild>
                <Link href="/contact" onClick={() => setIsOpen(false)}>Contact Us</Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
