import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

export default function Footer() {
  const quickLinks = [
    { name: 'Srisailam Tour Packages', href: '/srisailam' },
    { name: 'Outstation Cabs', href: '/outstation' },
    { name: 'Airport Cabs', href: '/airport' },
    { name: 'Sightseeing Cabs', href: '/sightseeing' },
    { name: 'Hourly Cabs', href: '/hourly' },
    { name: 'Contact Us', href: '/contact' },
  ];

  return (
    <footer className="bg-card border-t mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h3 className="text-2xl font-bold text-primary mb-4">DN Travels</h3>
            <p className="text-muted-foreground mb-4">
              Your trusted travel partner since 1999. Providing reliable and comfortable taxi services across Hyderabad and beyond.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Navigation</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    data-testid={`link-footer-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                    onClick={(e) => {
                      e.preventDefault();
                      console.log(`Navigate to ${link.name}`);
                    }}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <div className="space-y-3">
              <a 
                href="tel:+918985851034" 
                className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-footer-phone"
              >
                <Phone className="w-5 h-5" />
                <span>8985851034</span>
              </a>
              
              <a 
                href="https://wa.me/918985851034" 
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-footer-whatsapp"
              >
                <MessageCircle className="w-5 h-5" />
                <span>WhatsApp: 8985851034</span>
              </a>
              
              <a 
                href="https://maps.google.com" 
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-footer-address"
              >
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <span>11-21-116, NTR Nagar, LB Nagar, Hyderabad, Telangana 500074</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t mt-12 pt-8 text-center text-sm text-muted-foreground">
          <p>DN Travels © 2025. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
