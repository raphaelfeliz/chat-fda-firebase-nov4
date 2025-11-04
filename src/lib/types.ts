export type Product = {
  id: string;
  categoria: string;
  sistema: string;
  persiana: string;
  isMotorizada: boolean;
  material: string;
  minLargura: number;
  maxLargura: number;
  imageUrl: string;
  description: string;
  preco: number;
  imageHint: string;
};

export type FilterChoices = {
  categoria: string | null;
  sistema: string | null;
  persiana: string | null;
  isMotorizada: boolean | null;
  material: string | null;
  largura: number | null;
};
