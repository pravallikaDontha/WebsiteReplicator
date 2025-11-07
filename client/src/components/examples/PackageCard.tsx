import PackageCard from '../PackageCard';
import srisailamImage from '@assets/generated_images/Srisailam_temple_pilgrimage_eb09c2d1.png';

export default function PackageCardExample() {
  return (
    <div className="p-8 max-w-sm">
      <PackageCard 
        title="Hyderabad City Sightseeing"
        image={srisailamImage}
        places={['Charminar', 'Golconda Fort', 'Hussain Sagar Lake', 'Birla Mandir']}
        includes={[
          '4 to 40 Seater Vehicles',
          'All Inclusive Package: Tolls, Parking, Driver Allowance'
        ]}
      />
    </div>
  );
}
