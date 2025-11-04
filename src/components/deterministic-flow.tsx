"use client";

import { useState, useMemo } from 'react';
import type { Product, FilterChoices } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ProductList } from '@/components/product-list';
import { Separator } from '@/components/ui/separator';
import { X, ArrowRight, RotateCcw } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

type DeterministicFlowProps = {
  allProducts: Product[];
};

const initialChoices: FilterChoices = {
  categoria: null,
  sistema: null,
  persiana: null,
  isMotorizada: null,
  material: null,
  largura: null,
};

type Step = 'categoria' | 'sistema' | 'persiana' | 'isMotorizada' | 'material' | 'largura' | 'done';

export function DeterministicFlow({ allProducts }: DeterministicFlowProps) {
  const [choices, setChoices] = useState<FilterChoices>(initialChoices);
  const [currentStep, setCurrentStep] = useState<Step>('categoria');

  const filteredProducts = useMemo(() => {
    return allProducts.filter(p => {
      if (choices.categoria && p.categoria !== choices.categoria) return false;
      if (choices.sistema && p.sistema !== choices.sistema) return false;
      if (choices.persiana && p.persiana !== choices.persiana) return false;
      if (choices.isMotorizada !== null && p.isMotorizada !== choices.isMotorizada) return false;
      if (choices.material && p.material !== choices.material) return false;
      if (choices.largura && (p.minLargura > choices.largura || p.maxLargura < choices.largura)) return false;
      return true;
    });
  }, [choices, allProducts]);

  const getOptionsFor = (field: Exclude<Step, 'largura' | 'done'>) => {
    const available = allProducts.filter(p => {
        if (choices.categoria && field !== 'categoria' && p.categoria !== choices.categoria) return false;
        if (choices.sistema && field !== 'sistema' && p.sistema !== choices.sistema) return false;
        if (choices.persiana && field !== 'persiana' && p.persiana !== choices.persiana) return false;
        if (choices.isMotorizada !== null && field !== 'isMotorizada' && p.isMotorizada !== choices.isMotorizada) return false;
        if (choices.material && field !== 'material' && p.material !== choices.material) return false;
        return true;
    });
    return [...new Set(available.map(p => p[field]))];
  };

  const handleSelect = (step: Step, value: string | boolean) => {
    setChoices(prev => ({ ...prev, [step]: value }));
    const nextStepMap: Record<Step, Step> = {
      categoria: 'sistema',
      sistema: 'persiana',
      persiana: 'isMotorizada',
      isMotorizada: 'material',
      material: 'largura',
      largura: 'done',
      done: 'done',
    };
    setCurrentStep(nextStepMap[step]);
  };

  const handleWidthChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value ? parseInt(e.target.value, 10) : null;
    setChoices(prev => ({ ...prev, largura: value }));
  };

  const handleWidthSubmit = () => {
    setCurrentStep('done');
  };

  const resetFilter = (step: keyof FilterChoices) => {
      const stepOrder: (keyof FilterChoices)[] = ['categoria', 'sistema', 'persiana', 'isMotorizada', 'material', 'largura'];
      const resetIndex = stepOrder.indexOf(step);
      
      const newChoices: FilterChoices = {...choices};
      stepOrder.slice(resetIndex).forEach(s => {
          newChoices[s] = null;
      });
      
      setChoices(newChoices);
      setCurrentStep(step);
  };
  
  const resetAll = () => {
    setChoices(initialChoices);
    setCurrentStep('categoria');
  };

  const renderStepContent = () => {
    if (currentStep === 'done') {
      return (
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-4">Seleção Concluída</h3>
          <p className="text-muted-foreground mb-6">Baseado em suas escolhas, encontramos os seguintes produtos. Se desejar, você pode refinar sua busca ou começar novamente.</p>
        </div>
      );
    }

    if (currentStep === 'largura') {
      return (
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-2">Qual a largura desejada (em cm)?</h3>
          <p className="text-muted-foreground mb-4">Informe a medida da sua janela ou do espaço onde o produto será instalado.</p>
          <div className="flex flex-col sm:flex-row gap-2 items-start">
            <Input
              type="number"
              placeholder="Ex: 150"
              value={choices.largura || ''}
              onChange={handleWidthChange}
              className="max-w-xs"
            />
            <Button onClick={handleWidthSubmit}>Confirmar Largura <ArrowRight className="ml-2 h-4 w-4" /></Button>
          </div>
        </div>
      );
    }
    
    const stepLabels: Record<string, string> = {
      categoria: 'Qual categoria de produto você procura?',
      sistema: 'Qual sistema de acionamento prefere?',
      persiana: 'Qual tipo de persiana ou cortina?',
      isMotorizada: 'Deseja uma opção motorizada?',
      material: 'Qual material você prefere?',
    };
    const options = getOptionsFor(currentStep);

    if (options.length === 0 && currentStep !== 'categoria') {
        return (
            <div>
                <p className="text-muted-foreground mb-4">Não há opções disponíveis para esta combinação. Por favor, ajuste sua seleção anterior.</p>
            </div>
        )
    }

    if (options.length === 1 && currentStep !== 'isMotorizada' && currentStep !== 'categoria') {
        handleSelect(currentStep, options[0] as string);
        return <p className='text-muted-foreground'>Apenas uma opção disponível, selecionando automaticamente...</p>;
    }

    return (
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4">{stepLabels[currentStep]}</h3>
        <div className="flex flex-wrap gap-2">
          {options.map((option, i) => (
            <Button
              key={i}
              variant="outline"
              onClick={() => handleSelect(currentStep, option)}
            >
              {typeof option === 'boolean' ? (option ? 'Sim' : 'Não') : option}
            </Button>
          ))}
        </div>
      </div>
    );
  };
  
  const selectedChoices = Object.entries(choices).filter(([, value]) => value !== null);

  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <CardTitle>Encontre seu Produto Ideal</CardTitle>
        <CardDescription>Siga os passos para filtrar e encontrar exatamente o que você precisa.</CardDescription>
        
        {selectedChoices.length > 0 && (
          <>
            <Separator className="my-4"/>
            <div className="flex items-center gap-4 flex-wrap">
              <div className="flex items-center gap-2 flex-wrap">
                <h4 className="text-sm font-medium">Sua seleção:</h4>
                  {Object.entries(choices).map(([key, value]) => {
                    if (value === null) return null;
                    const labels: Record<string, string> = { categoria: "Categoria", sistema: "Sistema", persiana: "Tipo", isMotorizada: "Motor", material: "Material", largura: "Largura" };
                    const displayValue = typeof value === 'boolean' ? (value ? 'Sim' : 'Não') : (key === 'largura' ? `${value} cm` : value);
                    return (
                        <Badge key={key} variant="secondary" className="flex items-center gap-1.5 pl-2.5 pr-1 py-1 text-sm">
                            <span>{labels[key]}: {displayValue}</span>
                            <button onClick={() => resetFilter(key as keyof FilterChoices)} className="rounded-full hover:bg-black/10 p-0.5">
                                <X className="h-3 w-3" />
                            </button>
                        </Badge>
                    );
                  })}
              </div>
              <Button variant="ghost" size="sm" onClick={resetAll} className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
                <RotateCcw className="h-4 w-4" />
                Limpar Tudo
              </Button>
            </div>
          </>
        )}
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="min-h-[10rem] p-6 bg-card rounded-lg border">
            {renderStepContent()}
        </div>
        <div>
          <h3 className="text-xl font-semibold text-foreground mb-4">Produtos Disponíveis ({filteredProducts.length})</h3>
          <ProductList products={filteredProducts} />
        </div>
      </CardContent>
    </Card>
  );
}
