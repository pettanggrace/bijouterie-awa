import bagueSolitaire from '../assets/images/bague-solitaire.jpg';
import collierGoutte from '../assets/images/collier-goutte.jpg';
import creoles from '../assets/images/creoles.jpg';
import braceletRiviere from '../assets/images/bracelet-riviere.jpg';
import bagueFleur from '../assets/images/bague-fleur.jpg';
import collierCoeur from '../assets/images/collier-coeur.jpg';
import bouclesPrestige from '../assets/images/boucles-prestige.jpg';
import parureRoyale from '../assets/images/parure-royale.jpg';
import braceletPrestige from '../assets/images/bracelet-prestige.jpg';
import bagueAlliance from '../assets/images/bague-alliance.jpg';
import collierLune from '../assets/images/collier-lune.jpg';
import bouclesFeuille from '../assets/images/boucles-feuille.jpg';

export const categories = [
  { id: 'bagues', nom: 'Bagues', singulier: 'Bague', icone: 'bague' },
  { id: 'colliers', nom: 'Colliers', singulier: 'Collier', icone: 'collier' },
  { id: 'boucles', nom: "Boucles d'oreilles", singulier: "Boucles d'oreilles", icone: 'boucles' },
  { id: 'bracelets', nom: 'Bracelets', singulier: 'Bracelet', icone: 'bracelet' },
  { id: 'parures', nom: 'Parures', singulier: 'Parure', icone: 'collier' },
];

export const matieres = ['Or', 'Argent', 'Plaqué or', 'Acier inoxydable', 'Autre'];
export const styles = ['Classique', 'Moderne', 'Élégant', 'Tendance'];

export const PRIX_MIN = 10000;
export const PRIX_MAX = 500000;

export const produits = [
  { id: 1, nom: 'Bague Solitaire Éclat', categorie: 'bagues', prix: 120000, matiere: 'Or', style: 'Classique', image: bagueSolitaire },
  { id: 2, nom: 'Collier Goutte de Lumière', categorie: 'colliers', prix: 95000, matiere: 'Plaqué or', style: 'Élégant', image: collierGoutte },
  { id: 3, nom: 'Créoles Élégance', categorie: 'boucles', prix: 75000, matiere: 'Plaqué or', style: 'Moderne', image: creoles },
  { id: 4, nom: 'Bracelet Rivière', categorie: 'bracelets', prix: 150000, matiere: 'Or', style: 'Élégant', image: braceletRiviere },
  { id: 5, nom: 'Bague Fleur Précieuse', categorie: 'bagues', prix: 110000, matiere: 'Or', style: 'Élégant', image: bagueFleur },
  { id: 6, nom: 'Collier Cœur Étincelant', categorie: 'colliers', prix: 85000, matiere: 'Plaqué or', style: 'Tendance', image: collierCoeur },
  { id: 7, nom: "Boucles d'oreilles Prestige", categorie: 'boucles', prix: 130000, matiere: 'Or', style: 'Classique', image: bouclesPrestige },
  { id: 8, nom: 'Parure Royale', categorie: 'parures', prix: 450000, matiere: 'Or', style: 'Classique', image: parureRoyale },
  { id: 9, nom: 'Bracelet Prestige', categorie: 'bracelets', prix: 160000, matiere: 'Or', style: 'Moderne', image: braceletPrestige },
  { id: 10, nom: 'Bague Alliance Moderne', categorie: 'bagues', prix: 140000, matiere: 'Or', style: 'Moderne', image: bagueAlliance },
  { id: 11, nom: 'Collier Lune Étoilée', categorie: 'colliers', prix: 100000, matiere: 'Plaqué or', style: 'Tendance', image: collierLune },
  { id: 12, nom: "Boucles d'oreilles Feuille", categorie: 'boucles', prix: 90000, matiere: 'Plaqué or', style: 'Tendance', image: bouclesFeuille },
];

export const formaterPrix = (prix) => `${prix.toLocaleString('fr-FR')} FCFA`;

export const nomCategorie = (id) => categories.find((c) => c.id === id)?.singulier ?? '';
