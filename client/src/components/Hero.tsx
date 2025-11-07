import { Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/Hero_background_scenic_drive_4970a896.png";

export default function Hero() {
  return (
    <div className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      </div>
      
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="mb-6">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            DN Travels
          </h1>
          <p className="text-xl md:text-2xl text-white/90 font-medium">
            Your Trusted Travel Partner Since 1999
          </p>
        </div>
        
        <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
          Experience comfortable and reliable taxi services across Hyderabad and beyond. 
          Professional drivers, well-maintained vehicles, and 24/7 support.
        </p>
        
        <div className="flex flex-wrap gap-4 justify-center">
          <Button 
            size="lg" 
            className="bg-white/95 backdrop-blur-sm text-foreground border border-white/20 hover:bg-white text-lg px-8"
            data-testid="button-call-now"
            onClick={() => window.location.href = 'tel:+918985851034'}
          >
            <Phone className="w-5 h-5 mr-2" />
            Call Now: 8985851034
          </Button>
          
          <Button 
            size="lg"
            variant="outline"
            className="bg-white/10 backdrop-blur-sm text-white border-white/30 hover:bg-white/20 text-lg px-8"
            data-testid="button-whatsapp"
            onClick={() => window.open('https://wa.me/918985851034', '_blank')}
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            WhatsApp Us
          </Button>
        </div>
      </div>
    </div>
  );
}
