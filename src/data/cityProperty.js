import planning1 from "../assets/planning/planning1.png";
import planning2 from "../assets/planning/planning2.png";
import planning3 from "../assets/planning/planning3.png";

import cityImage from "../assets/city-properties/cityproperties.png";
import interiorImage from "../assets/city-properties/1.png";
import livingImage from "../assets/city-properties/2.png";

export const cityProperty = {
  id: "city-properties",
  name: "Asmi Garden City",
  subtitle: "A New Standard of Modern Living",
  location: "Dhaka, Bangladesh",

  status: "Ongoing",
  price: "Contact for Price",

  description:
    "Discover a thoughtfully planned residential destination designed to bring comfort, convenience, and modern living together.",

  images: [
    {
      id: 1,
      url: cityImage,
      alt: "Modern residential property exterior",
    },
    {
      id: 2,
      url: interiorImage,
      alt: "Luxury modern interior",
    },
    {
      id: 3,
      url: livingImage,
      alt: "Modern residential living space",
    },
  ],

  overview: [
    { label: "Project Type", value: "Residential" },
    { label: "Project Status", value: "Ongoing" },
    { label: "Total Floors", value: "G+12" },
    { label: "Total Apartments", value: "120+" },
    { label: "Parking Spaces", value: "60+" },
    { label: "Expected Handover", value: "Coming Soon" },
  ],

  planning: [
    {
      title: "Master Plan",
      description: "Overall project layout and development planning.",
      image: planning1,
    },
    {
      title: "Floor Plan",
      description: "Explore the residential floor layout.",
      image: planning2,
    },
    {
      title: "Apartment Layout",
      description: "Discover thoughtfully designed apartment spaces.",
      image: planning3,
    },
  ],

  timeline: [
    {
      year: "2025",
      title: "Project Planning",
      description: "Initial planning and project preparation.",
      status: "completed",
    },
    {
      year: "2026",
      title: "Construction Phase",
      description: "Main construction and development activities.",
      status: "ongoing",
    },
    {
      year: "2027",
      title: "Project Completion",
      description: "Expected completion and handover.",
      status: "upcoming",
    },
  ],

  video: {
    title: "Explore Asmi Garden City",
    description: "Take a closer look at our project vision.",
    youtubeId: "",
  },

  amenities: [
    "24/7 Security",
    "Dedicated Parking",
    "Modern Elevator",
    "CCTV Surveillance",
    "Community Space",
    "Rooftop Garden",
    "Power Backup",
    "Fire Safety System",
  ],

  faqs: [
    {
      question: "Where is Asmi Garden City located?",
      answer:
        "Contact our team for the verified project address and location details.",
    },
    {
      question: "How can I book an apartment?",
      answer:
        "You can contact our sales team through email or schedule a property visit.",
    },
    {
      question: "Are apartment floor plans available?",
      answer:
        "Contact our team to receive the available apartment layouts and floor plans.",
    },
  ],

  location: {
    address: "Add the actual project address here",
    mapQuery: "Asmi Garden City, Dhaka, Bangladesh",
    nearbyPlaces: [
      "Schools and Educational Institutions",
      "Hospitals and Healthcare",
      "Shopping and Retail",
      "Public Transportation",
    ],
  },

  contact: {
    email: "info@yourdomain.com",
    phone: "+880 1XXX-XXXXXX",
  },
};