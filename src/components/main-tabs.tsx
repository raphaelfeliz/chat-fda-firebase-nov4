
'use client';

import { useState } from 'react';
import type { Product, SelectedFacets, ProductFacet } from '@/lib/types';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { DeterministicFlow } from '@/components/deterministic-flow';
import { ChatAiFlow } from '@/components/chat-ai-flow';
import { Card, CardContent } from '@/components/ui/card';
import { Sparkles, Bot } from 'lucide-react';
import { ProductResult } from './product-result';

type MainTabsProps = {
  isFinished: boolean;
  products: Product[];
  onReset: () => void;
  currentQuestion: ProductFacet | null;
  onFacetSelect: (attribute: string, value: string) => void;
  selectedFacets: SelectedFacets;
  filteredProducts: Product[];
  getOptionsForQuestion: (facet: ProductFacet) => ProductFacet['options'];
  setSelectedFacets: (facets: SelectedFacets) => void;
  calculateNextStep: (currentFilters: SelectedFacets) => { nextQuestion: ProductFacet | null; availableProducts: Product[]; nextFilters: SelectedFacets };
  setIsFinished: (isFinished: boolean) => void;
  setCurrentQuestion: (question: ProductFacet | null) => void;
  setFilteredProducts: (products: Product[]) => void;
};

export function MainTabs({
  isFinished,
  products,
  onReset,
  currentQuestion,
  onFacetSelect,
  selectedFacets,
  filteredProducts,
  getOptionsForQuestion,
  setSelectedFacets,
  calculateNextStep,
  setIsFinished,
  setCurrentQuestion,
  setFilteredProducts
}: MainTabsProps) {

  const [aiAnswer, setAiAnswer] = useState<string | null>(null);

  return (
    <Card className="w-full shadow-none border-none bg-transparent">
        <CardContent className="p-0">
            <Tabs defaultValue="deterministic" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="deterministic">
                        <Bot className="mr-2 h-4 w-4" />
                        Guiado
                    </TabsTrigger>
                    <TabsTrigger value="chat">
                        <Sparkles className="mr-2 h-4 w-4" />
                        IA
                    </TabsTrigger>
                </TabsList>
                <TabsContent value="deterministic" className="mt-6">
                    {isFinished ? (
                      <ProductResult products={filteredProducts} onReset={onReset} selectedFacets={selectedFacets} />
                    ) : (
                      <DeterministicFlow
                          currentQuestion={currentQuestion}
                          onFacetSelect={onFacetSelect}
                          getOptionsForQuestion={getOptionsForQuestion}
                      />
                    )}
                </TabsContent>
                <TabsContent value="chat" className="mt-6">
                    <ChatAiFlow 
                        filteredProducts={filteredProducts} 
                        setSelectedFacets={setSelectedFacets}
                        onNewAnswer={setAiAnswer}
                        calculateNextStep={calculateNextStep}
                        setIsFinished={setIsFinished}
                        setCurrentQuestion={setCurrentQuestion}
                        setFilteredProducts={setFilteredProducts}
                    />
                </TabsContent>
            </Tabs>
        </CardContent>
    </Card>
  );
}
