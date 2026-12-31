import React, { useEffect, useState } from 'react';

import Header from './components/Header';
import Hero from './components/Hero';
import Collections from './components/Collections';
import Services from './components/Services';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import Boutique from './components/Boutique';
import Panier from './components/Panier';
import { produits } from './data/produits';

const lireStockage = (cle, defaut) => {
  try {
    return JSON.parse(localStorage.getItem(cle)) ?? defaut;
  } catch {
    return defaut;
  }
};

const useStockage = (cle, defaut) => {
  const [valeur, setValeur] = useState(() => lireStockage(cle, defaut));
  useEffect(() => {
    try {
      localStorage.setItem(cle, JSON.stringify(valeur));
    } catch {}
  }, [cle, valeur]);
  return [valeur, setValeur];
};

function App() {
  const [hash, setHash] = useState(window.location.hash);
  const [panier, setPanier] = useStockage('awa-panier', {});
  const [favoris, setFavoris] = useStockage('awa-favoris', []);
  const [panierOuvert, setPanierOuvert] = useState(false);
  const [recherche, setRecherche] = useState('');
  const [favorisSeuls, setFavorisSeuls] = useState(false);

  const [page, categorie] = hash.replace('#', '').split('/');
  const surBoutique = page === 'boutique';

  useEffect(() => {
    const suivre = () => setHash(window.location.hash);
    window.addEventListener('hashchange', suivre);
    return () => window.removeEventListener('hashchange', suivre);
  }, []);

  useEffect(() => {
    if (surBoutique) window.scrollTo({ top: 0, behavior: 'instant' });
    else if (page) document.getElementById(page)?.scrollIntoView();
  }, [surBoutique, page, categorie]);

  const changerQuantite = (id, quantite) =>
    setPanier((ancien) => {
      const nouveau = { ...ancien, [id]: quantite };
      if (quantite <= 0) delete nouveau[id];
      return nouveau;
    });

  const ajouterAuPanier = (id) => setPanier((ancien) => ({ ...ancien, [id]: (ancien[id] ?? 0) + 1 }));

  const basculerFavori = (id) =>
    setFavoris((anciens) => (anciens.includes(id) ? anciens.filter((f) => f !== id) : [...anciens, id]));

  const lignes = produits.filter((p) => panier[p.id]).map((p) => ({ ...p, quantite: panier[p.id] }));

  return (
    <>
      <Header
        surBoutique={surBoutique}
        nombrePanier={lignes.reduce((total, l) => total + l.quantite, 0)}
        nombreFavoris={favoris.length}
        ouvrirPanier={() => setPanierOuvert(true)}
        recherche={recherche}
        setRecherche={setRecherche}
        favorisSeuls={favorisSeuls}
        setFavorisSeuls={setFavorisSeuls}
      />

      <main>
        {surBoutique ? (
          <Boutique
            key={categorie ?? 'tous'}
            categorieInitiale={categorie}
            recherche={recherche}
            setRecherche={setRecherche}
            favoris={favoris}
            favorisSeuls={favorisSeuls}
            setFavorisSeuls={setFavorisSeuls}
            basculerFavori={basculerFavori}
            ajouterAuPanier={ajouterAuPanier}
          />
        ) : (
          <>
            <Hero />
            <Collections />
            <Services />
            <About />
            <Testimonials />
          </>
        )}
      </main>

      <Footer surBoutique={surBoutique} />

      {panierOuvert && (
        <Panier lignes={lignes} changerQuantite={changerQuantite} fermer={() => setPanierOuvert(false)} />
      )}
    </>
  );
}

export default App;
