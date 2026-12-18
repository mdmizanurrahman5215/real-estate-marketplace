
const commonAmenities = [
  { id: 1, name: "24/7 Security", icon: "ShieldCheck" },
  { id: 2, name: "CCTV Surveillance", icon: "Camera" },
  { id: 3, name: "Modern Elevators", icon: "ArrowUpDown" },
  { id: 4, name: "Backup Generator", icon: "Zap" },
  { id: 5, name: "Dedicated Parking", icon: "Car" },
  { id: 6, name: "Rooftop Garden", icon: "Trees" },
  { id: 7, name: "Community Space", icon: "Users" },
  { id: 8, name: "Fire Safety", icon: "Flame" },
];

const commonAgents = [
  {
    id: 1,
    name: "Property Sales Team",
    designation: "Senior Property Consultant",
    phone: "+8801700000000",
    email: "sales@example.com",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=500",
  },
  {
    id: 2,
    name: "Customer Support",
    designation: "Property Advisor",
    phone: "+8801800000000",
    email: "support@example.com",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500",
  },
];

const commonDocuments = [
  {
    id: 1,
    title: "Property Brochure",
    description: "Complete property information",
    type: "PDF",
    url: "#",
  },
  {
    id: 2,
    title: "Apartment Floor Plan",
    description: "Apartment layout and room dimensions",
    type: "PDF",
    url: "#",
  },
  {
    id: 3,
    title: "Payment Plan",
    description: "Payment schedule and booking information",
    type: "PDF",
    url: "#",
  },
];

