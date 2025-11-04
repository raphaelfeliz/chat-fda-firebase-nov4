
'use client';
import { useState, useMemo, useCallback, useEffect } from 'react';
import { AppHeader } from '@/components/app-header';
import { ProductResult } from '@/components/product-result';
import { productCatalog, facets } from '@/lib/product_data';
import type { Product, ProductFacet, SelectedFacets } from '@/lib/types';
import { Footer } from '@/components/footer';
import { Badge } from '@/components/ui/badge';
import { X } from 'lucide-react';
import { DeterministicFlow } from '@/components/deterministic-flow';
import { ChatAiFlow } from '@/components/chat-ai-flow';
import { Card, CardContent } from '@/components/ui/card';

export default function Home() {
  const [selectedFacets, setSelectedFacets] = useState<SelectedFacets>({});
  const [currentQuestion, setCurrentQuestion] = useState<ProductFacet | null>(null);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(productCatalog);
  const [isFinished, setIsFinished] = useState(false);
  const [activeTab, setActiveTab] = useState('deterministic');
  const [aiAnswer, setAiAnswer] = useState<string | null>(null);

  const getOptionLabel = (attribute: string, value: string) => {
    const facet = facets.find(f => f.attribute === attribute);
    if (!facet) return value;
    const option = facet.options.find(o => o.value === value);
    return option ? option.label : value;
  };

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
  
  const handleRemoveFacet = (attributeToRemove: string) => {
    const facetIndexToRemove = facets.findIndex(f => f.attribute === attributeToRemove);
    if (facetIndexToRemove === -1) return;

    const newFilters: SelectedFacets = {};
    for (let i = 0; i < facetIndexToRemove; i++) {
        const facet = facets[i];
        if (selectedFacets[facet.attribute]) {
            newFilters[facet.attribute] = selectedFacets[facet.attribute];
        }
    }

    const { nextQuestion, availableProducts, nextFilters } = calculateNextStep(newFilters);
    setCurrentQuestion(nextQuestion);
    setFilteredProducts(availableProducts);
    setSelectedFacets(nextFilters);
    setIsFinished(false);
  };

  const handleReset = () => {
    const { nextQuestion, availableProducts, nextFilters } = calculateNextStep({});
    setCurrentQuestion(nextQuestion);
    setFilteredProducts(availableProducts);
    setSelectedFacets(nextFilters);
    setIsFinished(false);
  };

  const hasActiveFilters = Object.values(selectedFacets).some(v => v !== null && v !== undefined);
  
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
      <AppHeader activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="flex-grow container mx-auto p-4 flex justify-center">
        <div className="w-full max-w-4xl">
            <div className="h-[72px] mb-4">
                <div className="flex flex-wrap gap-2 items-center">
                    {(hasActiveFilters || isFinished) && (
                        <Badge
                          variant="secondary"
                          onClick={handleReset}
                          className="cursor-pointer"
                        >
                          <span className="font-semibold">Começar Novamente</span>
                        </Badge>
                    )}
                    {facets.map(({ attribute }) => {
                        const value = selectedFacets[attribute];
                        if (value === null || value === undefined) return null;
                        return (
                            <Badge key={attribute} variant="secondary">
                                <span className="font-semibold">{getOptionLabel(attribute, value as string)}</span>
                                <button onClick={() => handleRemoveFacet(attribute)} className="ml-2 rounded-full hover:bg-black/10 p-0.5">
                                    <X size={14} />
                                </button>
                            </Badge>
                        )
                    })}
                </div>
            </div>
            
            <Card className="w-full shadow-none border-none bg-transparent">
              <CardContent className="p-0">
                {activeTab === 'deterministic' && (
                  isFinished ? (
                    <ProductResult products={filteredProducts} onReset={handleReset} selectedFacets={selectedFacets} />
                  ) : (
                    <DeterministicFlow
                        currentQuestion={currentQuestion}
                        onFacetSelect={handleFacetSelect}
                        getOptionsForQuestion={getOptionsForQuestion}
                    />
                  )
                )}
                {activeTab === 'chat' && (
                  <ChatAiFlow 
                      filteredProducts={filteredProducts} 
                      setSelectedFacets={setSelectedFacets}
                      onNewAnswer={setAiAnswer}
                      calculateNextStep={calculateNextStep}
                      setIsFinished={setIsFinished}
                      setCurrentQuestion={setCurrentQuestion}
                      setFilteredProducts={setFilteredProducts}
                  />
                )}
              </CardContent>
            </Card>

        </div>
      </main>
      <Footer />
    </div>
  );
}
