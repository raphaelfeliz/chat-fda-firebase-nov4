import Image from 'next/image';

export function AppHeader() {
  return (
    <header className="bg-background text-foreground p-4 shadow-sm border-b">
      <div className="container mx-auto flex items-center justify-center gap-4">
        <Image 
          src="/logo.svg" 
          alt="Fábrica do Alumínio Logo" 
          width={40} 
          height={40} 
          className="h-10 w-10"
        />
        <div className="text-center">
            <h1 className="text-xl font-bold">Assistente de Produtos</h1>
            <p className="text-sm text-muted-foreground">Fábrica do Alumínio</p>
        </div>
      </div>
    </header>
  );
}
