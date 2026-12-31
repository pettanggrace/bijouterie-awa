import Icon from './Icon';
import { categories, matieres, styles, produits, formaterPrix, PRIX_MIN, PRIX_MAX } from '../data/produits';

const PAS_PRIX = 10000;

const GroupeCases = ({ titre, champ, options, selection, basculer }) => (
  <fieldset className="py-5 border-b border-violet/15">
    <legend className="float-left mb-3 font-semibold text-lg">{titre}</legend>
    <div className="clear-both flex flex-col gap-2.5">
      {options.map(({ id, nom }) => (
        <label key={id} className="flex items-center gap-3 text-sm cursor-pointer">
          <input type="checkbox" checked={selection.includes(id)} onChange={() => basculer(champ, id)} className="w-4.5 h-4.5 accent-violet" />
          {nom}
          <span className="ml-auto">({produits.filter((p) => p[champ] === id).length})</span>
        </label>
      ))}
    </div>
  </fieldset>
);

const enOptions = (noms) => noms.map((nom) => ({ id: nom, nom }));

const Filtres = ({ filtres, basculer, changerPrix, reinitialiser }) => {
  const [min, max] = filtres.prix;
  const position = (prix) => ((prix - PRIX_MIN) / (PRIX_MAX - PRIX_MIN)) * 100;

  return (
    <div className="bg-white border border-violet/15 rounded-xl overflow-hidden">
      <h2 className="px-5 py-4 bg-lilas font-semibold text-xl">Filtres</h2>
      <div className="px-5 pb-5">
        <GroupeCases titre="Catégories" champ="categorie" options={categories} selection={filtres.categorie} basculer={basculer} />

        <div className="py-5 border-b border-violet/15">
          <h3 className="font-semibold text-lg">Prix</h3>
          <div className="relative h-5 mt-3">
            <div className="absolute top-2 inset-x-0 h-1 rounded bg-violet/20" />
            <div className="absolute top-2 h-1 rounded bg-violet" style={{ left: `${position(min)}%`, right: `${100 - position(max)}%` }} />
            <input
              type="range" min={PRIX_MIN} max={PRIX_MAX} step={PAS_PRIX} value={min}
              onChange={(e) => changerPrix([Math.min(Number(e.target.value), max - PAS_PRIX), max])}
              aria-label="Prix minimum" aria-valuetext={formaterPrix(min)}

              className={`curseur-prix h-5 ${min > PRIX_MAX / 2 ? 'z-10' : ''}`}
            />
            <input
              type="range" min={PRIX_MIN} max={PRIX_MAX} step={PAS_PRIX} value={max}
              onChange={(e) => changerPrix([min, Math.max(Number(e.target.value), min + PAS_PRIX)])}
              aria-label="Prix maximum" aria-valuetext={formaterPrix(max)}
              className="curseur-prix h-5"
            />
          </div>
          <p className="mt-2 text-sm">{formaterPrix(min)} – {formaterPrix(max)}</p>
        </div>

        <GroupeCases titre="Matière" champ="matiere" options={enOptions(matieres)} selection={filtres.matiere} basculer={basculer} />
        <GroupeCases titre="Style" champ="style" options={enOptions(styles)} selection={filtres.style} basculer={basculer} />

        <button type="button" onClick={reinitialiser} className="bouton-violet mt-5 w-full flex justify-center items-center gap-2 py-3 rounded-lg text-sm font-semibold">
          <Icon nom="actualiser" className="w-4.5 h-4.5" />
          Réinitialiser les filtres
        </button>
      </div>
    </div>
  );
};

export default Filtres;
