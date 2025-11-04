
import Image from 'next/image';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Bot, Sparkles } from 'lucide-react';

type AppHeaderProps = {
  activeTab: string;
  onTabChange: (value: string) => void;
};

export function AppHeader({ activeTab, onTabChange }: AppHeaderProps) {
  return (
    <header className="bg-background text-foreground p-4 border-b">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Image 
            src="/logo.svg" 
            alt="Fábrica do Alumínio Logo" 
            width={32} 
            height={32} 
            className="h-8 w-8"
          />
          <h1 className="text-lg font-semibold">Assistente de Produtos</h1>
        </div>
        <Tabs value={activeTab} onValueChange={onTabChange} className="w-auto">
            <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="deterministic">
                    <Bot className="mr-2 h-4 w-4" />
                    Guiado
                </TabsTrigger>
                <TabsTrigger value="chat">
                    <Sparkles className="mr-2 h-4 w-4" />
                    IA
                </TabsTrigger>
            </TabsList>
        </Tabs>
      </div>
    </header>
  );
}
