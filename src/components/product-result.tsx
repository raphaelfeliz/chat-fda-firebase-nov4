
'use client';
import type { Product, SelectedFacets } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ProductList } from './product-list';
import Link from 'next/link';

type ProductResultProps = {
  products: Product[];
  onReset: () => void;
  selectedFacets: SelectedFacets;
};

export function ProductResult({ products, onReset, selectedFacets }: ProductResultProps) {
  const firstProduct = products.length > 0 ? products[0] : null;
  
  const whatsappMessage = firstProduct ? `Olá! Tenho interesse no produto: ${firstProduct.name}. Poderia me passar mais informações?` : '';
  const whatsappUrl = firstProduct ? `${firstProduct.whatsappUrl}?text=${encodeURIComponent(whatsappMessage)}` : '#';

  return (
    <Card className="w-full shadow-none border-none bg-transparent">
      <CardHeader className="text-center px-0 pt-0">
        <CardTitle className="text-2xl">Produtos Recomendados</CardTitle>
      </CardHeader>
      <CardContent className="px-0">
        {firstProduct && (
            <div className="flex justify-center items-center gap-2 my-4">
                <Button asChild className="flex-grow max-w-xs">
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                    WhatsApp
                  </a>
                </Button>
                <Button asChild variant="outline" className="flex-grow max-w-xs">
                  <Link href={firstProduct.productUrl} target="_blank">
                    Ver Detalhes
                  </Link>
                </Button>
            </div>
        )}
        <div className="space-y-8">
            <ProductList products={products} />
        </div>
      </CardContent>
    </Card>
  );
}
