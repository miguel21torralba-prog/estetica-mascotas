export type Accesorio = {
  id: number;
  created_at?: string;
  name: string;
  description: string;
  brand: string;
  cover: string | null;
  images: string[] | null;
  price: number;
  currency: string;
  stock: number;
  rating: number;
};

export const accesorios: Accesorio[] = [
  {
    id: 1,
    name: "Pelota de goma",
    description: "Pelota resistente para jugar y morder, ideal para perros medianos.",
    brand: "PetPlay",
    cover: "/images/productos/pelota.jpg",
    images: ["/images/productos/pelota.jpg"],
    price: 89,
    currency: "MXN",
    stock: 25,
    rating: 4.5,
  },
  {
    id: 2,
    name: "Cepillo removedor de pelo",
    description: "Cepillo con cerdas suaves para cuidar el pelaje de tu mascota.",
    brand: "GroomPro",
    cover: "/images/productos/cepillo.jpg",
    images: ["/images/productos/cepillo.jpg"],
    price: 149,
    currency: "MXN",
    stock: 12,
    rating: 4.7,
  },
  {
    id: 3,
    name: "Plato para comida",
    description: "Plato antiderrapante, fácil de lavar.",
    brand: "PetHome",
    cover: "/images/productos/plato.jpg",
    images: ["/images/productos/plato.jpg"],
    price: 120,
    currency: "MXN",
    stock: 30,
    rating: 4.2,
  },
];