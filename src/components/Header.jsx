import React, { useEffect, useState } from 'react';
import Icon from './Icon';
import Logo from './Logo';
import { liens } from '../data/navigation';

const BoutonIcone = ({ icone, libelle, nombre, actif, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={nombre === undefined ? libelle : `${libelle} (${nombre})`}
    aria-pressed={actif}
    className={`relative w-10 h-10 flex justify-center items-center rounded-full transition-colors hover:text-or ${actif ? 'text-or' : 'text-white'}`}
  >
    <Icon nom={icone} className="w-6 h-6" rempli={actif && icone === 'coeur'} />
    {nombre !== undefined && (
      <span className="absolute top-0 right-0 min-w-4.5 h-4.5 px-1 rounded-full bg-or text-encre text-[11px] font-bold flex justify-center items-center">
        {nombre}
      </span>
    )}
  </button>
);

const Header = ({
  surBoutique, nombrePanier, nombreFavoris, ouvrirPanier,
  recherche, setRecherche, favorisSeuls, setFavorisSeuls,
}) => {
  const [menuOuvert, setMenuOuvert] = useState(false);
  const [rechercheOuverte, setRechercheOuverte] = useState(false);
  const [section, setSection] = useState('accueil');

  useEffect(() => {
    if (surBoutique) return undefined;
    const suivre = () => {
      const enBas = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const passees = liens.filter(({ id }) => {
        const element = document.getElementById(id);
        return element && element.getBoundingClientRect().top <= 160;
      });
      setSection(enBas ? 'contact' : (passees.at(-1)?.id ?? 'accueil'));
    };
    suivre();
    window.addEventListener('scroll', suivre, { passive: true });
    return () => window.removeEventListener('scroll', suivre);
  }, [surBoutique]);

  const actif = surBoutique ? 'collections' : section;

  const basculerRecherche = () => {
    if (rechercheOuverte) setRecherche('');
    setRechercheOuverte(!rechercheOuverte);
  };

  return (
    <header className="fond-violet sticky top-0 z-40 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-5 h-20 flex justify-between items-center gap-4">
        <Logo compact={surBoutique} />

        <nav className="hidden lg:block" aria-label="Menu principal">
          <ul className="flex gap-6 xl:gap-9">
            {liens.map(({ id, nom }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={actif === id ? 'true' : undefined}
                  className={`block py-2 border-b-2 whitespace-nowrap transition-colors hover:text-or-clair ${actif === id ? 'border-or' : 'border-transparent'}`}
                >
                  {nom}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          {surBoutique ? (
            <>
              <BoutonIcone icone="recherche" libelle="Rechercher" actif={rechercheOuverte} onClick={basculerRecherche} />
              <BoutonIcone icone="coeur" libelle="Mes favoris" nombre={nombreFavoris} actif={favorisSeuls} onClick={() => setFavorisSeuls(!favorisSeuls)} />
              <BoutonIcone icone="panier" libelle="Ouvrir le panier" nombre={nombrePanier} onClick={ouvrirPanier} />
            </>
          ) : (
            <a href="#boutique" className="hidden sm:flex items-center gap-2 px-5 py-2.5 border border-or rounded-lg whitespace-nowrap transition-colors hover:bg-white/10">
              <Icon nom="sac" />
              Notre boutique
            </a>
          )}

          <button
            type="button"
            className="lg:hidden w-10 h-10 flex justify-center items-center"
            aria-label={menuOuvert ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={menuOuvert}
            onClick={() => setMenuOuvert(!menuOuvert)}
          >
            <Icon nom={menuOuvert ? 'fermer' : 'menu'} className="w-6 h-6" />
          </button>
        </div>
      </div>

      {surBoutique && rechercheOuverte && (
        <div className="max-w-7xl mx-auto px-5 pb-4">
          <input
            type="search"
            autoFocus
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
            placeholder="Rechercher un bijou"
            aria-label="Rechercher un bijou"
            className="w-full px-4 py-3 rounded-lg bg-white text-encre"
          />
        </div>
      )}

      {menuOuvert && (
        <nav className="lg:hidden border-t border-white/15 px-5 py-3" aria-label="Menu mobile">
          {[...liens, { id: 'boutique', nom: 'Notre boutique' }].map(({ id, nom }) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOuvert(false)} className="block py-3 hover:text-or-clair">
              {nom}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Header;
