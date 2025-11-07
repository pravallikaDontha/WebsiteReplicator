import { Card } from "@/components/ui/card";

interface DestinationCardProps {
  name: string;
  image: string;
}

export default function DestinationCard({ name, image }: DestinationCardProps) {
  return (
    <Card 
      className="overflow-hidden hover-elevate transition-all duration-300 cursor-pointer group h-48"
      data-testid={`card-destination-${name.toLowerCase().replace(/\s+/g, '-')}`}
      onClick={() => console.log(`View ${name} details`)}
    >
      <div className="relative h-full">
        <img 
          src={image} 
          alt={name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="text-white text-lg font-semibold" data-testid={`text-destination-${name.toLowerCase().replace(/\s+/g, '-')}`}>
            {name}
          </h3>
        </div>
      </div>
    </Card>
  );
}
