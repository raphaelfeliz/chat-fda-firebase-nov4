import { MessageSquareText } from 'lucide-react';

export function AppHeader() {
  return (
    <header className="bg-primary text-primary-foreground p-4 shadow-md">
      <div className="container mx-auto flex items-center gap-4">
        <MessageSquareText className="h-8 w-8" />
        <h1 className="text-2xl font-bold font-headline">FdA Chat</h1>
      </div>
    </header>
  );
}
