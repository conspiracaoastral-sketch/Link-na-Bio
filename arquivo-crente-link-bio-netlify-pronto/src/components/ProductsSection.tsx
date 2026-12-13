import React from 'react';
import { BookOpen } from 'lucide-react';
import { APP_CONFIG } from '../data/config';

const coverTransforms = [
  '-rotate-[8deg] translate-y-2',
  '-rotate-[4deg] translate-y-1',
  'rotate-0 -translate-y-1',
  'rotate-[4deg] translate-y-1',
  'rotate-[8deg] translate-y-2',
];

export const ProductsSection: React.FC = () => {
  return (
    <section className="px-4 my-8">
      <div className="p-6 sm:p-8 rounded-2xl bg-[#101114] border border-[#C89B2C]/40 hover:border-[#C89B2C]/60 shadow-xl transition-all duration-300 text-center overflow-hidden">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0A101A] border border-[#C89B2C]/30 text-[#C89B2C] text-[11px] font-semibold tracking-widest uppercase mb-5">
          <BookOpen className="w-3.5 h-3.5" />
          <span>BIBLIOTECA DIGITAL</span>
        </div>
        <div
          className="flex items-end justify-center mb-6 pt-1"
          role="group"
          aria-label="Capas dos cinco ebooks da Biblioteca Digital Arquivo Crente"
        >
          {APP_CONFIG.products.map((product, index) => (
            <img
              key={product.id}
              src={product.coverImage}
              alt={`Capa do ebook ${product.title}`}
              loading="lazy"
              referrerPolicy="no-referrer"
              className={`relative w-14 sm:w-20 aspect-[3/4] object-cover rounded-md border border-[#C89B2C]/40 bg-[#0A101A] shadow-[0_12px_28px_rgba(0,0,0,0.55)] transition-transform duration-300 hover:-translate-y-2 hover:rotate-0 hover:z-20 ${index > 0 ? '-ml-3 sm:-ml-4' : ''} ${coverTransforms[index] ?? ''}`}
              style={{ zIndex: index === 2 ? 10 : 5 - Math.abs(2 - index) }}
            />
          ))}
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-[#F5F2E8] font-serif-title uppercase tracking-tight mb-3">
          Biblioteca Digital Arquivo Crente
        </h2>
        <p className="text-xs sm:text-sm text-[#A7A7A7] max-w-md mx-auto leading-relaxed mb-4">
          5 ebooks para fortalecer sua fé, sua família e seu ensino da Palavra — Salmos em mapas visuais, devocional em família, preparação espiritual, EBD e jogo bíblico em um só acesso.
        </p>
        <p className="text-sm sm:text-base text-[#F5F2E8] mb-6">
          Coleção completa por <span className="font-bold text-[#C89B2C]">R$ 47</span> (de R$ 89,50 separados)
        </p>
        <a
          href="/biblioteca"
          className="inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-[#C89B2C] hover:bg-[#DFB53E] text-[#0A101A] font-bold text-sm tracking-wide shadow-lg shadow-[#C89B2C]/10 active:scale-[0.99] transition-all duration-200"
        >
          Conhecer a Biblioteca Digital →
        </a>
      </div>
    </section>
  );
};
