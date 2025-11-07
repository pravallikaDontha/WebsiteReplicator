import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface ServiceCardProps {
  title: string;
  image: string;
  link?: string;
}

export default function ServiceCard({ title, image, link }: ServiceCardProps) {
  return (
    <Card className="overflow-hidden hover-elevate transition-all duration-300 group">
      <div className="aspect-video overflow-hidden">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <CardContent className="p-6">
        <h3 className="text-xl font-semibold mb-2" data-testid={`text-service-${title.toLowerCase().replace(/\s+/g, '-')}`}>
          {title}
        </h3>
      </CardContent>
      <CardFooter className="px-6 pb-6 pt-0">
        <Button 
          variant="default" 
          className="w-full group"
          data-testid={`button-explore-${title.toLowerCase().replace(/\s+/g, '-')}`}
          onClick={() => link && console.log(`Navigate to ${link}`)}
        >
          Explore
          <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
        </Button>
      </CardFooter>
    </Card>
  );
}
