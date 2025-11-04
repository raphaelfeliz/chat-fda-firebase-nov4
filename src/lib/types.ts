export type Product = {
  id: string;
  name: string;
  description: string;
  images: string[];
  attributes: {
    [key: string]: string;
  };
  whatsappUrl: string;
  productUrl: string;
};

export type ProductFacet = {
    id: string;
    attribute: string;
    question: string;
    options: {
        value: string;
        label: string;
        description: string;
    }[];
};

export type FAQ = {
    q: string;
    a: string;
};

export type SelectedFacets = {
    [key: string]: string | null;
};
