import ServiceCard from '../ServiceCard';
import srisailamImage from '@assets/generated_images/Srisailam_temple_pilgrimage_eb09c2d1.png';

export default function ServiceCardExample() {
  return (
    <div className="p-8 max-w-sm">
      <ServiceCard 
        title="Srisailam Tour Packages"
        image={srisailamImage}
        link="/srisailam"
      />
    </div>
  );
}
