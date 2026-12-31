import React, { useEffect, useState } from 'react';
import Icon from './Icon';
import { formaterPrix, nomCategorie } from '../data/produits';

const CarteProduit = ({ produit, enListe, favori, basculerFavori, ajouterAuPanier }) => {
  const [ajoute, setAjoute] = useState(false);

  useEffect(() => {
    if (!ajoute) return undefined;
    const minuteur = setTimeout(() => setAjoute(false), 1500);
    return () => clearTimeout(minuteur);
  }, [ajoute]);

  const ajouter = () => {
    ajouterAuPanier(produit.id);
    setAjoute(true);
  };

  return (
    <article className={`relative bg-white border border-violet/15 rounded-xl overflow-hidden shadow-sm transition-shadow hover:shadow-lg flex ${enListe ? 'flex-row' : 'flex-col'}`}>
      <img
        src={produit.image}
        alt={produit.nom}
        loading="lazy"
        className={`object-cover ${enListe ? 'w-32 sm:w-56' : 'w-full aspect-[4/3]'}`}
      />

      <button
        type="button"
        onClick={() => basculerFavori(produit.id)}
        aria-label={`${favori ? 'Retirer des' : 'Ajouter aux'} favoris : ${produit.nom}`}
        aria-pressed={favori}
        className={`absolute top-2.5 right-2.5 w-9 h-9 rounded-full bg-white shadow flex justify-center items-center transition-colors hover:text-violet ${favori ? 'text-violet' : ''}`}
      >
        <Icon nom="coeur" className="w-5 h-5" rempli={favori} />
      </button>

      <div className={`flex-1 flex flex-col items-start p-4 ${enListe ? 'pr-14' : ''}`}>
        <span className="px-2 py-0.5 rounded bg-lilas text-xs">{nomCategorie(produit.categorie)}</span>
        <h3 className="mt-2 font-semibold leading-snug">{produit.nom}</h3>
        <p className="mt-1 mb-3 text-lg font-bold text-violet">{formaterPrix(produit.prix)}</p>
        <button
          type="button"
          onClick={ajouter}
          className={`bouton-violet mt-auto flex justify-center items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold ${enListe ? '' : 'w-full'}`}
        >
          <Icon nom="panier" className="w-4.5 h-4.5" />
          <span aria-live="polite">{ajoute ? 'Ajouté' : 'Ajouter au panier'}</span>
        </button>
      </div>
    </article>
  );
};

export default CarteProduit;
