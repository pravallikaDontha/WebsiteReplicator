import VehicleCard from '../VehicleCard';
import innovaImage from '@assets/generated_images/Toyota_Innova_Crysta_vehicle_477413f7.png';

export default function VehicleCardExample() {
  return (
    <div className="p-8 max-w-sm">
      <VehicleCard 
        name="Toyota Innova Crysta"
        image={innovaImage}
        capacity="7+1 Seats"
      />
    </div>
  );
}
