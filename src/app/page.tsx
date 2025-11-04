'use client';
import { useState, useMemo, useCallback, useEffect } from 'react';
import { AppHeader } from '@/components/app-header';
import { MainTabs } from '@/components/main-tabs';
import { ProductResult } from '@/components/product-result';
import { productCatalog, facets } from '@/lib/product_data';
import type { Product, ProductFacet, SelectedFacets } from '@/lib/types';

export default function Home() {
  const [selectedFacets, setSelectedFacets] = useState<SelectedFacets>({});
  const [currentQuestion, setCurrentQuestion] = useState<ProductFacet | null>(null);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(productCatalog);
  const [isFinished, setIsFinished] = useState(false);

  const calculateNextStep = useCallback((currentFilters: SelectedFacets): { nextQuestion: ProductFacet | null; availableProducts: Product[]; nextFilters: SelectedFacets } => {
    let availableProducts = productCatalog.filter(product => {
      return Object.entries(currentFilters).every(([key, value]) => {
        if (value === null || value === undefined) return true;
        return product.attributes[key] === value;
      });
    });

    let nextQuestion: ProductFacet | null = null;
    let nextFilters = { ...currentFilters };

    for (const facet of facets) {
      if (nextFilters[facet.attribute] === undefined || nextFilters[facet.attribute] === null) {
        const options = [...new Set(availableProducts.map(p => p.attributes[facet.attribute]).filter(Boolean))];

        if (options.length > 1) {
          nextQuestion = facet;
          break; 
        } else if (options.length === 1) {
          nextFilters[facet.attribute] = options[0];
          availableProducts = availableProducts.filter(p => p.attributes[facet.attribute] === options[0]);
        } else {
           nextQuestion = facet;
           break;
        }
      }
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
    let updatedFilters = result.nextFilters;
    
    // Loop for auto-selection
    while (result.nextQuestion && [...new Set(result.availableProducts.map(p => p.attributes[result.nextQuestion!.attribute]).filter(Boolean))].length === 1) {
      const nextAttr = result.nextQuestion.attribute;
      const singleOption = [...new Set(result.availableProducts.map(p => p.attributes[nextAttr]).filter(Boolean))][0];
      updatedFilters[nextAttr] = singleOption;
      result = calculateNextStep(updatedFilters);
    }
    
    setSelectedFacets(updatedFilters);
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
    <div className="flex flex-col min-h-screen bg-secondary">
      <AppHeader />
      <main className="flex-grow container mx-auto p-4 md:p-8 flex justify-center">
        <div className="w-full max-w-4xl">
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
              setCurrentQuestion={setCurrentQuestion}
              setFilteredProducts={setFilteredProducts}
              setIsFinished={setIsFinished}
              calculateNextStep={calculateNextStep}
            />
          )}
        </div>
      </main>
      <footer className="text-center p-4 text-muted-foreground text-sm">
        <p>&copy; {new Date().getFullYear()} Fábrica do Alumínio. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}
