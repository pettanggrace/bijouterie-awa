import React, { useState } from 'react';
import Icon from './Icon';
import Filtres from './Filtres';
import CarteProduit from './CarteProduit';
import banniere from '../assets/images/banniere-boutique.jpg';
import { categories, produits, PRIX_MIN, PRIX_MAX } from '../data/produits';

const PRODUITS_PAR_PAGE = 12;

const avantages = [
  { icone: 'diamant', texte: 'Bijoux authentiques' },
  { icone: 'bouclier', texte: 'Qualité garantie' },
  { icone: 'camion', texte: 'Livraison rapide' },
];

const garanties = [
  { icone: 'camion', titre: 'Livraison rapide', texte: 'Partout dans le pays' },
  { icone: 'bouclier', titre: 'Paiement sécurisé', texte: 'Transactions 100% sûres' },
  { icone: 'diamant', titre: 'Qualité garantie', texte: 'Bijoux authentiques' },
  { icone: 'casque', titre: 'Assistance client', texte: 'À votre écoute' },
];

const tris = {
  recents: { nom: 'Les plus récents', comparer: () => 0 },
  croissant: { nom: 'Prix croissant', comparer: (a, b) => a.prix - b.prix },
  decroissant: { nom: 'Prix décroissant', comparer: (a, b) => b.prix - a.prix },
  nom: { nom: 'Nom (A à Z)', comparer: (a, b) => a.nom.localeCompare(b.nom, 'fr') },
};

const filtresVides = { categorie: [], matiere: [], style: [], prix: [PRIX_MIN, PRIX_MAX] };

const simplifier = (texte) =>
  texte.toLowerCase().replaceAll('œ', 'oe').normalize('NFD').replace(/[\u0300-\u036f]/g, '');

