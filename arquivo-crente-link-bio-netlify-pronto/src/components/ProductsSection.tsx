import React from 'react';
import { BookOpen } from 'lucide-react';
import { APP_CONFIG } from '../data/config';

const coverTransforms = [
  '-rotate-[7deg] translate-y-2',
  '-rotate-[3.5deg] translate-y-1',
  'rotate-0 -translate-y-1',
  'rotate-[3.5deg] translate-y-1',
  'rotate-[7deg] translate-y-2',
];

export const ProductsSection: React.FC = () => {
  return (
    <section className="px-4 my-5 sm:my-8">
      <div className="p-5 sm:p-8 rounded-2xl bg-[#101114] border border-[#C89B2C]/50 hover:border-[#C89B2C]/70 shadow-[0_18px_45px_rgba(0,0,0,0.45)] transition-all duration-300 text-center overflow-hidden">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0A101A] border border-[#C89B2C]/30 text-[#E3C36A] text-[11px] font-semibold tracking-widest uppercase mb-5">
          <BookOpen className="w-3.5 h-3.5" />
          <span>BIBLIOTECA DIGITAL</span>
        </div>
        <div
          className="flex items-end justify-center mb-6 pt-1"
          role="group"
          aria-label="Capas dos cinco materiais da Biblioteca Digital Arquivo Crente"
        >
          {APP_CONFIG.products.map((product, index) => (
            <img
              key={product.id}
              src={product.coverImage}
              alt={`Capa do ebook ${product.title}`}
              loading="lazy"
              referrerPolicy="no-referrer"
              className={`relative w-[62px] sm:w-24 aspect-[3/4] object-cover rounded-md border border-[#C89B2C]/40 bg-[#0A101A] shadow-[0_14px_30px_rgba(0,0,0,0.55)] transition-transform duration-300 hover:-translate-y-2 hover:rotate-0 hover:z-20 ${index > 0 ? '-ml-2.5 sm:-ml-5' : ''} ${coverTransforms[index] ?? ''}`}
              style={{ zIndex: index === 2 ? 10 : 5 - Math.abs(2 - index) }}
            />
          ))}
        </div>
        <h2 className="text-[22px] leading-tight sm:text-2xl font-bold text-[#F5F2E8] font-serif-title uppercase tracking-tight mb-3">
          Biblioteca Digital Arquivo Crente
        </h2>
        <p className="text-[13px] sm:text-sm text-[#C9C4B8] max-w-md mx-auto leading-relaxed mb-4">
          5 materiais para fortalecer sua fé, sua família e seu ensino da Palavra — Salmos em mapas visuais, devocional em família, preparação espiritual, EBD e o jogo de cartas Trunfo Bíblico em um só acesso. De R$ 89,50 por R$ 47.
        </p>
        <p className="text-[15px] sm:text-base text-[#F5F2E8] mb-5">
          Coleção completa por <span className="font-bold text-[#E3C36A]">R$ 47</span> (de R$ 89,50 separados)
        </p>
        <a
          href="/biblioteca?utm_source=site&utm_medium=home&utm_campaign=biblioteca"
          className="inline-flex w-full sm:w-auto items-center justify-center gap-2 py-3.5 px-7 rounded-xl bg-[#C89B2C] hover:bg-[#DFB53E] text-[#0A101A] font-extrabold text-[15px] sm:text-base tracking-wide shadow-lg shadow-[#C89B2C]/15 active:scale-[0.99] transition-all duration-200"
        >
          Conhecer a Biblioteca Digital →
        </a>
        <p className="mt-3 text-[11px] sm:text-xs text-[#B8B2A4]">
          Acesso imediato • Pix, cartão ou boleto • Garantia de 7 dias
        </p>
      </div>
    </section>
  );
};
