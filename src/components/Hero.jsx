import React from 'react';
import Icon from './Icon';
import femme from '../assets/images/hero-femme.jpg';

const avantages = [
  { icone: 'diamant', texte: 'Bijoux de qualité sélectionnée' },
  { icone: 'bouclier', texte: 'Achat sécurisé et fiable' },
  { icone: 'camion', texte: 'Livraison rapide et soignée' },
];

const Hero = () => {
  return (
    <section id="accueil" className="relative bg-nuit text-white overflow-hidden">

      <img
        src={femme}
        alt="Femme portant une parure de bijoux en diamants"
        className="hidden lg:block absolute inset-0 w-full h-full object-cover object-[right_20%]"
      />

      <div className="hidden lg:block absolute inset-0 bg-linear-to-r from-nuit/85 via-nuit/45 to-transparent to-60%" />

      <div className="relative max-w-7xl mx-auto px-5 pt-14 lg:pb-24 lg:min-h-[clamp(37.5rem,48vw,48rem)] flex flex-col justify-center">
        <div className="lg:max-w-[52%]">
          <h1 className="w-fit">
            <span className="block text-sm md:text-lg uppercase tracking-[0.3em]">Bienvenue à la</span>
            <span className="block mt-2 font-serif font-semibold text-5xl lg:text-6xl xl:text-7xl tracking-tight">Bijouterie d'Awa</span>
            <span className="trait-dore block w-44 mt-3 ml-auto" />
          </h1>
          <p className="mt-4 font-serif italic text-2xl lg:text-3xl">L'élégance qui vous ressemble</p>
          <p className="mt-3 text-lg lg:text-xl text-white/85 max-w-lg">
            Découvrez une sélection raffinée de bijoux pour sublimer chaque moment de votre vie.
          </p>

          <div className="flex flex-col sm:flex-row lg:items-center gap-4 mt-7">
            <a href="#boutique" className="bouton-or flex justify-center items-center gap-3 px-7 py-3.5 rounded-lg font-semibold">
              <Icon nom="sac" />
              Découvrir nos collections
            </a>
            <a href="#services" className="flex justify-center items-center gap-3 px-7 py-3.5 border border-white/80 rounded-lg font-semibold transition-colors hover:bg-white/10">
              <Icon nom="lecture" />
              Nos services
            </a>
          </div>

          <ul className="flex flex-col sm:flex-row gap-4 sm:gap-0 mt-9 sm:divide-x divide-white/30">
            {avantages.map(({ icone, texte }) => (
              <li key={icone} className="flex items-center gap-3 sm:px-5 sm:first:pl-0">
                <Icon nom={icone} className="w-8 h-8 text-or" />
                <span className="text-sm leading-snug sm:max-w-32">{texte}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <img src={femme} alt="" className="lg:hidden mt-8 w-full h-80 sm:h-110 object-cover object-[78%_10%]" />

      <svg viewBox="0 0 1440 40" preserveAspectRatio="none" className="absolute -bottom-px left-0 w-full h-6 md:h-9 text-[#fdfbff]" aria-hidden="true">
        <path d="M0 0Q720 60 1440 0V40H0Z" fill="currentColor" />
      </svg>
    </section>
  );
};

export default Hero;
