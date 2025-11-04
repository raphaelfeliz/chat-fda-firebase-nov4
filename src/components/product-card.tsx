
'use client';

import Image from 'next/image';
import type { Product } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Link from 'next/link';

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const whatsappMessage = `Olá! Tenho interesse no produto: ${product.name}. Poderia me passar mais informações?`;
  const whatsappUrl = `${product.whatsappUrl}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <Card className="flex flex-col h-full overflow-hidden transition-transform transform hover:-translate-y-1 hover:shadow-xl">
      <CardHeader className="p-0 relative flex-grow">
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
        
      </CardHeader>
      <CardContent className="p-6 pt-2">
        <CardTitle className="text-base leading-tight">{product.name}</CardTitle>
      </CardContent>
      <CardFooter className="flex flex-col sm:flex-row justify-start items-stretch sm:items-center gap-2 p-4 border-t">
        <Button asChild className="flex-grow">
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
        </Button>
        <Button asChild variant="outline" className="flex-grow">
          <Link href={product.productUrl} target="_blank">
            Ver Detalhes
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
