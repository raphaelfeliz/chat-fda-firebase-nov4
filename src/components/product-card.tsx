"use client";

import Image from 'next/image';
import type { Product } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from '@/components/ui/dialog';
import { ContactForm } from '@/components/contact-form';
import { Tag } from 'lucide-react';
import { useState } from 'react';

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
    const [isDialogOpen, setIsDialogOpen] = useState(false);
  return (
    <Card className="flex flex-col h-full overflow-hidden transition-transform transform hover:-translate-y-1 hover:shadow-xl">
      <CardHeader className="p-0">
        <div className="relative aspect-video">
          <Image
            src={product.imageUrl}
            alt={product.description}
            data-ai-hint={product.imageHint}
            fill
            className="object-cover rounded-t-lg"
          />
        </div>
        <div className="p-6">
            <CardTitle>{product.persiana} {product.material}</CardTitle>
            <CardDescription>{product.categoria} - Sistema {product.sistema}</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="flex-grow p-6 pt-0">
        <p className="text-sm text-muted-foreground mb-4">{product.description}</p>
        <div className="flex flex-wrap gap-2">
            {product.isMotorizada && <Badge>Motorizada</Badge>}
            <Badge variant="secondary">Largura: {product.minLargura}-{product.maxLargura} cm</Badge>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between items-center bg-muted/30 p-4 border-t">
        <div className="text-lg font-semibold text-foreground">
          R$ {product.preco.toFixed(2)}
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
                <Button>
                    <Tag className="mr-2 h-4 w-4" />
                    Obter Orçamento
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Solicitar Orçamento</DialogTitle>
                    <DialogDescription>
                        Preencha seus dados e um de nossos consultores entrará em contato com um orçamento para o produto '{product.persiana} {product.material}'.
                    </DialogDescription>
                </DialogHeader>
                <ContactForm 
                    productName={`${product.persiana} ${product.material}`} 
                    onSuccess={() => setIsDialogOpen(false)}
                />
            </DialogContent>
        </Dialog>
      </CardFooter>
    </Card>
  );
}
