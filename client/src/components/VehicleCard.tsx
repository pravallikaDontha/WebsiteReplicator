import { Card, CardContent } from "@/components/ui/card";
import { Users } from "lucide-react";

interface VehicleCardProps {
  name: string;
  image: string;
  capacity: string;
}

export default function VehicleCard({ name, image, capacity }: VehicleCardProps) {
  return (
    <Card className="overflow-hidden hover-elevate transition-all duration-300">
      <div className="aspect-video bg-muted flex items-center justify-center p-6">
        <img 
          src={image} 
          alt={name}
          className="w-full h-full object-contain"
        />
      </div>
      <CardContent className="p-6">
        <h3 className="text-xl font-semibold mb-2" data-testid={`text-vehicle-${name.toLowerCase().replace(/\s+/g, '-')}`}>
          {name}
        </h3>
        <div className="flex items-center text-muted-foreground">
          <Users className="w-4 h-4 mr-2" />
          <span className="text-sm">{capacity}</span>
        </div>
      </CardContent>
    </Card>
  );
}
