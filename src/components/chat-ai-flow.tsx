
'use client';

import { useState, useRef, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Send, Bot, User, Loader2, Sparkles } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { chatAiProductAssistance } from '@/ai/flows/chat-ai-product-assistance';
import { productCatalog, facets as allFacets, faq } from '@/lib/product_data';
import type { Product, SelectedFacets, ProductFacet } from '@/lib/types';

type ChatAiFlowProps = {
  filteredProducts: Product[];
  setSelectedFacets: (facets: SelectedFacets) => void;
  onNewAnswer: (answer: string) => void;
  calculateNextStep: (currentFilters: SelectedFacets) => { nextQuestion: ProductFacet | null; availableProducts: Product[]; nextFilters: SelectedFacets };
  setIsFinished: (isFinished: boolean) => void;
  setCurrentQuestion: (question: ProductFacet | null) => void;
  setFilteredProducts: (products: Product[]) => void;
};

type Message = {
  role: 'user' | 'assistant';
  content: string;
};

export function ChatAiFlow({ 
  filteredProducts, 
  setSelectedFacets, 
  onNewAnswer,
  calculateNextStep,
  setIsFinished,
  setCurrentQuestion,
  setFilteredProducts
}: ChatAiFlowProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
        scrollAreaRef.current.scrollTo({ top: scrollAreaRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      console.log("Sending to AI:", {
        question: input,
        relevantProducts: filteredProducts,
        knowledgeBase: faq,
        facets: allFacets
      });
      const response = await chatAiProductAssistance({
        question: input,
        relevantProducts: filteredProducts,
        knowledgeBase: faq,
        facets: allFacets
      });
      console.log("Received from AI:", response);

      const assistantMessage: Message = { role: 'assistant', content: response.answer };
      setMessages(prev => [...prev, assistantMessage]);
      onNewAnswer(response.answer);

      const newSelections: SelectedFacets = {};
      let changed = false;
      if (response.extractedAttributes) {
          for (const attr in response.extractedAttributes) {
              const value = response.extractedAttributes[attr];
              if (value) {
                  newSelections[attr] = value;
                  changed = true;
              }
          }
      }

      if(changed) {
        let result = calculateNextStep(newSelections);
        let updatedFilters = result.nextFilters;

        while (result.nextQuestion && [...new Set(result.availableProducts.map(p => p.attributes[result.nextQuestion!.attribute]).filter(Boolean))].length === 1) {
          const nextAttr = result.nextQuestion.attribute;
          const singleOption = [...new Set(result.availableProducts.map(p => p.attributes[nextAttr]).filter(Boolean))][0];
          updatedFilters[nextAttr] = singleOption;
          result = calculateNextStep(updatedFilters);
        }

        setSelectedFacets(updatedFilters);
        setFilteredProducts(result.availableProducts);
        setCurrentQuestion(result.nextQuestion);
        setIsFinished(!result.nextQuestion);
      }


    } catch (error) {
      console.error("AI chat error:", error);
      const errorMessage: Message = { role: 'assistant', content: "Desculpe, ocorreu um erro ao processar sua solicitação. Tente novamente." };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full shadow-none border-none bg-transparent h-full flex flex-col">
       <p className="text-sm text-muted-foreground mb-4">Descreva o que você precisa ou faça uma pergunta sobre nossos produtos.</p>
      <CardContent className="flex-grow flex flex-col gap-4 overflow-hidden p-0">
        <ScrollArea className="flex-grow pr-4 -mr-4" ref={scrollAreaRef}>
          <div className="space-y-4">
            {messages.map((message, index) => (
              <div key={index} className={`flex items-start gap-3 ${message.role === 'user' ? 'justify-end' : ''}`}>
                {message.role === 'assistant' && (
                  <Avatar className="border bg-primary text-primary-foreground">
                    <AvatarFallback><Sparkles size={20} /></AvatarFallback>
                  </Avatar>
                )}
                <div className={`rounded-lg p-3 max-w-sm lg:max-w-md shadow-sm ${message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-card'}`}>
                  <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                </div>
                {message.role === 'user' && (
                  <Avatar className="border">
                    <AvatarFallback><User size={20} /></AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))}
            {isLoading && (
              <div className="flex items-start gap-3">
                 <Avatar className="border bg-primary text-primary-foreground">
                    <AvatarFallback><Sparkles size={20} /></AvatarFallback>
                  </Avatar>
                  <div className="rounded-lg p-3 bg-card flex items-center shadow-sm">
                    <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                  </div>
              </div>
            )}
          </div>
        </ScrollArea>
        <form onSubmit={handleSendMessage} className="flex items-center gap-2 pt-4">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ex: 'Janela de correr com 2 folhas'"
            disabled={isLoading}
            autoComplete="off"
          />
          <Button type="submit" disabled={isLoading || !input.trim()} size="icon" aria-label="Enviar mensagem">
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
