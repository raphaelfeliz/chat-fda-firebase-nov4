'use client';

import { useState } from 'react';
import type { Product, SelectedFacets, ProductFacet } from '@/lib/types';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { DeterministicFlow } from '@/components/deterministic-flow';
import { ChatAiFlow } from '@/components/chat-ai-flow';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Bot } from 'lucide-react';
import { facets as allFacets } from '@/lib/product_data';

type MainTabsProps = {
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

  const getFacetLabel = (attribute: string) => {
    const facet = allFacets.find(f => f.attribute === attribute);
    return facet ? facet.question.replace('Qual', '').replace('O que você procura?', 'Tipo').trim() : attribute;
  };

  const getOptionLabel = (attribute: string, value: string) => {
    const facet = allFacets.find(f => f.attribute === attribute);
    if (!facet) return value;
    const option = facet.options.find(o => o.value === value);
    return option ? option.label : value;
  };
  
  const hasSelections = Object.values(selectedFacets).some(v => v !== null && v !== undefined);

  return (
    <Card className="w-full shadow-lg">
        <CardHeader>
            <CardTitle>Encontre seu Produto</CardTitle>
            <CardDescription>
                Responda as perguntas no modo Guiado ou converse com nosso Assistente de IA para encontrar o produto ideal.
            </CardDescription>
            {hasSelections && (
                <div className="pt-4 flex flex-wrap gap-2 items-center">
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
        </CardHeader>
        <CardContent>
            <Tabs defaultValue="deterministic" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="deterministic">
                        <Bot className="mr-2 h-4 w-4" />
                        Modo Guiado
                    </TabsTrigger>
                    <TabsTrigger value="chat">
                        <Sparkles className="mr-2 h-4 w-4" />
                        Assistente IA
                    </TabsTrigger>
                </TabsList>
                <TabsContent value="deterministic" className="mt-6">
                    <DeterministicFlow
                        currentQuestion={currentQuestion}
                        onFacetSelect={onFacetSelect}
                        getOptionsForQuestion={getOptionsForQuestion}
                    />
                </TabsContent>
                <TabsContent value="chat" className="mt-6">
                    <div className="space-y-4">
                        {aiAnswer && (
                            <div className="p-4 bg-accent rounded-lg">
                                <p className="text-sm text-accent-foreground">{aiAnswer}</p>
                            </div>
                        )}
                        <p className="text-sm text-muted-foreground">Descreva o que você precisa ou faça uma pergunta sobre nossos produtos e serviços.</p>
                        <ChatAiFlow 
                            filteredProducts={filteredProducts} 
                            setSelectedFacets={setSelectedFacets}
                            onNewAnswer={setAiAnswer}
                            calculateNextStep={calculateNextStep}
                            setIsFinished={setIsFinished}
                            setCurrentQuestion={setCurrentQuestion}
                            setFilteredProducts={setFilteredProducts}
                        />
                    </div>
                </TabsContent>
            </Tabs>
        </CardContent>
    </Card>
  );
}
