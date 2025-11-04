
'use client';
import { useState, useMemo, useCallback, useEffect } from 'react';
import { AppHeader } from '@/components/app-header';
import { MainTabs } from '@/components/main-tabs';
import { ProductResult } from '@/components/product-result';
import { productCatalog, facets } from '@/lib/product_data';
import type { Product, ProductFacet, SelectedFacets } from '@/lib/types';
import { Footer } from '@/components/footer';
import { Badge } from '@/components/ui/badge';

export default function Home() {
  const [selectedFacets, setSelectedFacets] = useState<SelectedFacets>({});
  const [currentQuestion, setCurrentQuestion] = useState<ProductFacet | null>(null);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(productCatalog);
  const [isFinished, setIsFinished] = useState(false);

  const getFacetLabel = (attribute: string) => {
    const facet = facets.find(f => f.attribute === attribute);
    return facet ? facet.question.replace('Qual', '').replace('O que você procura?', 'Tipo').trim() : attribute;
  };

  const getOptionLabel = (attribute: string, value: string) => {
    const facet = facets.find(f => f.attribute === attribute);
    if (!facet) return value;
    const option = facet.options.find(o => o.value === value);
    return option ? option.label : value;
  };

  const hasSelections = Object.values(selectedFacets).some(v => v !== null && v !== undefined);

  const calculateNextStep = useCallback((currentFilters: SelectedFacets): { nextQuestion: ProductFacet | null; availableProducts: Product[]; nextFilters: SelectedFacets } => {
    let availableProducts = productCatalog.filter(product => {
      return Object.entries(currentFilters).every(([key, value]) => {
        if (value === null || value === undefined) return true;
        if (!product.attributes.hasOwnProperty(key) && value) return false;
        return product.attributes[key] === value;
      });
    });

    let nextQuestion: ProductFacet | null = null;
    let nextFilters = { ...currentFilters };

    for (const facet of facets) {
        if (nextFilters[facet.attribute] === undefined || nextFilters[facet.attribute] === null) {
            const relevantProductsForFacet = productCatalog.filter(product => {
                return Object.entries(nextFilters).every(([key, value]) => {
                    if (value === null || value === undefined) return true;
                    if (!product.attributes.hasOwnProperty(key) && value) return false;
                    return product.attributes[key] === value;
                });
            });

            const options = [...new Set(relevantProductsForFacet.map(p => p.attributes[facet.attribute]).filter(Boolean))];
            
            const isApplicable = availableProducts.some(p => p.attributes.hasOwnProperty(facet.attribute));

            if (isApplicable && options.length > 1) {
                nextQuestion = facet;
                break;
            } else if (isApplicable && options.length === 1) {
                if(nextFilters[facet.attribute] === null || nextFilters[facet.attribute] === undefined) {
                  nextFilters[facet.attribute] = options[0];
                  availableProducts = availableProducts.filter(p => p.attributes[facet.attribute] === options[0]);
                }
            } else if (!isApplicable) {
                nextFilters[facet.attribute] = null;
            }
        }
    }
    
    const isDone = facets.every(facet => {
      const val = nextFilters[facet.attribute];
      return val !== undefined;
    });

    if (isDone) {
      nextQuestion = null;
    }


    return { nextQuestion, availableProducts, nextFilters };
  }, []);

  useEffect(() => {
    const { nextQuestion, availableProducts, nextFilters } = calculateNextStep({});
    setCurrentQuestion(nextQuestion);
    setFilteredProducts(availableProducts);
    setSelectedFacets(nextFilters);
    setIsFinished(!nextQuestion);
  }, [calculateNextStep]);

  const handleFacetSelect = (attribute: string, value: string) => {
    const newFilters: SelectedFacets = { ...selectedFacets, [attribute]: value };
    
    let result = calculateNextStep(newFilters);
    
    setSelectedFacets(result.nextFilters);
    setFilteredProducts(result.availableProducts);
    setCurrentQuestion(result.nextQuestion);
    setIsFinished(!result.nextQuestion);
  };

  const handleReset = () => {
    const { nextQuestion, availableProducts, nextFilters } = calculateNextStep({});
    setCurrentQuestion(nextQuestion);
    setFilteredProducts(availableProducts);
    setSelectedFacets(nextFilters);
    setIsFinished(false);
  };
  
  const getOptionsForQuestion = (facet: ProductFacet) => {
    const tempFiltered = productCatalog.filter(product => {
      return Object.entries(selectedFacets).every(([key, value]) => {
        if (key === facet.attribute) return true;
        if (value === null || value === undefined) return true;
        return product.attributes[key] === value;
      });
    });
    const availableOptions = [...new Set(tempFiltered.map(p => p.attributes[facet.attribute]).filter(Boolean))];
    return facet.options.filter(opt => availableOptions.includes(opt.value));
  };


  return (
    <div className="flex flex-col min-h-screen bg-background">
      <AppHeader />
      <main className="flex-grow container mx-auto p-4 flex justify-center">
        <div className="w-full max-w-4xl">
            <div className="h-[60px] mb-4">
              {hasSelections && (
                <div className="flex flex-wrap gap-2 items-center">
                    <span className="text-sm font-medium text-muted-foreground">Filtros:</span>
                    {Object.entries(selectedFacets).map(([key, value]) => {
                        if (value === null || value === undefined) return null;
                        return (
                            <Badge key={key} variant="secondary">
                                <span className="font-normal">{getFacetLabel(key)}:</span>&nbsp;
                                <span className="font-semibold">{getOptionLabel(key, value as string)}</span>
                            </Badge>
                        )
                    })}
                </div>
              )}
            </div>
          {isFinished ? (
            <ProductResult products={filteredProducts} onReset={handleReset} />
          ) : (
            <MainTabs
              currentQuestion={currentQuestion}
              onFacetSelect={handleFacetSelect}
              selectedFacets={selectedFacets}
              filteredProducts={filteredProducts}
              getOptionsForQuestion={getOptionsForQuestion}
              setSelectedFacets={setSelectedFacets}
              calculateNextStep={calculateNextStep}
              setIsFinished={setIsFinished}
              setCurrentQuestion={setCurrentQuestion}
              setFilteredProducts={setFilteredProducts}
            />
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
