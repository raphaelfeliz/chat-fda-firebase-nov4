
'use client';

import { Card, CardContent } from '@/components/ui/card';
import type { ProductFacet, SelectedFacets, Product } from '@/lib/types';
import { ChevronRight } from 'lucide-react';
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
    const tempFilters = { ...selectedFacets, [attribute]: value };
    const firstMatch = productCatalog.find(product => {
      return Object.entries(tempFilters).every(([key, filterValue]) => {
        if (filterValue === null || filterValue === undefined) return true;
        return product.attributes[key] === filterValue;
      });
    });
    return firstMatch ? firstMatch.images[0] : null;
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
                                <Image
                                    src={imageUrl}
                                    alt={option.label}
                                    fill
                                    className="object-cover"
                                />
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
