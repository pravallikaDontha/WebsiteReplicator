import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Phone } from "lucide-react";

interface PackageCardProps {
  title: string;
  image: string;
  places: string[];
  includes?: string[];
}

export default function PackageCard({ title, image, places, includes }: PackageCardProps) {
  return (
    <Card className="overflow-hidden hover-elevate transition-all duration-300">
      <div className="aspect-video overflow-hidden">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>
      <CardContent className="p-6">
        <h3 className="text-xl font-semibold mb-4" data-testid={`text-package-${title.toLowerCase().replace(/\s+/g, '-')}`}>
          {title}
        </h3>
        
        <div className="space-y-3">
          <div>
            <div className="flex items-start gap-2 text-sm">
              <MapPin className="w-4 h-4 mt-0.5 text-muted-foreground flex-shrink-0" />
              <p className="text-muted-foreground leading-relaxed">
                {places.join(' + ')}
              </p>
            </div>
          </div>
          
          {includes && includes.length > 0 && (
            <ul className="text-sm text-muted-foreground space-y-1">
              {includes.map((item, index) => (
                <li key={index} className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </CardContent>
      <CardFooter className="px-6 pb-6 pt-0">
        <Button 
          variant="default" 
          className="w-full"
          data-testid={`button-call-package-${title.toLowerCase().replace(/\s+/g, '-')}`}
          onClick={() => window.location.href = 'tel:+918985851034'}
        >
          <Phone className="w-4 h-4 mr-2" />
          Call Us: 8985851034
        </Button>
      </CardFooter>
    </Card>
  );
}
