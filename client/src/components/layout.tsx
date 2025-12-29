import { Link, useLocation } from "wouter";
import { ShoppingBag, Menu, Search, User, X } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/store";
import { logoImage } from "@/lib/data";
import { motion, AnimatePresence } from "framer-motion";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const { cartCount } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/shop", label: "Shop" },
    { href: "/shop?category=fashion", label: "Fashion" },
    { href: "/shop?category=furniture", label: "Furniture" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans text-foreground selection:bg-primary/20">
      {/* Top Bar */}
      <div className="bg-primary text-primary-foreground py-2 text-xs text-center font-medium tracking-wide">
        FREE SHIPPING ON ORDERS OVER ₦100,000 | NATIONWIDE DELIVERY
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          {/* Mobile Menu */}
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] sm:w-[400px]">
              <nav className="flex flex-col gap-6 mt-10">
                {navLinks.map((link) => (
                  <Link 
                    key={link.href} 
                    href={link.href}
                    className="text-lg font-medium hover:text-primary transition-colors cursor-pointer"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group cursor-pointer">
              <img 
                src={logoImage} 
                alt="Dheelarh's Collection" 
                className="h-12 w-auto object-contain transition-transform group-hover:scale-105" 
              />
              <span className="hidden md:block font-serif text-xl font-bold tracking-tight">
                Dheelarh's<span className="text-secondary">.</span>
              </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-primary cursor-pointer ${location === link.href ? 'text-primary' : 'text-muted-foreground'}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Icons */}
          <div className="flex items-center gap-2 md:gap-4">
            <Button variant="ghost" size="icon" className="hidden md:flex text-muted-foreground hover:text-primary">
              <Search className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="hidden md:flex text-muted-foreground hover:text-primary">
              <User className="h-5 w-5" />
            </Button>
            <Link href="/cart">
              <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-primary">
                <ShoppingBag className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-secondary ring-2 ring-background animate-pulse" />
                )}
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <h3 className="font-serif text-2xl font-bold">Dheelarh's.</h3>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Curating luxury and style for the modern individual. From exquisite furniture to fashion-forward apparel.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 text-secondary">Shop</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/80">
              <li><Link href="/shop?category=furniture" className="hover:text-secondary transition-colors cursor-pointer">Furniture</Link></li>
              <li><Link href="/shop?category=fashion" className="hover:text-secondary transition-colors cursor-pointer">Fashion</Link></li>
              <li><Link href="/shop?category=shoes" className="hover:text-secondary transition-colors cursor-pointer">Shoes</Link></li>
              <li><Link href="/shop?category=bags" className="hover:text-secondary transition-colors cursor-pointer">Accessories</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-secondary">Company</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/80">
              <li><Link href="/about" className="hover:text-secondary transition-colors cursor-pointer">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-secondary transition-colors cursor-pointer">Contact</Link></li>
              <li><Link href="/terms" className="hover:text-secondary transition-colors cursor-pointer">Terms & Conditions</Link></li>
              <li><Link href="/privacy" className="hover:text-secondary transition-colors cursor-pointer">Privacy Policy</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-secondary">Newsletter</h4>
            <p className="text-sm text-primary-foreground/80 mb-4">Subscribe to receive updates, access to exclusive deals, and more.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-primary-foreground/10 border border-primary-foreground/20 rounded px-3 py-2 text-sm w-full focus:outline-none focus:border-secondary text-primary-foreground placeholder:text-primary-foreground/50"
              />
              <Button variant="secondary" size="sm">Subscribe</Button>
            </div>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-16 pt-8 border-t border-primary-foreground/10 text-center text-xs text-primary-foreground/60">
          © {new Date().getFullYear()} Dheelarh's Collection. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
