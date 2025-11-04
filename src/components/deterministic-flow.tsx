
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { ProductFacet, SelectedFacets, Product } from '@/lib/types';
import Image from 'next/image';

type DeterministicFlowProps = {
  currentQuestion: ProductFacet | null;
  onFacetSelect: (attribute: string, value: string) => void;
  getOptionsForQuestion: (facet: ProductFacet) => ProductFacet['options'];
  selectedFacets: SelectedFacets;
  productCatalog: Product[];
};

export function DeterministicFlow({ currentQuestion, onFacetSelect, getOptionsForQuestion, selectedFacets, productCatalog }: DeterministicFlowProps) {

  if (!currentQuestion) {
    return (
      <div className="text-center p-8">
        <p className="text-muted-foreground">Carregando...</p>
      </div>
    );
  }

  const getRepresentativeImage = (attribute: string, value: string): string | null => {
    // When finding a representative image, we need to respect the product hierarchy.
    // e.g. for "porta-correr", we should not show a "janela-correr"
    const tempFilters: SelectedFacets = { ...selectedFacets };

    // If the current question is about the 'sistema', we must ensure we respect the 'categoria'
    if (attribute === 'sistema') {
      const categoria = selectedFacets['categoria'];
      if (categoria === 'porta' && value.startsWith('janela-')) {
        // This is a window system option shown for a door, which is wrong.
        // This case should ideally be handled by getOptionsForQuestion, but as a safeguard:
        return null;
      }
      if (categoria === 'janela' && value.startsWith('porta-')) {
        return null;
      }
    }
    tempFilters[attribute] = value;
    
    const firstMatch = productCatalog.find(product => {
      return Object.entries(tempFilters).every(([key, filterValue]) => {
        if (filterValue === null || filterValue === undefined) return true;
        // Check if product has this attribute before comparing
        if (!product.attributes.hasOwnProperty(key)) return false;
        return product.attributes[key] === filterValue;
      });
    });

    return firstMatch ? firstMatch.images[0] : 'https://storage.googleapis.com/ai-studio-bucket-632357271427-us-west1/assets/images/placeholder.png';
  };

  const options = getOptionsForQuestion(currentQuestion);

  return (
    <Card className="w-full shadow-none border-none bg-transparent">
      <CardHeader className="px-0 pt-0">
        <CardTitle className="text-2xl">{currentQuestion.question}</CardTitle>
      </CardHeader>
      <CardContent className="p-0 pt-6">
        <div className="flex flex-wrap gap-4">
            {options.map((option) => {
                const imageUrl = getRepresentativeImage(currentQuestion.attribute, option.value);
                return (
                    <button
                        key={option.value}
                        onClick={() => onFacetSelect(currentQuestion.attribute, option.value)}
                        className="text-left rounded-lg border bg-card hover:bg-accent hover:border-primary transition-all group w-[30%] overflow-hidden"
                    >
                        <div className="relative aspect-square w-full">
                           {imageUrl ? (
                                <div className="relative h-full p-4">
                                    <Image
                                        src={imageUrl}
                                        alt={option.label}
                                        fill
                                        className="object-contain"
                                    />
                                </div>
                           ) : <div className="bg-muted h-full w-full"></div>}
                        </div>
                        <div className="p-3 bg-primary text-primary-foreground">
                            <h3 className="font-semibold text-center">{option.label}</h3>
                        </div>
                    </button>
                )
            })}
        </div>
      </CardContent>
    </Card>
  );
}
