import type { Product } from '@/lib/types';
import { ProductCard } from '@/components/product-card';

type ProductListProps = {
  products: Product[];
};

export function ProductList({ products }: ProductListProps) {
  if (products.length === 0) {
    return (
      <div className="text-center py-16 px-6 bg-card rounded-lg border border-dashed">
        <h3 className="text-lg font-semibold text-foreground">Nenhum produto encontrado</h3>
        <p className="text-muted-foreground mt-2">Tente ajustar sua busca ou limpar os filtros para ver mais opções.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