export const propertySalesData = {
  // ==================================================
  // PROPERTY 1 - THE GRAND RESIDENCE
  // ==================================================

  "1": {
    projectId: "1",

    overview: {
      projectName: "The Grand Residence",
      tagline: "Experience Luxury Beyond Expectations",

      description:
        "Discover an exceptional residential experience in the heart of Gulshan 2. The Grand Residence combines contemporary architecture, spacious interiors and premium lifestyle facilities.",

      developer: "Asmi Properties",
      propertyType: "Luxury Residential Apartment",
      projectStatus: "Ready to Move",
      ownership: "Freehold",

      yearBuilt: 2025,
      handoverDate: "Ready for Handover",

      totalFloors: 12,
      totalUnits: 48,
      availableUnits: 18,

      totalParking: 55,
      totalLift: 3,

      landArea: "12 Katha",
      facing: "South Facing",
      roadWidth: "40 Feet",
    },

    pricing: {
      currency: "BDT",
      priceMode: "sale",
      basePrice: 28500000,
      pricePerSqft: 11632.65,
      bookingAmount: 1000000,
      additionalCharges: 350000,
      parkingCost: 1500000,
      negotiationAvailable: true,
      paymentPlan: "Installment Available",
    },

    unitTypes: [
      {
        id: "standard",
        name: "Standard",
        label: "Comfortable Family Living",

        size: 2100,
        pricePerSqft: 11000,

        bedrooms: 3,
        bathrooms: 3,
        balconies: 2,
        drawingRooms: 1,
        diningRooms: 1,
        kitchens: 1,
        parking: 1,

        totalUnits: 20,
        availableUnits: 8,

        features: [
          "Modern kitchen",
          "Spacious living area",
          "Quality bathroom fittings",
          "Natural lighting",
          "Dedicated parking",
        ],
      },

      {
        id: "vip",
        name: "VIP",
        label: "Enhanced Lifestyle",

        size: 2250,
        pricePerSqft: 11500,

        bedrooms: 3,
        bathrooms: 3,
        balconies: 3,
        drawingRooms: 1,
        diningRooms: 1,
        kitchens: 1,
        parking: 1,

        totalUnits: 16,
        availableUnits: 6,

        features: [
          "Premium interior fittings",
          "Large master bedroom",
          "Spacious balconies",
          "Enhanced kitchen design",
          "Premium flooring",
        ],
      },

      {
        id: "premium",
        name: "Premium",
        label: "Exclusive Luxury Living",

        size: 2450,
        pricePerSqft: 11632.65,

        bedrooms: 3,
        bathrooms: 3,
        balconies: 3,
        drawingRooms: 1,
        diningRooms: 1,
        kitchens: 1,
        parking: 2,

        totalUnits: 12,
        availableUnits: 4,

        features: [
          "Exclusive apartment layout",
          "Premium bathroom fittings",
          "Large living and dining area",
          "Spacious master suite",
          "Premium kitchen",
        ],
      },
    ],

    units: [
      {
        id: "GR-1201",
        floor: 12,
        type: "premium",
        size: 2450,
        facing: "South",
        status: "available",
      },
      {
        id: "GR-1202",
        floor: 12,
        type: "vip",
        size: 2250,
        facing: "East",
        status: "reserved",
      },
      {
        id: "GR-1101",
        floor: 11,
        type: "standard",
        size: 2100,
        facing: "North",
        status: "available",
      },
      {
        id: "GR-1102",
        floor: 11,
        type: "premium",
        size: 2450,
        facing: "South",
        status: "sold",
      },
      {
        id: "GR-1001",
        floor: 10,
        type: "vip",
        size: 2250,
        facing: "East",
        status: "available",
      },
      {
        id: "GR-1002",
        floor: 10,
        type: "standard",
        size: 2100,
        facing: "North",
        status: "reserved",
      },
    ],

    gallery: [
      {
        id: 1,
        category: "Exterior",
        title: "Grand Building Exterior",
        image:
          "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200",
      },
      {
        id: 2,
        category: "Bedroom",
        title: "Luxury Master Bedroom",
        image:
          "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200",
      },
      {
        id: 3,
        category: "Living Room",
        title: "Contemporary Living Room",
        image:
          "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200",
      },
      {
        id: 4,
        category: "Kitchen",
        title: "Modern Kitchen",
        image:
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200",
      },
      {
        id: 5,
        category: "Bathroom",
        title: "Premium Bathroom",
        image:
          "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=1200",
      },
      {
        id: 6,
        category: "Dining",
        title: "Family Dining Area",
        image:
          "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
      },
      {
        id: 7,
        category: "Balcony",
        title: "Open Balcony",
        image:
          "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200",
      },
    ],

    amenities: commonAmenities,

    specifications: [
      { label: "Building Structure", value: "Reinforced Concrete" },
      { label: "Total Floors", value: "12 Floors" },
      { label: "Total Apartments", value: "48 Units" },
      { label: "Building Type", value: "Residential" },
      { label: "Land Area", value: "12 Katha" },
      { label: "Road Width", value: "40 Feet" },
      { label: "Elevators", value: "3 Passenger Lifts" },
      { label: "Power Backup", value: "Full Generator Backup" },
      { label: "Security", value: "24/7 Security System" },
      { label: "Parking", value: "Dedicated Parking" },
    ],

    nearbyPlaces: [
      {
        id: 1,
        name: "Gulshan Lake Park",
        distance: "1.2 km",
        category: "Recreation",
      },
      {
        id: 2,
        name: "Gulshan Shopping Center",
        distance: "800 m",
        category: "Shopping",
      },
      {
        id: 3,
        name: "United Hospital",
        distance: "2.5 km",
        category: "Healthcare",
      },
      {
        id: 4,
        name: "International Schools",
        distance: "1.5 km",
        category: "Education",
      },
    ],

    locationDetails: {
      address: "Gulshan 2, Dhaka, Bangladesh",
      mapQuery: "Gulshan 2, Dhaka, Bangladesh",
      latitude: 23.7937,
      longitude: 90.4152,
      nearbyRoad: "Gulshan Avenue",
    },

    agents: commonAgents,
    documents: commonDocuments,

    booking: {
      enabled: true,
      bookingType: "Apartment Reservation",
      bookingAmount: 1000000,
      availablePaymentMethods: [
        "Bank Transfer",
        "Cheque",
        "Direct Payment",
      ],
      bookingMessage:
        "Submit your booking request and our sales team will contact you.",
    },
  },

  // ==================================================
  // PROPERTY 2 - MODERN URBAN LIVING
  // ==================================================

  "2": {
    projectId: "2",

    overview: {
      projectName: "Modern Urban Living",
      tagline: "Modern Comfort in the Heart of Banani",

      description:
        "Enjoy a sophisticated urban lifestyle in this beautifully designed apartment in Banani. Featuring spacious rooms, modern facilities and convenient city access.",

      developer: "Asmi Properties",
      propertyType: "Residential Apartment",
      projectStatus: "Ready to Move",
      ownership: "Rental",

      yearBuilt: 2024,
      handoverDate: "Available Immediately",

      totalFloors: 10,
      totalUnits: 40,
      availableUnits: 12,

      totalParking: 45,
      totalLift: 2,

      landArea: "8 Katha",
      facing: "East Facing",
      roadWidth: "30 Feet",
    },

    pricing: {
      currency: "BDT",
      priceMode: "rent",
      basePrice: 85000,
      pricePerSqft: 45.95,
      securityDeposit: 170000,
      serviceCharge: 8000,
      utilityCharges: "Excluded",
      negotiationAvailable: true,
      paymentPlan: "Monthly",
    },

    unitTypes: [
      {
        id: "standard",
        name: "Standard",
        label: "Modern City Living",

        size: 1650,
        pricePerSqft: 42,

        bedrooms: 3,
        bathrooms: 2,
        balconies: 2,
        drawingRooms: 1,
        diningRooms: 1,
        kitchens: 1,
        parking: 1,

        totalUnits: 16,
        availableUnits: 5,

        features: [
          "Fully equipped kitchen",
          "Spacious living room",
          "Built-in wardrobes",
          "Natural ventilation",
        ],
      },

      {
        id: "vip",
        name: "VIP",
        label: "Premium Urban Comfort",

        size: 1750,
        pricePerSqft: 46,

        bedrooms: 3,
        bathrooms: 2,
        balconies: 3,
        drawingRooms: 1,
        diningRooms: 1,
        kitchens: 1,
        parking: 1,

        totalUnits: 14,
        availableUnits: 4,

        features: [
          "Premium interior",
          "Modern kitchen",
          "Large master bedroom",
          "Spacious balcony",
        ],
      },

      {
        id: "premium",
        name: "Premium",
        label: "Exclusive City Lifestyle",

        size: 1850,
        pricePerSqft: 45.95,

        bedrooms: 3,
        bathrooms: 2,
        balconies: 3,
        drawingRooms: 1,
        diningRooms: 1,
        kitchens: 1,
        parking: 1,

        totalUnits: 10,
        availableUnits: 3,

        features: [
          "Premium furniture",
          "Designer interiors",
          "Modern appliances",
          "Exclusive layout",
        ],
      },
    ],

    units: [
      {
        id: "MU-1001",
        floor: 10,
        type: "premium",
        size: 1850,
        facing: "East",
        status: "available",
      },
      {
        id: "MU-1002",
        floor: 10,
        type: "vip",
        size: 1750,
        facing: "South",
        status: "reserved",
      },
      {
        id: "MU-901",
        floor: 9,
        type: "standard",
        size: 1650,
        facing: "North",
        status: "available",
      },
      {
        id: "MU-902",
        floor: 9,
        type: "premium",
        size: 1850,
        facing: "East",
        status: "available",
      },
      {
        id: "MU-801",
        floor: 8,
        type: "vip",
        size: 1750,
        facing: "South",
        status: "sold",
      },
      {
        id: "MU-802",
        floor: 8,
        type: "standard",
        size: 1650,
        facing: "North",
        status: "available",
      },
    ],

    gallery: [
      {
        id: 1,
        category: "Exterior",
        title: "Modern Apartment Building",
        image:
          "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
      },
      {
        id: 2,
        category: "Bedroom",
        title: "Comfortable Bedroom",
        image:
          "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200",
      },
      {
        id: 3,
        category: "Living Room",
        title: "Elegant Living Room",
        image:
          "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200",
      },
      {
        id: 4,
        category: "Kitchen",
        title: "Contemporary Kitchen",
        image:
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200",
      },
      {
        id: 5,
        category: "Bathroom",
        title: "Modern Bathroom",
        image:
          "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=1200",
      },
      {
        id: 6,
        category: "Dining",
        title: "Dining Area",
        image:
          "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200",
      },
    ],

    amenities: commonAmenities,

    specifications: [
      { label: "Building Structure", value: "Reinforced Concrete" },
      { label: "Total Floors", value: "10 Floors" },
      { label: "Total Apartments", value: "40 Units" },
      { label: "Land Area", value: "8 Katha" },
      { label: "Elevators", value: "2 Passenger Lifts" },
      { label: "Power Backup", value: "Generator Backup" },
      { label: "Security", value: "24/7 CCTV & Security" },
      { label: "Parking", value: "Dedicated Parking" },
    ],

    nearbyPlaces: [
      {
        id: 1,
        name: "Banani Lake",
        distance: "700 m",
        category: "Recreation",
      },
      {
        id: 2,
        name: "Banani Super Market",
        distance: "500 m",
        category: "Shopping",
      },
      {
        id: 3,
        name: "Nearby Hospitals",
        distance: "1.2 km",
        category: "Healthcare",
      },
      {
        id: 4,
        name: "Banani Commercial Area",
        distance: "400 m",
        category: "Business",
      },
    ],

    locationDetails: {
      address: "Banani, Dhaka, Bangladesh",
      mapQuery: "Banani, Dhaka, Bangladesh",
      latitude: 23.7937,
      longitude: 90.4066,
      nearbyRoad: "Banani Road 11",
    },

    agents: commonAgents,

    documents: [
      ...commonDocuments,
      {
        id: 4,
        title: "Rental Agreement",
        description: "Sample rental agreement",
        type: "PDF",
        url: "#",
      },
    ],

    booking: {
      enabled: true,
      bookingType: "Rental Reservation",
      bookingAmount: 85000,
      availablePaymentMethods: [
        "Bank Transfer",
        "Cheque",
        "Direct Payment",
      ],
      bookingMessage:
        "Contact our rental team to arrange a property viewing and reservation.",
    },
  },

  // ==================================================
  // PROPERTY 3 - SERENE FAMILY HOME
  // ==================================================

  "3": {
    projectId: "3",

    overview: {
      projectName: "Serene Family Home",
      tagline: "A Peaceful Home for Your Family",

      description:
        "Discover a spacious family apartment in Uttara, designed to provide comfort, privacy and convenient everyday living. An ideal residential option for growing families.",

      developer: "Asmi Properties",
      propertyType: "Family Residential Apartment",
      projectStatus: "Ready to Move",
      ownership: "Freehold",

      yearBuilt: 2025,
      handoverDate: "Ready for Handover",

      totalFloors: 10,
      totalUnits: 30,
      availableUnits: 10,

      totalParking: 35,
      totalLift: 2,

      landArea: "10 Katha",
      facing: "South Facing",
      roadWidth: "35 Feet",
    },

    pricing: {
      currency: "BDT",
      priceMode: "sale",
      basePrice: 16500000,
      pricePerSqft: 7857.14,
      bookingAmount: 750000,
      additionalCharges: 250000,
      parkingCost: 1000000,
      negotiationAvailable: true,
      paymentPlan: "Installment Available",
    },

    unitTypes: [
      {
        id: "standard",
        name: "Standard",
        label: "Practical Family Living",

        size: 1900,
        pricePerSqft: 7400,

        bedrooms: 3,
        bathrooms: 3,
        balconies: 2,
        drawingRooms: 1,
        diningRooms: 1,
        kitchens: 1,
        parking: 1,

        totalUnits: 12,
        availableUnits: 4,

        features: [
          "Spacious family living room",
          "Modern kitchen",
          "Three comfortable bedrooms",
          "Natural lighting",
        ],
      },

      {
        id: "vip",
        name: "VIP",
        label: "Enhanced Family Comfort",

        size: 2000,
        pricePerSqft: 7600,

        bedrooms: 4,
        bathrooms: 3,
        balconies: 2,
        drawingRooms: 1,
        diningRooms: 1,
        kitchens: 1,
        parking: 1,

        totalUnits: 10,
        availableUnits: 4,

        features: [
          "Four-bedroom layout",
          "Premium kitchen fittings",
          "Spacious master bedroom",
          "Dedicated dining area",
        ],
      },

      {
        id: "premium",
        name: "Premium",
        label: "Exclusive Family Residence",

        size: 2100,
        pricePerSqft: 7857.14,

        bedrooms: 4,
        bathrooms: 3,
        balconies: 3,
        drawingRooms: 1,
        diningRooms: 1,
        kitchens: 1,
        parking: 2,

        totalUnits: 8,
        availableUnits: 2,

        features: [
          "Premium apartment layout",
          "Large master suite",
          "Spacious living and dining",
          "Multiple balconies",
          "Premium interior fittings",
        ],
      },
    ],

    units: [
      {
        id: "SF-1001",
        floor: 10,
        type: "premium",
        size: 2100,
        facing: "South",
        status: "available",
      },
      {
        id: "SF-1002",
        floor: 10,
        type: "vip",
        size: 2000,
        facing: "East",
        status: "reserved",
      },
      {
        id: "SF-901",
        floor: 9,
        type: "standard",
        size: 1900,
        facing: "North",
        status: "available",
      },
      {
        id: "SF-902",
        floor: 9,
        type: "premium",
        size: 2100,
        facing: "South",
        status: "sold",
      },
      {
        id: "SF-801",
        floor: 8,
        type: "vip",
        size: 2000,
        facing: "East",
        status: "available",
      },
      {
        id: "SF-802",
        floor: 8,
        type: "standard",
        size: 1900,
        facing: "North",
        status: "available",
      },
    ],

    gallery: [
      {
        id: 1,
        category: "Exterior",
        title: "Family Residence Exterior",
        image:
          "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
      },
      {
        id: 2,
        category: "Bedroom",
        title: "Family Bedroom",
        image:
          "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200",
      },
      {
        id: 3,
        category: "Living Room",
        title: "Spacious Living Room",
        image:
          "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200",
      },
      {
        id: 4,
        category: "Kitchen",
        title: "Family Kitchen",
        image:
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200",
      },
      {
        id: 5,
        category: "Bathroom",
        title: "Modern Bathroom",
        image:
          "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=1200",
      },
      {
        id: 6,
        category: "Dining",
        title: "Family Dining Space",
        image:
          "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200",
      },
      {
        id: 7,
        category: "Balcony",
        title: "Family Balcony",
        image:
          "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
      },
    ],

    amenities: commonAmenities,

    specifications: [
      { label: "Building Structure", value: "Reinforced Concrete" },
      { label: "Total Floors", value: "10 Floors" },
      { label: "Total Apartments", value: "30 Units" },
      { label: "Land Area", value: "10 Katha" },
      { label: "Elevators", value: "2 Passenger Lifts" },
      { label: "Power Backup", value: "Generator Backup" },
      { label: "Security", value: "24/7 Security System" },
      { label: "Parking", value: "Dedicated Parking" },
      { label: "Water Supply", value: "Central Water Supply" },
    ],

    nearbyPlaces: [
      {
        id: 1,
        name: "Uttara Sector Park",
        distance: "800 m",
        category: "Recreation",
      },
      {
        id: 2,
        name: "Rajlaxmi Complex",
        distance: "1.2 km",
        category: "Shopping",
      },
      {
        id: 3,
        name: "Nearby Medical Center",
        distance: "1 km",
        category: "Healthcare",
      },
      {
        id: 4,
        name: "Uttara Schools",
        distance: "900 m",
        category: "Education",
      },
    ],

    locationDetails: {
      address: "Uttara, Dhaka, Bangladesh",
      mapQuery: "Uttara, Dhaka, Bangladesh",
      latitude: 23.8759,
      longitude: 90.3795,
      nearbyRoad: "Uttara Main Road",
    },

    agents: commonAgents,
    documents: commonDocuments,

    booking: {
      enabled: true,
      bookingType: "Apartment Reservation",
      bookingAmount: 750000,
      availablePaymentMethods: [
        "Bank Transfer",
        "Cheque",
        "Direct Payment",
      ],
      bookingMessage:
        "Contact our sales team to arrange an apartment visit and booking.",
    },
  },
};
