'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { useCallback } from 'react';

type Category = { id: number; name: string; slug: string; icon: string | null; color: string | null; parentId?: number | null };
type Props = { categories: Category[]; selected: string | null };

export default function CategoryFilter({ categories, selected }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const handleFilter = useCallback((slug: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (slug) params.set('categoria', slug); else params.delete('categoria');
    router.push(`${pathname}?${params.toString()}`);
  }, [router, pathname, searchParams]);

  // Pestanas principales arriba; si la elegida (o su principal) tiene
  // subcategorias, aparecen en una segunda fila.
  const mains = categories.filter((c) => !c.parentId);
  const current = categories.find((c) => c.slug === selected);
  const activeMain = current ? (current.parentId ? categories.find((c) => c.id === current.parentId) : current) : undefined;
  const subs = activeMain ? categories.filter((c) => c.parentId === activeMain.id) : [];

  const pill = (active: boolean, small = false) =>
    `flex-shrink-0 ${small ? 'px-3 py-1.5 text-[11px]' : 'px-4 py-2 text-xs'} rounded-full font-semibold font-sans tracking-wide transition-all duration-300 active:scale-95 flex items-center gap-1.5 ${
      active
        ? 'bg-primary text-white shadow-md scale-105'
        : 'liquid-glass-dark text-on-surface-variant hover:text-primary hover:-translate-y-0.5'
    }`;

  return (
    <div className="space-y-2">
      <div className="flex gap-2 overflow-x-auto scroll-hide pb-1">
        <button onClick={() => handleFilter(null)} className={pill(!selected)}>
          Todas
        </button>
        {mains.map((cat) => (
          <button key={cat.id} onClick={() => handleFilter(cat.slug)} className={pill(activeMain?.id === cat.id)}>
            {cat.icon} {cat.name}
          </button>
        ))}
      </div>
      {activeMain && subs.length > 0 && (
        <div className="flex gap-2 overflow-x-auto scroll-hide pb-1 pl-2 animate-fade-in">
          <button onClick={() => handleFilter(activeMain.slug)} className={pill(current?.id === activeMain.id, true)}>
            Todo {activeMain.icon}
          </button>
          {subs.map((cat) => (
            <button key={cat.id} onClick={() => handleFilter(cat.slug)} className={pill(current?.id === cat.id, true)}>
              {cat.icon} {cat.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
