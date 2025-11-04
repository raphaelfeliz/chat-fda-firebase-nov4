
import Image from 'next/image';

export function AppHeader() {
  return (
    <header className="bg-background text-foreground p-4 border-b">
      <div className="container mx-auto flex items-center justify-center gap-3">
        <Image 
          src="/logo.svg" 
          alt="Fábrica do Alumínio Logo" 
          width={32} 
          height={32} 
          className="h-8 w-8"
        />
        <h1 className="text-lg font-semibold">Assistente de Produtos</h1>
      </div>
    </header>
  );
}