const Boutique = ({
  categorieInitiale, recherche, setRecherche, favoris, favorisSeuls, setFavorisSeuls,
  basculerFavori, ajouterAuPanier,
}) => {
  const [filtres, setFiltres] = useState(() => ({
    ...filtresVides,
    categorie: categories.some((c) => c.id === categorieInitiale) ? [categorieInitiale] : [],
  }));
  const [tri, setTri] = useState('recents');
  const [enListe, setEnListe] = useState(false);
  const [pageDemandee, setPageDemandee] = useState(1);
  const [filtresOuverts, setFiltresOuverts] = useState(false);

  const modifierFiltres = (changement) => {
    setFiltres((anciens) => ({ ...anciens, ...changement }));
    setPageDemandee(1);
  };

  const basculer = (champ, id) => {
    const choix = filtres[champ];
    modifierFiltres({ [champ]: choix.includes(id) ? choix.filter((c) => c !== id) : [...choix, id] });
  };

  const reinitialiser = () => {
    modifierFiltres(filtresVides);
    setRecherche('');
    setFavorisSeuls(false);
  };

  const accepte = (champ, produit) => filtres[champ].length === 0 || filtres[champ].includes(produit[champ]);

  const resultats = produits
    .filter((p) =>
      accepte('categorie', p) && accepte('matiere', p) && accepte('style', p) &&
      p.prix >= filtres.prix[0] && p.prix <= filtres.prix[1] &&
      (!favorisSeuls || favoris.includes(p.id)) &&
      simplifier(p.nom).includes(simplifier(recherche.trim())))
    .sort(tris[tri].comparer);

  const nombrePages = Math.max(1, Math.ceil(resultats.length / PRODUITS_PAR_PAGE));
  const page = Math.min(pageDemandee, nombrePages);
  const visibles = resultats.slice((page - 1) * PRODUITS_PAR_PAGE, page * PRODUITS_PAR_PAGE);

  const allerPage = (numero) => {
    setPageDemandee(numero);
    document.getElementById('liste-bijoux')?.scrollIntoView();
  };

  const onglets = [{ id: null, nom: 'Tous les bijoux', icone: 'grille' }, ...categories];
  const ongletActif = (id) => (id ? filtres.categorie.length === 1 && filtres.categorie[0] === id : filtres.categorie.length === 0);
  const classePage = 'w-10 h-10 rounded-lg border border-violet/15 flex justify-center items-center disabled:opacity-40';

  return (
    <>
      <section className="relative bg-nuit text-white overflow-hidden">
        <img src={banniere} alt="" className="absolute inset-0 w-full h-full object-cover object-[right_28%]" />
        <div className="absolute inset-0 bg-linear-to-r from-nuit/85 via-nuit/50 to-transparent to-75%" />
        <div className="relative max-w-7xl mx-auto px-5 py-12 lg:py-16">
          <span className="trait-dore block w-24" />
          <h1 className="mt-3 font-serif font-semibold text-5xl lg:text-6xl tracking-tight">
            Notre <span className="bg-linear-to-r from-or to-or-clair bg-clip-text text-transparent">Boutique</span>
          </h1>
          <p className="mt-3 text-lg lg:text-xl max-w-md">
            Découvrez notre collection exclusive de bijoux et trouvez la pièce qui vous sublime.
          </p>
          <ul className="flex flex-wrap gap-x-7 gap-y-3 mt-6">
            {avantages.map(({ icone, texte }) => (
              <li key={icone} className="flex items-center gap-2.5 text-sm">
                <Icon nom={icone} className="w-7 h-7 text-or" />
                {texte}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="max-w-[84rem] mx-auto px-5 py-7">

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 lg:gap-5">
          {onglets.map(({ id, nom, icone }) => (
            <button
              key={nom}
              type="button"
              aria-pressed={ongletActif(id)}
              onClick={() => modifierFiltres({ categorie: id ? [id] : [] })}
              className={`flex flex-col items-center gap-2 py-4 rounded-xl font-semibold text-sm ${ongletActif(id) ? 'bouton-violet' : 'bg-white border border-violet/15 transition-colors hover:bg-lilas'}`}
            >
              <Icon nom={icone} className={`w-8 h-8 ${ongletActif(id) ? '' : 'text-violet'}`} />
              {nom}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-[16.5rem_minmax(0,1fr)] gap-6 mt-8 items-start">
          <aside>
            <button
              type="button"
              aria-expanded={filtresOuverts}
              onClick={() => setFiltresOuverts(!filtresOuverts)}
              className="lg:hidden w-full flex justify-between items-center px-5 py-3 bg-white border border-violet/15 rounded-lg font-semibold"
            >
              {filtresOuverts ? 'Masquer les filtres' : 'Afficher les filtres'}
              <Icon nom="bas" className={`w-4 h-4 ${filtresOuverts ? 'rotate-180' : ''}`} />
            </button>
            <div className={`${filtresOuverts ? 'mt-3' : 'hidden'} lg:block lg:mt-0`}>
              <Filtres filtres={filtres} basculer={basculer} changerPrix={(prix) => modifierFiltres({ prix })} reinitialiser={reinitialiser} />
            </div>
          </aside>

          <section id="liste-bijoux" aria-label="Liste des bijoux">

            <div className="flex flex-wrap items-center gap-3 mb-5">
              <p className="mr-auto text-lg" aria-live="polite">
                <strong>{resultats.length} {resultats.length > 1 ? 'bijoux' : 'bijou'}</strong> {resultats.length > 1 ? 'trouvés' : 'trouvé'}
                {favorisSeuls && ' dans vos favoris'}
              </p>
              <label className="flex items-center gap-2 text-sm">
                Trier par :
                <select value={tri} onChange={(e) => { setTri(e.target.value); setPageDemandee(1); }} className="appearance-none pl-3 pr-10 py-2.5 rounded-lg bg-white border border-violet/15">
                  {Object.entries(tris).map(([id, { nom }]) => <option key={id} value={id}>{nom}</option>)}
                </select>
                <Icon nom="bas" className="w-4 h-4 -ml-9 mr-3 pointer-events-none" />
              </label>
              {[['grille', false, 'Afficher en grille'], ['liste', true, 'Afficher en liste']].map(([icone, valeur, libelle]) => (
                <button
                  key={icone}
                  type="button"
                  aria-label={libelle}
                  aria-pressed={enListe === valeur}
                  onClick={() => setEnListe(valeur)}
                  className={`w-10 h-10 rounded-lg flex justify-center items-center ${enListe === valeur ? 'bouton-violet' : 'bg-white border border-violet/15'}`}
                >
                  <Icon nom={icone} />
                </button>
              ))}
            </div>

            {visibles.length === 0 ? (
              <div className="py-20 text-center">
                <p className="text-lg">
                  {favorisSeuls && favoris.length === 0
                    ? "Vous n'avez pas encore de favoris. Touchez le cœur d'un bijou pour l'ajouter."
                    : 'Aucun bijou ne correspond à ces critères.'}
                </p>
                <button type="button" onClick={reinitialiser} className="bouton-violet mt-5 px-6 py-3 rounded-lg font-semibold">
                  Voir tous les bijoux
                </button>
              </div>
            ) : (
              <div className={`grid gap-4 ${enListe ? '' : 'grid-cols-1 min-[420px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-4'}`}>
                {visibles.map((produit) => (
                  <CarteProduit
                    key={produit.id}
                    produit={produit}
                    enListe={enListe}
                    favori={favoris.includes(produit.id)}
                    basculerFavori={basculerFavori}
                    ajouterAuPanier={ajouterAuPanier}
                  />
                ))}
              </div>
            )}

            {visibles.length > 0 && (
              <nav className="flex justify-center flex-wrap gap-2.5 mt-8" aria-label="Pages">
                <button type="button" aria-label="Page précédente" disabled={page === 1} onClick={() => allerPage(page - 1)} className={classePage}>
                  <Icon nom="gauche" className="w-4 h-4" />
                </button>
                {Array.from({ length: nombrePages }, (_, i) => i + 1).map((numero) => (
                  <button
                    key={numero}
                    type="button"
                    aria-label={`Page ${numero}`}
                    aria-current={numero === page ? 'page' : undefined}
                    onClick={() => allerPage(numero)}
                    className={`${classePage} font-semibold ${numero === page ? 'bouton-violet' : ''}`}
                  >
                    {numero}
                  </button>
                ))}
                <button type="button" aria-label="Page suivante" disabled={page === nombrePages} onClick={() => allerPage(page + 1)} className={classePage}>
                  <Icon nom="droite" className="w-4 h-4" />
                </button>
              </nav>
            )}
          </section>
        </div>

        <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x divide-violet/20 mt-10 py-6 px-6 lg:px-2 rounded-xl bg-lilas">
          {garanties.map(({ icone, titre, texte }) => (
            <li key={titre} className="flex lg:justify-center items-center gap-4">
              <Icon nom={icone} className="w-10 h-10 text-violet" />
              <div>
                <p className="font-semibold">{titre}</p>
                <p className="text-sm">{texte}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default Boutique;
