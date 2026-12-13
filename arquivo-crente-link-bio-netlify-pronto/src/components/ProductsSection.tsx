import React from 'react';
import { BookOpen } from 'lucide-react';

export const ProductsSection: React.FC = () => {
  return (
    <section className="px-4 my-8">
      <div className="p-6 sm:p-8 rounded-2xl bg-[#101114] border border-[#C89B2C]/40 hover:border-[#C89B2C]/60 shadow-xl transition-all duration-300 text-center">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0A101A] border border-[#C89B2C]/30 text-[#C89B2C] text-[11px] font-semibold tracking-widest uppercase mb-4">
          <BookOpen className="w-3.5 h-3.5" />
          <span>BIBLIOTECA DIGITAL</span>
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
