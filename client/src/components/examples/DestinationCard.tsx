import DestinationCard from '../DestinationCard';
import srisailamImage from '@assets/generated_images/Srisailam_temple_pilgrimage_eb09c2d1.png';

export default function DestinationCardExample() {
  return (
    <div className="p-8 max-w-xs">
      <DestinationCard 
        name="Srisailam"
        image={srisailamImage}
      />
    </div>
  );
}
