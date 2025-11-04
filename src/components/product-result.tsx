'use client';
import type { Product } from '@/lib/types';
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
};

export function ProductResult({ products, onReset }: ProductResultProps) {
    const [summary, setSummary] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const { toast } = useToast();

    useEffect(() => {
        const fetchSummary = async () => {
            if (products.length > 0) {
                setIsLoading(true);
                try {
                    const productAttributes = products.map(p => p.attributes);
                    const response = await summarizeProducts({ products: productAttributes });
                    setSummary(response.summary);
                } catch (error) {
                    console.error("Error fetching summary:", error);
                    toast({
                        variant: "destructive",
                        title: "Erro ao gerar o resumo",
                        description: "Não foi possível carregar o resumo dos produtos. Por favor, tente novamente.",
                    });
                    setSummary('Não foi possível gerar um resumo para estes produtos no momento.');
                } finally {
                    setIsLoading(false);
                }
            } else {
                setIsLoading(false);
                setSummary('');
            }
        };

        fetchSummary();
    }, [products, toast]);


  return (
    <Card className="w-full shadow-lg">
      <CardHeader className="text-center">
        <CardTitle className="text-3xl">Produtos Recomendados</CardTitle>
        <CardDescription>
            {isLoading ? (
                <div className="flex items-center justify-center gap-2 mt-2">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Analisando os melhores produtos para você...</span>
                </div>
            ) : (
                summary || 'Estes são os produtos que melhor se encaixam no que você precisa.'
            )}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-8">
            <ProductList products={products} />
            <div className="text-center pt-6 border-t">
                <p className="text-muted-foreground mb-4">Não encontrou o que queria ou quer refinar a busca?</p>
                <Button onClick={onReset}>Começar Novamente</Button>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
