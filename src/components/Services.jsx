import React from 'react';
import Icon from './Icon';

const services = [
  { titre: 'Création sur mesure', description: 'Des pièces uniques à votre image', icone: 'outils' },
  { titre: 'Entretien & réparation', description: "Redonnez tout l'éclat à vos bijoux", icone: 'bague' },
  { titre: 'Emballage cadeau', description: 'Un écrin soigné pour vos occasions spéciales', icone: 'cadeau' },
];

const Services = () => {
  return (
    <section id="services" className="px-5">
      <div className="fond-violet max-w-[84rem] mx-auto rounded-2xl text-white px-6 lg:px-12 py-10 grid lg:grid-cols-[1.25fr_2fr] gap-8 items-center">
        <div className="text-center lg:text-left">
          <p className="uppercase tracking-[0.3em] text-sm">Nos services</p>
          <h2 className="mt-2 font-serif font-semibold text-3xl xl:text-4xl tracking-tight">Bien plus que des bijoux</h2>
          <span className="trait-dore block w-28 mt-3 mx-auto lg:mx-0" />
        </div>

        <ul className="grid sm:grid-cols-3 gap-8 sm:gap-0 sm:divide-x divide-white/25 lg:border-l border-white/25">
          {services.map(({ titre, description, icone }) => (
            <li key={titre} className="px-4 flex flex-col items-center text-center">
              <Icon nom={icone} className="w-10 h-10 text-or" />
              <h3 className="mt-3 font-semibold">{titre}</h3>
              <p className="mt-1 text-sm text-white/85 max-w-44">{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Services;
