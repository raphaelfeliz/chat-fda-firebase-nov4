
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
        <p className="text-muted-foreground mt-2">Não encontramos produtos com os filtros selecionados. Tente alterar sua busca.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
