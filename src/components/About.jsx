import React from 'react';
import Icon from './Icon';
import ecrin from '../assets/images/ecrin.jpg';

const valeurs = [
  { titre: 'Qualité garantie', icone: 'medaille' },
  { titre: 'Service attentionné', icone: 'coeur' },
  { titre: 'Élégance intemporelle', icone: 'diamant' },
];

 const About = () => {
  return (
    <section id="apropos" className="py-14 px-5">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
        <img src={ecrin} alt="Bague en or dans un écrin violet au logo de la bijouterie" loading="lazy" className="w-full aspect-[2/1] object-cover rounded-2xl" />

        <div>
          <p className="uppercase tracking-[0.3em] text-sm font-semibold text-violet">À propos</p>
          <h2 className="mt-2 font-serif font-semibold text-3xl xl:text-4xl tracking-tight">L'histoire de la Bijouterie d'Awa</h2>
          <p className="mt-4 text-lg leading-relaxed text-encre/85">
            Passionnée par l'art de la joaillerie, Awa met son expertise et son sens du détail au
            service de votre élégance. Notre mission : vous proposer des bijoux de qualité, alliant
            authenticité, modernité et intemporalité.
          </p>
          <ul className="flex flex-wrap gap-x-7 gap-y-3 mt-6">
            {valeurs.map(({ titre, icone }) => (
              <li key={titre} className="flex items-center gap-2 text-sm font-semibold">
                <Icon nom={icone} className="w-7 h-7 text-[#c58a1f]" />
                {titre}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;
