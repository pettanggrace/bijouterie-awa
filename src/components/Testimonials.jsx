import React, { useState } from 'react';
import Icon from './Icon';
import TitreSection from './TitreSection';
import ines from '../assets/images/avis-ines.jpg';
import paul from '../assets/images/avis-paul.jpg';
import awa from '../assets/images/avis-awa.jpg';

const avis = [
  { nom: 'Inès M.', note: 5, photo: ines, texte: 'Des bijoux magnifiques et un service client irréprochable. Je recommande vivement !' },
  { nom: 'Paul K.', note: 5, photo: paul, texte: 'Ma bague est encore plus belle en vrai. Qualité et finitions au top !' },
  { nom: 'Awa D.', note: 5, photo: awa, texte: "Une expérience d'achat agréable, avec des conseils professionnels. Merci !" },
];

const classeFleche =
  'w-10 h-10 shrink-0 rounded-full bg-white border border-violet/15 shadow flex justify-center items-center transition-colors hover:bg-lilas';

const Testimonials = () => {
  const [debut, setDebut] = useState(0);

  const avancer = (pas) => setDebut((ancien) => (ancien + pas + avis.length) % avis.length);

  const ordre = avis.map((_, i) => avis[(debut + i) % avis.length]);

  return (
    <section id="avis" className="pb-14 px-5">
      <div className="max-w-7xl mx-auto">
        <TitreSection surtitre="Avis clients" titre="Ils nous font confiance" />

        <div className="flex items-center gap-3 lg:gap-6">
          <button type="button" onClick={() => avancer(-1)} aria-label="Avis précédent" className={classeFleche}>
            <Icon nom="gauche" className="w-4 h-4" />
          </button>

          <div className="flex-1 grid lg:grid-cols-3 gap-6" aria-live="polite">
            {ordre.map(({ nom, note, photo, texte }, i) => (
              <figure key={nom} className={`${i > 0 ? 'hidden lg:block' : ''} bg-white border border-violet/15 rounded-xl p-6`}>
                <figcaption className="flex items-center gap-4">
                  <img src={photo} alt="" className="w-14 h-14 rounded-full object-cover" />
                  <div>
                    <p className="font-semibold">{nom}</p>
                    <div className="flex gap-0.5 mt-1 text-[#f0a020]" role="img" aria-label={`Note : ${note} sur 5`}>
                      {Array.from({ length: note }, (_, e) => <Icon key={e} nom="etoile" className="w-4 h-4" />)}
                    </div>
                  </div>
                </figcaption>
                <blockquote className="flex gap-3 mt-4 leading-relaxed text-encre/85">
                  <Icon nom="guillemets" className="w-6 h-6 text-violet" />
                  {texte}
                </blockquote>
              </figure>
            ))}
          </div>

          <button type="button" onClick={() => avancer(1)} aria-label="Avis suivant" className={classeFleche}>
            <Icon nom="droite" className="w-4 h-4" />
          </button>
        </div>

        <div className="flex justify-center mt-5">
          {avis.map(({ nom }, i) => (
            <button key={nom} type="button" onClick={() => setDebut(i)} aria-label={`Voir l'avis de ${nom}`} aria-current={i === debut} className="p-2">
              <span className={`block w-2.5 h-2.5 rounded-full ${i === debut ? 'bg-violet' : 'bg-violet/25'}`} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
