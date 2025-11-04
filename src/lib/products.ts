import type { Product } from "@/lib/types";
import { placeholderImageMap } from "@/lib/placeholder-images";

type ProductBase = Omit<Product, 'imageUrl' | 'imageHint'> & { imageId: string };

const productBases: ProductBase[] = [
  {
    id: "1",
    categoria: "Cortina",
    sistema: "Standard",
    persiana: "Romana",
    isMotorizada: false,
    material: "Tecido",
    minLargura: 50,
    maxLargura: 200,
    description: "Elegante e sofisticada, a Persiana Romana adiciona um toque de classe a qualquer ambiente.",
    preco: 150,
    imageId: "romana",
  },
  {
    id: "2",
    categoria: "Cortina",
    sistema: "Standard",
    persiana: "Romana",
    isMotorizada: true,
    material: "Tecido Blackout",
    minLargura: 60,
    maxLargura: 250,
    description: "Controle total da luz com a Persiana Romana motorizada em tecido blackout. Conveniência e estilo.",
    preco: 250,
    imageId: "romana-blackout",
  },
  {
    id: "3",
    categoria: "Persiana",
    sistema: "Monocontrole",
    persiana: "Rolo",
    isMotorizada: false,
    material: "Tela Solar",
    minLargura: 40,
    maxLargura: 300,
    description: "Moderna e minimalista, a Persiana Rolo com tela solar protege contra raios UV sem bloquear a vista.",
    preco: 120,
    imageId: "rolo",
  },
  {
    id: "4",
    categoria: "Persiana",
    sistema: "Monocontrole",
    persiana: "Rolo",
    isMotorizada: true,
    material: "Tecido",
    minLargura: 50,
    maxLargura: 350,
    description: "A Persiana Rolo motorizada oferece praticidade com um simples toque no controle remoto.",
    preco: 220,
    imageId: "rolo-motorizada",
  },
  {
    id: "5",
    categoria: "Persiana",
    sistema: "Standard",
    persiana: "Horizontal",
    isMotorizada: false,
    material: "Alumínio",
    minLargura: 30,
    maxLargura: 180,
    description: "Clássica e funcional, a persiana horizontal de alumínio é ideal para escritórios e cozinhas.",
    preco: 90,
    imageId: "horizontal-aluminio",
  },
  {
    id: "6",
    categoria: "Persiana",
    sistema: "Standard",
    persiana: "Horizontal",
    isMotorizada: false,
    material: "Madeira",
    minLargura: 60,
    maxLargura: 240,
    description: "Aconchego e beleza natural com a persiana horizontal de madeira. Perfeita para salas e quartos.",
    preco: 280,
    imageId: "horizontal-madeira",
  },
  {
    id: "7",
    categoria: "Cortina",
    sistema: "Standard",
    persiana: "Celular",
    isMotorizada: false,
    material: "Poliéster",
    minLargura: 45,
    maxLargura: 220,
    description: "Isolamento térmico e acústico com a Cortina Celular. Design moderno e eficiente.",
    preco: 180,
    imageId: "celular",
  },
  {
    id: "8",
    categoria: "Cortina",
    sistema: "Monocontrole",
    persiana: "Celular",
    isMotorizada: true,
    material: "Poliéster Blackout",
    minLargura: 60,
    maxLargura: 260,
    description: "Conforto e escuridão total com a Cortina Celular motorizada em tecido blackout. Ideal para quartos.",
    preco: 320,
    imageId: "celular-blackout",
  },
  {
    id: "9",
    categoria: "Persiana",
    sistema: "Standard",
    persiana: "Vertical",
    isMotorizada: false,
    material: "PVC",
    minLargura: 100,
    maxLargura: 500,
    description: "Praticidade e versatilidade para grandes vãos. A Persiana Vertical de PVC é durável e fácil de limpar.",
    preco: 110,
    imageId: "vertical-pvc",
  },
];


export const products: Product[] = productBases.map(p => {
    const imageData = placeholderImageMap.get(p.imageId);
    // This provides a fallback image in case the ID is not found.
    const defaultImage = {
        imageUrl: 'https://picsum.photos/seed/error/600/400',
        imageHint: 'placeholder'
    };
    return {
        ...p,
        imageUrl: imageData?.imageUrl || defaultImage.imageUrl,
        imageHint: imageData?.imageHint || defaultImage.imageHint,
    };
});
