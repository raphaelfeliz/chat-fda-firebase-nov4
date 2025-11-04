
'use client';

import { useEffect, useState } from 'react';

export function Footer() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="text-center p-4 text-muted-foreground text-xs border-t">
        <p>&copy; {year} Fábrica do Alumínio. Todos os direitos reservados.</p>
    </footer>
  );
}
