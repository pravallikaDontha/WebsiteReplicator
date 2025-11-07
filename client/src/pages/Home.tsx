import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import ServiceCard from "@/components/ServiceCard";
import DestinationCard from "@/components/DestinationCard";
import VehicleCard from "@/components/VehicleCard";
import PackageCard from "@/components/PackageCard";
import SectionHeading from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";

import srisailamImage from "@assets/generated_images/Srisailam_temple_pilgrimage_eb09c2d1.png";
import vijayawadaImage from "@assets/generated_images/Vijayawada_city_view_808daf9f.png";
import tirupatiImage from "@assets/generated_images/Tirupati_temple_destination_4e4e6824.png";
import warangalImage from "@assets/generated_images/Warangal_heritage_site_1cea9d0c.png";
import goaImage from "@assets/generated_images/Goa_beach_destination_d6835197.png";
import innovaCrystaImage from "@assets/generated_images/Toyota_Innova_Crysta_vehicle_477413f7.png";
import ertigaImage from "@assets/generated_images/Maruti_Ertiga_vehicle_115c6f01.png";
import etiosImage from "@assets/generated_images/Toyota_Etios_vehicle_aa5f8b39.png";
import tempoImage from "@assets/generated_images/Tempo_Traveller_van_33ead11b.png";

