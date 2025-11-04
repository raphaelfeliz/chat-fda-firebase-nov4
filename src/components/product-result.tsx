
'use client';
import type { Product, SelectedFacets } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ProductList } from './product-list';

type ProductResultProps = {
  products: Product[];
  onReset: () => void;
  selectedFacets: SelectedFacets;
};

export function ProductResult({ products, onReset }: ProductResultProps) {
  return (
    <Card className="w-full shadow-none border-none bg-transparent">
      <CardHeader className="text-center px-0 pt-0">
        <CardTitle className="text-2xl">Produtos Recomendados</CardTitle>
      </CardHeader>
      <CardContent className="px-0">
        <div className="space-y-8">
            <ProductList products={products} />
        </div>
      </CardContent>
    </Card>
  );
}
