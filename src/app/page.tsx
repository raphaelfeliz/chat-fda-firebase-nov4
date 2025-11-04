import { AppHeader } from '@/components/app-header';
import { MainTabs } from '@/components/main-tabs';
import { products } from '@/lib/products';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <AppHeader />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <MainTabs allProducts={products} />
      </main>
      <footer className="text-center p-4 text-muted-foreground text-sm">
        <p>&copy; {new Date().getFullYear()} FdA Chat. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}
