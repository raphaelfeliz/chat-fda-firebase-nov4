'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { ProductFacet, SelectedFacets } from '@/lib/types';
import { ChevronRight } from 'lucide-react';

type DeterministicFlowProps = {
  currentQuestion: ProductFacet | null;
  onFacetSelect: (attribute: string, value: string) => void;
  getOptionsForQuestion: (facet: ProductFacet) => ProductFacet['options'];
};

export function DeterministicFlow({ currentQuestion, onFacetSelect, getOptionsForQuestion }: DeterministicFlowProps) {

  if (!currentQuestion) {
    return (
      <div className="text-center p-8">
        <p className="text-muted-foreground">Carregando a próxima pergunta...</p>
      </div>
    );
  }

  const options = getOptionsForQuestion(currentQuestion);

  return (
    <Card className="w-full shadow-none border-none bg-transparent">
      <CardHeader className="px-0 pt-0">
        <CardTitle className="text-2xl">{currentQuestion.question}</CardTitle>
        <CardDescription>
            {options.length > 0
            ? 'Selecione uma das opções abaixo para prosseguir.'
            : 'Não há opções disponíveis para a seleção atual. Tente alterar um filtro anterior.'}
        </CardDescription>
      </CardHeader>
      <CardContent className="p-0 pt-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {options.map((option) => (
                <button
                    key={option.value}
                    onClick={() => onFacetSelect(currentQuestion.attribute, option.value)}
                    className="text-left p-4 rounded-lg border bg-card hover:bg-accent hover:border-primary transition-all group"
                >
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="font-semibold text-card-foreground">{option.label}</h3>
                            <p className="text-sm text-muted-foreground mt-1">{option.description}</p>
                        </div>
                        <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors mt-0.5" />
                    </div>
                </button>
            ))}
        </div>
      </CardContent>
    </Card>
  );
}
