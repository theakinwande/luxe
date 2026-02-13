export interface Property {
  id: string;
  title: string;
  location: string;
  price: string;
  image: string;
  images: string[];
  beds: number;
  baths: number;
  sqft: string;
  year: number;
  type: string;
  status: "For Sale" | "Pending" | "New Listing";
  description: string;
  features: string[];
}

export const properties: Property[] = [
  {
    id: "the-glass-pavilion",
    title: "The Glass Pavilion",
    location: "Beverly Hills, CA",
    price: "$12,500,000",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=80",
    ],
    beds: 5,
    baths: 7,
    sqft: "8,200",
    year: 2022,
    type: "Modern Villa",
    status: "For Sale",
    description:
      "A masterpiece of modern architecture, The Glass Pavilion offers unobstructed views of the Los Angeles skyline through floor-to-ceiling glass walls. This smart home features a seamless indoor-outdoor living experience with disappearing walls, an infinity pool, and a private cinema.",
    features: [
      "Floor-to-ceiling glass walls",
      "Infinity edge pool",
      "Smart home automation",
      "Private cinema room",
      "Wine cellar (500+ bottles)",
      "Chef's kitchen with Gaggenau appliances",
      "3-car gallery garage",
      "Rooftop terrace with panoramic views",
    ],
  },
  {
    id: "azure-oceanfront",
    title: "Azure Oceanfront",
    location: "Malibu, CA",
    price: "$24,900,000",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80",
      "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=1200&q=80",
    ],
    beds: 6,
    baths: 8,
    sqft: "10,500",
    year: 2023,
    type: "Oceanfront Estate",
    status: "New Listing",
    description:
      "Perched on a bluff overlooking the Pacific, Azure Oceanfront is the quintessential Malibu retreat. With 120 feet of ocean frontage, this estate blends organic materials with ultra-modern design to create spaces that breathe with the rhythm of the sea.",
    features: [
      "120 ft ocean frontage",
      "Private beach access",
      "Heated saltwater pool & spa",
      "Outdoor kitchen & fire pit",
      "Primary suite with ocean balcony",
      "Elevator to all floors",
      "Guest house with full kitchen",
      "Landscape by renowned architect",
    ],
  },
  {
    id: "villa-serenata",
    title: "Villa Serenata",
    location: "Miami Beach, FL",
    price: "$18,750,000",
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?w=1200&q=80",
    ],
    beds: 7,
    baths: 9,
    sqft: "12,000",
    year: 2021,
    type: "Mediterranean Estate",
    status: "For Sale",
    description:
      "Villa Serenata is a Mediterranean-inspired masterpiece on the Intracoastal Waterway. Encompassing over 12,000 sq ft, the estate features hand-laid Italian marble, artisan ironwork, and lush tropical gardens with direct water access and a private dock.",
    features: [
      "200 ft waterfront with private dock",
      "Italian marble throughout",
      "Resort-style pool with grotto",
      "Professional-grade gym & spa",
      "Library with barrel ceiling",
      "Staff quarters",
      "Hurricane-rated impact windows",
      "Tropical garden by landscape artist",
    ],
  },
  {
    id: "skyline-penthouse",
    title: "Skyline Penthouse",
    location: "New York, NY",
    price: "$32,000,000",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1200&q=80",
    ],
    beds: 4,
    baths: 5,
    sqft: "6,800",
    year: 2024,
    type: "Penthouse",
    status: "New Listing",
    description:
      "Crown the Manhattan skyline from this full-floor penthouse with unrivaled 360-degree views. Designed by a Pritzker Prize-winning architect, every detail speaks to the pinnacle of urban luxury — from the private landing terrace to the museum-quality art lighting system.",
    features: [
      "Full-floor layout, 360° views",
      "Private elevator landing",
      "24-foot ceilings in great room",
      "Museum-quality lighting system",
      "Bespoke kitchen by Bulthaup",
      "Temperature-controlled wine room",
      "Private terrace (2,000 sqft)",
      "White-glove building services",
    ],
  },
  {
    id: "chateau-mont-blanc",
    title: "Château Mont Blanc",
    location: "Aspen, CO",
    price: "$45,000,000",
    image:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
      "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=80",
    ],
    beds: 8,
    baths: 12,
    sqft: "18,500",
    year: 2020,
    type: "Mountain Estate",
    status: "For Sale",
    description:
      "Nestled on 35 acres with ski-in/ski-out access, Château Mont Blanc is the crown jewel of Aspen. This European-inspired estate features hand-hewn reclaimed timber, stone quarried from the property itself, and the kind of intimate grandeur that transforms a home into a legacy.",
    features: [
      "35-acre private estate",
      "Ski-in / ski-out access",
      "Indoor & outdoor heated pools",
      "10-person hot tub with mountain views",
      "Home theater & bowling alley",
      "Commercial-grade kitchen",
      "Helipad",
      "Geothermal heating system",
    ],
  },
  {
    id: "palm-royale",
    title: "Palm Royale",
    location: "Palm Beach, FL",
    price: "$15,200,000",
    image:
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=1200&q=80",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&q=80",
    ],
    beds: 6,
    baths: 7,
    sqft: "9,800",
    year: 2023,
    type: "Tropical Villa",
    status: "Pending",
    description:
      "Palm Royale is a tropical paradise reimagined for the modern connoisseur. Set behind private gates on manicured grounds, this estate offers the serenity of island living with the sophistication of world-class architecture and interior design.",
    features: [
      "Gated private compound",
      "Lagoon-style pool & cabana",
      "Outdoor entertainment pavilion",
      "Full guest house",
      "Gourmet kitchen with butler's pantry",
      "Impact-rated French doors throughout",
      "Mature tropical landscaping",
      "Generator & smart security system",
    ],
  },
];
