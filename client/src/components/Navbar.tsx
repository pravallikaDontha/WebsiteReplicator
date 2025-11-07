import { Phone, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Destinations', href: '#destinations' },
    { name: 'Fleet', href: '#fleet' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <h2 className="text-2xl font-bold text-primary">DN Travels</h2>
          </div>
          
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-foreground hover-elevate active-elevate-2 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                data-testid={`link-nav-${link.name.toLowerCase()}`}
                onClick={(e) => {
                  e.preventDefault();
                  console.log(`Navigate to ${link.name}`);
                }}
              >
                {link.name}
              </a>
            ))}
            
            <Button 
              size="sm"
              data-testid="button-nav-call"
              onClick={() => window.location.href = 'tel:+918985851034'}
            >
              <Phone className="w-4 h-4 mr-2" />
              8985851034
            </Button>
          </div>

          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t bg-background">
          <div className="px-4 py-4 space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block px-3 py-2 rounded-md text-base font-medium hover-elevate active-elevate-2"
                data-testid={`link-mobile-${link.name.toLowerCase()}`}
                onClick={(e) => {
                  e.preventDefault();
                  console.log(`Navigate to ${link.name}`);
                  setMobileMenuOpen(false);
                }}
              >
                {link.name}
              </a>
            ))}
            <Button 
              className="w-full mt-4"
              data-testid="button-mobile-call"
              onClick={() => window.location.href = 'tel:+918985851034'}
            >
              <Phone className="w-4 h-4 mr-2" />
              Call: 8985851034
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
