
'use client';
import type { Product, SelectedFacets } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ProductList } from './product-list';
import { summarizeProducts } from '@/ai/flows/summarize-search-results';
import { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

type ProductResultProps = {
  products: Product[];
  onReset: () => void;
  selectedFacets: SelectedFacets;
};

export function ProductResult({ products, onReset, selectedFacets }: ProductResultProps) {
    const [summary, setSummary] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const { toast } = useToast();

    useEffect(() => {
        const fetchSummary = async () => {
            if (products.length > 0) {
                setIsLoading(true);
                try {
                    const productAttributes = products.map(p => p.attributes);

                    const filters = Object.entries(selectedFacets).reduce((acc, [key, value]) => {
                        if (value) {
                            acc[key] = value;
                        }
                        return acc;
                    }, {} as {[key: string]: string});


                    const response = await summarizeProducts({ products: productAttributes, ...filters });
                    setSummary(response.summary);
                } catch (error) {
                    console.error("Error fetching summary:", error);
                    toast({
                        variant: "destructive",
                        title: "Erro ao gerar o resumo",
                        description: "Não foi possível carregar o resumo dos produtos.",
                    });
                    setSummary('');
                } finally {
                    setIsLoading(false);
                }
            } else {
                setIsLoading(false);
                setSummary('');
            }
        };

        fetchSummary();
    }, [products, selectedFacets, toast]);


  return (
    <Card className="w-full shadow-none border-none bg-transparent">
      <CardHeader className="text-center px-0 pt-0">
        <CardTitle className="text-2xl">Produtos Recomendados</CardTitle>
        { (isLoading || summary) &&
          <CardDescription className="min-h-[20px] flex items-center justify-center">
              {isLoading ? (
                  <div className="flex items-center justify-center gap-2 mt-2 text-sm text-muted-foreground">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Analisando...</span>
                  </div>
              ) : (
                  summary
              )}
          </CardDescription>
        }
      </CardHeader>
      <CardContent className="px-0">
        <div className="space-y-8">
            <ProductList products={products} />
            <div className="text-center pt-4 mt-4 border-t">
                <Button onClick={onReset} size="lg">Começar Novamente</Button>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
