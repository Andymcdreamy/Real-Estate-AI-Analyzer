
export interface Property {
  id: number;
  title: string;
  location: string;
  price: string;
  imageUrl: string;
  details: {
    bedrooms: number;
    bathrooms: number;
    parking: number;
    area: string;
  };
}

export const mockListings: Property[] = [
  {
    id: 1,
    title: "Casa en Venta en Condominio, Chicureo",
    location: "Chicureo, Colina",
    price: "UF 14.500",
    imageUrl: "https://panel.propiedades.ayd.cl/images/propiedades/236-1.jpeg",
    details: {
      bedrooms: 4,
      bathrooms: 4,
      parking: 2,
      area: "188 / 470",
    },
  },
  {
    id: 2,
    title: "Departamento en Venta, Las Condes",
    location: "Las Condes, Santiago",
    price: "UF 8.500",
    imageUrl: "https://panel.propiedades.ayd.cl/images/propiedades/233-1.jpeg",
    details: {
      bedrooms: 2,
      bathrooms: 2,
      parking: 1,
      area: "70 / 80",
    },
  },
  {
    id: 3,
    title: "Casa en Venta, La Dehesa",
    location: "Lo Barnechea, Santiago",
    price: "UF 25.900",
    imageUrl: "https://panel.propiedades.ayd.cl/images/propiedades/231-1.jpeg",
    details: {
      bedrooms: 5,
      bathrooms: 6,
      parking: 4,
      area: "350 / 800",
    },
  },
  {
    id: 4,
    title: "Departamento en Venta, Vitacura",
    location: "Vitacura, Santiago",
    price: "UF 12.300",
    imageUrl: "https://panel.propiedades.ayd.cl/images/propiedades/229-1.jpeg",
    details: {
      bedrooms: 3,
      bathrooms: 3,
      parking: 2,
      area: "120 / 145",
    },
  },
    {
    id: 5,
    title: "Oficina en Arriendo, Providencia",
    location: "Providencia, Santiago",
    price: "UF 35",
    imageUrl: "https://panel.propiedades.ayd.cl/images/propiedades/228-1.jpeg",
    details: {
      bedrooms: 0, // Not applicable for office
      bathrooms: 2,
      parking: 1,
      area: "55",
    },
  },
  {
    id: 6,
    title: "Casa en Venta, Peñalolén",
    location: "Peñalolén, Santiago",
    price: "UF 9.800",
    imageUrl: "https://panel.propiedades.ayd.cl/images/propiedades/224-1.jpeg",
    details: {
      bedrooms: 4,
      bathrooms: 3,
      parking: 2,
      area: "140 / 300",
    },
  },
];
