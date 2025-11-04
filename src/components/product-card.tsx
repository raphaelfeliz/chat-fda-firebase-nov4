
'use client';

import Image from 'next/image';
import type { Product } from '@/lib/types';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Badge } from '@/components/ui/badge';
import { facets } from '@/lib/product_data';

type ProductCardProps = {
  product: Product;
};

const getOptionLabel = (attribute: string, value: string) => {
  const facet = facets.find(f => f.attribute === attribute);
  if (!facet) return value;
  const option = facet.options.find(o => o.value === value);
  return option ? option.label : value;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="text-left rounded-lg border bg-card hover:bg-accent hover:border-primary transition-all group w-full overflow-hidden">
      <div className="relative aspect-square w-full">
        <Carousel className="w-full h-full">
          <CarouselContent className="h-full">
            {product.images.map((src, index) => (
              <CarouselItem key={index} className="h-full">
                <div className="relative h-full p-4">
                  <Image
                    src={src}
                    alt={`${product.name} - imagem ${index + 1}`}
                    fill
                    className="object-contain rounded-t-lg"
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          {product.images.length > 1 && (
            <>
              <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2" />
              <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2" />
            </>
          )}
        </Carousel>
      </div>
      <div className="p-3 bg-primary text-primary-foreground">
        <h3 className="font-semibold text-center text-sm mb-2">{product.name}</h3>
        <div className="flex flex-wrap gap-1 justify-center">
            {Object.entries(product.attributes).map(([key, value]) => (
                <Badge key={key} variant="secondary" className="text-xs bg-white/20 border-none text-primary-foreground">
                    {getOptionLabel(key, value)}
                </Badge>
            ))}
        </div>
      </div>
    </div>
  );
}
