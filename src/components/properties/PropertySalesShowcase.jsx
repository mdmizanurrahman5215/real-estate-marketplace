
import { useState } from "react";
import PropertyMediaGallery from "./PropertyMediaGallery";
import PropertyUnitCatalog from "./PropertyUnitCatalog";
import PropertyFloorDirectory from "./PropertyFloorDirectory";
import PropertyRateCalculator from "./PropertyRateCalculator";
import PropertyAmenitiesShowcase from "./PropertyAmenitiesShowcase";
import PropertyBuildingSpecs from "./PropertyBuildingSpecs";
import PropertySalesTeam from "./PropertySalesTeam";
import PropertyDocumentCenter from "./PropertyDocumentCenter";




const PropertySalesShowcase = ({ salesData }) => {
  const [selectedUnit, setSelectedUnit] = useState(null);

  if (!salesData) return null;

  const handleUnitTypeSelect = (unitType) => {
    const availableUnit = salesData.units.find(
      (unit) =>
        unit.type === unitType.id &&
        unit.status === "available"
    );

    setSelectedUnit(
      availableUnit || {
        type: unitType.id,
        size: unitType.size,
      }
    );

    document
      .getElementById("property-availability")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <PropertyMediaGallery images={salesData.gallery} />

      <PropertyUnitCatalog
        unitTypes={salesData.unitTypes}
        onSelect={handleUnitTypeSelect}
      />

      <PropertyFloorDirectory
        units={salesData.units}
        onSelect={setSelectedUnit}
      />

      <PropertyRateCalculator
        unitTypes={salesData.unitTypes}
        selectedUnit={selectedUnit}
        pricing={salesData.pricing}
      />

      <PropertyAmenitiesShowcase
        amenities={salesData.amenities}
      />

      <PropertyBuildingSpecs
        specifications={salesData.specifications}
      />

      <PropertySalesTeam agents={salesData.agents} />

      <PropertyDocumentCenter
        documents={salesData.documents}
      />
    </>
  );
};

export default PropertySalesShowcase;
