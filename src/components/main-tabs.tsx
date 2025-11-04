"use client";

import type { Product } from "@/lib/types";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DeterministicFlow } from "@/components/deterministic-flow";
import { ChatAiFlow } from "@/components/chat-ai-flow";

type MainTabsProps = {
  allProducts: Product[];
};

export function MainTabs({ allProducts }: MainTabsProps) {
  return (
    <Tabs defaultValue="deterministic" className="w-full">
      <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto">
        <TabsTrigger value="deterministic">Passo a Passo</TabsTrigger>
        <TabsTrigger value="chat">Assistente AI</TabsTrigger>
      </TabsList>
      <TabsContent value="deterministic" className="mt-6">
        <DeterministicFlow allProducts={allProducts} />
      </TabsContent>
      <TabsContent value="chat" className="mt-6">
        <ChatAiFlow allProducts={allProducts} />
      </TabsContent>
    </Tabs>
  );
}
