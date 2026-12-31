import React from 'react';

const Logo = ({ slogan = false, compact = false }) => (
  <a href="#accueil" className="flex items-center gap-2 text-white" aria-label="Bijouterie d'Awa, accueil">
    <img src="/logo-awa.svg" alt="" className="w-12 h-12 shrink-0" />
    <span className={`border-l border-white/40 pl-2.5 leading-none ${compact ? 'hidden sm:block' : ''}`}>
      <span className="block text-lg xl:text-xl whitespace-nowrap">
        Bijouterie <strong>d'Awa</strong>
      </span>

      <span className="trait-dore block ml-auto mt-1 w-24" />
      {slogan && <span className="block mt-1.5 text-xs text-white/80">L'élégance qui vous ressemble</span>}
    </span>
  </a>
);

export default Logo;