export default function Home() {
  const services = [
    { title: "Srisailam Tour Packages", image: srisailamImage, link: "/srisailam" },
    { title: "Outstation Taxi", image: vijayawadaImage, link: "/outstation" },
    { title: "Sightseeing Cabs", image: warangalImage, link: "/sightseeing" },
    { title: "Hourly Cab Packages", image: tirupatiImage, link: "/hourly" },
    { title: "Airport Taxi", image: goaImage, link: "/airport" },
  ];

  const destinations = [
    { name: "Srisailam", image: srisailamImage },
    { name: "Vijayawada", image: vijayawadaImage },
    { name: "Tirupati", image: tirupatiImage },
    { name: "Warangal", image: warangalImage },
    { name: "Goa", image: goaImage },
    { name: "Bangalore", image: vijayawadaImage },
    { name: "Chennai", image: tirupatiImage },
    { name: "Pune", image: warangalImage },
  ];

  const vehicles = [
    { name: "Toyota Innova Crysta", image: innovaCrystaImage, capacity: "7+1 Seats" },
    { name: "Maruti Ertiga", image: ertigaImage, capacity: "6+1 Seats" },
    { name: "Toyota Etios", image: etiosImage, capacity: "4+1 Seats" },
    { name: "Tempo Traveller", image: tempoImage, capacity: "12 to 28 Seats" },
  ];

  const packages = [
    {
      title: "Hyderabad City Sightseeing",
      image: warangalImage,
      places: ["Charminar", "Salarjung Museum", "Golconda Fort", "Birla Mandir", "Hussain Sagar Lake"],
      includes: ["4 to 40 Seater Vehicles", "All Inclusive: Tolls, Parking, Driver Allowance"]
    },
    {
      title: "Ramoji Film City + Sanghi Temple",
      image: tirupatiImage,
      places: ["Ramoji Film City", "Sanghi Temple"],
      includes: ["Day Tour Package", "4 to 40 Seater Vehicles", "All Inclusive Package"]
    },
    {
      title: "Yadagirigutta + Swarnagiri Temple",
      image: srisailamImage,
      places: ["Yadagirigutta", "Swarnagiri Temple", "Surendrapuri"],
      includes: ["4 to 40 Seater Vehicles", "All Inclusive Package"]
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <Hero />

      <section id="services" className="py-24 px-4 max-w-7xl mx-auto">
        <SectionHeading 
          title="Services We Offer"
          subtitle="Comprehensive travel solutions for all your transportation needs"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              title={service.title}
              image={service.image}
              link={service.link}
            />
          ))}
        </div>
      </section>

      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <Button 
              size="lg"
              data-testid="button-cta-call"
              onClick={() => window.location.href = 'tel:+918985851034'}
            >
              <Phone className="w-5 h-5 mr-2" />
              Call Us: 8985851034
            </Button>
          </div>
        </div>
      </section>

      <section id="destinations" className="py-24 px-4 max-w-7xl mx-auto">
        <SectionHeading 
          title="Popular Outstation Cab Routes From Hyderabad"
          subtitle="Explore amazing destinations with our comfortable and reliable taxi services"
        />
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-8">
          {destinations.map((destination, index) => (
            <DestinationCard
              key={index}
              name={destination.name}
              image={destination.image}
            />
          ))}
        </div>

        <div className="text-center">
          <Button 
            variant="outline" 
            size="lg"
            data-testid="button-explore-all"
            onClick={() => console.log('View all destinations')}
          >
            Explore All Destinations
          </Button>
        </div>
      </section>

      <section className="py-16 bg-card">
        <div className="max-w-4xl mx-auto px-4">
          <SectionHeading title="Outstation Cab Service by DN Travels" />
          
          <div className="prose prose-lg max-w-none text-muted-foreground">
            <p className="mb-6 leading-relaxed">
              DN Travels has been a trusted name for Outstation Cabs in Hyderabad, offering a perfect balance of comfort, safety, and affordability for travelers since 1999. Whether it's a short weekend escape, a business trip, or a family vacation, our outstation cab services ensure a stress-free travel experience with well-maintained vehicles, courteous drivers, and 24/7 booking support.
            </p>
            
            <p className="leading-relaxed">
              Some of the most popular outstation cab routes from Hyderabad include trips to Vijayawada for business and cultural visits, Warangal for heritage explorations, Srisailam for sacred pilgrimages, and Tirupati for spiritual getaways. For leisure travelers, we also provide services on scenic routes such as Bangalore, Goa, and Chennai, offering both convenience and comfort throughout the journey.
            </p>
          </div>
        </div>
      </section>

      <section id="packages" className="py-24 px-4 max-w-7xl mx-auto">
        <SectionHeading 
          title="Popular Sightseeing Cab Packages in Hyderabad"
          subtitle="Discover the best of Hyderabad with our curated tour packages"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {packages.map((pkg, index) => (
            <PackageCard
              key={index}
              title={pkg.title}
              image={pkg.image}
              places={pkg.places}
              includes={pkg.includes}
            />
          ))}
        </div>
      </section>

      <section id="fleet" className="py-24 px-4 max-w-7xl mx-auto bg-card">
        <SectionHeading 
          title="Our Awesome Fleet of Vehicles"
          subtitle="Choose from our range of well-maintained, comfortable vehicles"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {vehicles.map((vehicle, index) => (
            <VehicleCard
              key={index}
              name={vehicle.name}
              image={vehicle.image}
              capacity={vehicle.capacity}
            />
          ))}
        </div>
      </section>

      <section className="py-24 px-4 max-w-4xl mx-auto">
        <SectionHeading title="Book a Taxi Service in Hyderabad with DN Travels" />
        
        <div className="space-y-8 text-muted-foreground">
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-3">Finding a Cab in Hyderabad</h3>
            <p className="leading-relaxed">
              Booking a cab in Hyderabad has never been easier. DN Travels provides an effortless online booking system, allowing you to reserve a taxi in just a few clicks. Whether you need a cab for sightseeing, business meetings, or family outings, DN Travels has got you covered. With professional drivers and 24/7 availability, you can explore Hyderabad with complete peace of mind.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-foreground mb-3">Airport Cabs in Hyderabad</h3>
            <p className="leading-relaxed">
              DN Travels provides reliable and punctual airport taxi services in Hyderabad, ensuring a hassle-free transfer to and from Rajiv Gandhi International Airport. Whether you have an early morning flight or a late-night arrival, DN Travels guarantees on-time pickups and drop-offs with professional chauffeurs and competitive pricing.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-foreground mb-3">Hourly Cab Packages</h3>
            <p className="leading-relaxed">
              For those who need a cab for a few hours, DN Travels offers convenient hourly rental packages in Hyderabad. Whether you have multiple meetings, need to run errands, or want a chauffeur-driven car for a special occasion, you can book a cab for flexible durations with affordable pricing.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
