import { useParams } from "react-router-dom";

import { properties } from "../data/properties";
import { propertySalesData } from "../data/propertySalesData";

import PropertyHeroSlider from "../components/properties/PropertyHeroSlider";
import PropertySalesShowcase from "../components/properties/PropertySalesShowcase";

const PropertyDetails = () => {
  const { id } = useParams();

  // Find listing by URL ID
  const listing = properties?.find(
    (item) => String(item?.id) === String(id)
  );

  // Get matching sales data directly by ID
  const property = propertySalesData?.[String(id)];

  console.log("URL ID:", id);
  console.log("Listing:", listing);
  console.log("Property Data:", property);

  if (!listing) {
    return <div>Property Not Found</div>;
  }

  if (!property) {
    return <div>Property Information Not Available</div>;
  }

  return (
    <main>
      <PropertyHeroSlider
        property={{
          ...listing,
          name: property?.overview?.projectName,
          subtitle: property?.overview?.tagline,
          description: property?.overview?.description,
          location: property?.locationDetails?.address,
          images: property?.gallery?.map((item) => ({
            id: item?.id,
            url: item?.image,
            alt: item?.title,
          })) || [],
        }}
      />

      <PropertySalesShowcase salesData={property} />
    </main>
  );
};

export default PropertyDetails;