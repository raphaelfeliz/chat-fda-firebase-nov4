'use client';

import Image from 'next/image';
import type { Product } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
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
      <CardHeader className="p-0">
        <Carousel className="w-full">
            <CarouselContent>
                {product.images.map((src, index) => (
                    <CarouselItem key={index}>
                        <div className="relative aspect-video">
                            <Image
                                src={src}
                                alt={`${product.name} - imagem ${index + 1}`}
                                fill
                                className="object-cover rounded-t-lg"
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
        <div className="p-6">
            <CardTitle>{product.name}</CardTitle>
            <CardDescription>Cód: {product.id}</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="flex-grow p-6 pt-0">
        <p className="text-sm text-muted-foreground mb-4">{product.description}</p>
      </CardContent>
      <CardFooter className="flex flex-col sm:flex-row justify-start items-stretch sm:items-center gap-2 bg-muted/30 p-4 border-t">
        <Button asChild className="flex-grow">
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            Negociar no WhatsApp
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
