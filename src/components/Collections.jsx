import React from 'react';
import Icon from './Icon';
import TitreSection from './TitreSection';
import bagues from '../assets/images/collection-bagues.jpg';
import colliers from '../assets/images/collection-colliers.jpg';
import boucles from '../assets/images/collection-boucles.jpg';
import bracelets from '../assets/images/collection-bracelets.jpg';

const collections = [
  { id: 'bagues', titre: 'Bagues', description: 'Élégance et raffinement', image: bagues },
  { id: 'colliers', titre: 'Colliers', description: 'Sublimez votre décolleté', image: colliers },
  { id: 'boucles', titre: "Boucles d'oreilles", description: 'Charme et féminité', image: boucles },
  { id: 'bracelets', titre: 'Bracelets', description: "Une touche d'exception", image: bracelets },
];

const Collections = () => {
  return (
    <section id="collections" className="py-14 px-5">
      <div className="max-w-7xl mx-auto">
        <TitreSection surtitre="Nos collections" titre="Des bijoux pour chaque style" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {collections.map(({ id, titre, description, image }) => (
            <a
              key={id}
              href={`#boutique/${id}`}
              className="group bg-white border border-violet/15 rounded-xl overflow-hidden shadow-sm transition-shadow hover:shadow-lg"
            >
              <div className="overflow-hidden aspect-[177/116]">
                <img src={image} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="px-5 py-4 flex justify-between items-center gap-3">
                <div>
                  <h3 className="font-serif font-semibold text-xl">{titre}</h3>
                  <p className="text-sm text-encre/75">{description}</p>
                </div>
                <span className="w-9 h-9 shrink-0 rounded-full border border-or flex justify-center items-center transition-colors group-hover:bg-or">
                  <Icon nom="fleche" className="w-4 h-4" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Collections;
