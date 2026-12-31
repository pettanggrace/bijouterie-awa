import React, { useEffect, useRef } from 'react';
import Icon from './Icon';
import { formaterPrix } from '../data/produits';
import { lienWhatsApp } from '../data/contact';

const Panier = ({ lignes, changerQuantite, fermer }) => {
  const dialogue = useRef(null);

  useEffect(() => {
    const element = dialogue.current;
    element.showModal();
    return () => element.close();
  }, []);

  const total = lignes.reduce((somme, l) => somme + l.prix * l.quantite, 0);

  const message = [
    'Bonjour, je souhaite commander :',
    ...lignes.map((l) => `- ${l.quantite} x ${l.nom} (${formaterPrix(l.prix * l.quantite)})`),
    `Total : ${formaterPrix(total)}`,
  ].join('\n');

  return (
    <dialog
      ref={dialogue}
      aria-label="Mon panier"
      onCancel={(e) => { e.preventDefault(); fermer(); }}

      onClick={(e) => e.target === dialogue.current && fermer()}
      className="fixed inset-y-0 left-auto right-0 m-0 w-full max-w-md h-dvh max-h-none bg-white text-encre shadow-2xl backdrop:bg-nuit/60"
    >
      <div className="h-full flex flex-col">
        <div className="fond-violet text-white flex justify-between items-center px-5 py-4">
          <h2 className="font-serif font-semibold text-2xl">Mon panier</h2>
          <button type="button" onClick={fermer} aria-label="Fermer le panier" className="w-10 h-10 flex justify-center items-center">
            <Icon nom="fermer" />
          </button>
        </div>

        {lignes.length === 0 ? (
          <p className="flex-1 flex justify-center items-center p-8 text-center">Votre panier est vide.</p>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto px-5 divide-y divide-violet/15">
              {lignes.map((l) => (
                <li key={l.id} className="py-4 flex gap-4">
                  <img src={l.image} alt="" className="w-24 h-20 object-cover rounded-lg" />
                  <div className="flex-1">
                    <p className="font-semibold leading-snug">{l.nom}</p>
                    <p className="font-bold text-violet">{formaterPrix(l.prix)}</p>
                    <div className="flex items-center gap-1 mt-2">
                      <button type="button" aria-label={`Diminuer la quantité : ${l.nom}`} onClick={() => changerQuantite(l.id, l.quantite - 1)} className="w-8 h-8 rounded border border-violet/20">−</button>
                      <span className="w-8 text-center">{l.quantite}</span>
                      <button type="button" aria-label={`Augmenter la quantité : ${l.nom}`} onClick={() => changerQuantite(l.id, l.quantite + 1)} className="w-8 h-8 rounded border border-violet/20">+</button>
                      <button type="button" aria-label={`Retirer du panier : ${l.nom}`} onClick={() => changerQuantite(l.id, 0)} className="ml-auto w-8 h-8 flex justify-center items-center hover:text-violet">
                        <Icon nom="poubelle" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="p-5 border-t border-violet/15">
              <p className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span>{formaterPrix(total)}</span>
              </p>
              <a href={lienWhatsApp(message)} target="_blank" rel="noopener noreferrer" className="bouton-or mt-4 flex justify-center items-center gap-3 py-3.5 rounded-lg font-semibold">
                <Icon nom="whatsapp" className="w-6 h-6" />
                Commander sur WhatsApp
              </a>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
};

export default Panier;
