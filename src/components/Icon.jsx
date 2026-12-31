import React from 'react';

const traits = {
  sac: <><path d="M5 8h14l1 13H4L5 8Z" /><path d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10" /></>,
  lecture: <path d="M7 4.5v15l12-7.5-12-7.5Z" />,
  diamant: <><path d="M6 4h12l4 6-10 11L2 10l4-6Z" /><path d="M2 10h20M9 4l-2 6 5 11 5-11-2-6" /></>,
  bouclier: <><path d="M12 2.5 20 5v6.5c0 4.8-3.2 8.3-8 10-4.800-1.700-8-5.200-8-10V5l8-2.500Z" /><path d="m8.500 12 2.500 2.500 4.500-5" /></>,
  camion: <><path d="M1.500 5.500h13v12h-5M4.500 17.500h-3v-12M14.500 9.500h4l4 4v4h-2M15.500 17.500h-1" /><circle cx="7" cy="18" r="2" /><circle cx="18" cy="18" r="2" /></>,
  fleche: <path d="M5 12h14M13 6l6 6-6 6" />,
  gauche: <path d="m15 5-7 7 7 7" />,
  droite: <path d="m9 5 7 7-7 7" />,
  bas: <path d="m5 9 7 7 7-7" />,
  outils: <><path d="m3 6 3-3 15 15-3 3L3 6ZM7 10l2-2M11 14l2-2M15 18l2-2" /><path d="m14 7 4-4 3 3-4 4M10 14l-6 6-1 1 1-4 5-4" /></>,
  bague: <><circle cx="12" cy="15" r="6.500" /><path d="M9 2.500h6l2 2.500-5 4-5-4 2-2.500Z" /></>,
  collier: <><path d="M3 3c0 7 4 11 9 11s9-4 9-11" /><path d="M12 14c-1.500 2-2.300 3.200-2.300 4.500a2.300 2.300 0 0 0 4.600 0c0-1.300-.8-2.500-2.300-4.500Z" /></>,
  boucles: <><circle cx="6.500" cy="4" r="1.500" /><circle cx="17.500" cy="4" r="1.500" /><path d="M6.500 5.500c-2 4.500-4 7-4 10.500a4 4 0 0 0 8 0c0-3.500-2-6-4-10.500ZM17.500 5.500c-2 4.500-4 7-4 10.500a4 4 0 0 0 8 0c0-3.500-2-6-4-10.500Z" /></>,
  bracelet: <><ellipse cx="12" cy="12" rx="10" ry="6" strokeDasharray="2.500 1" /><circle cx="12" cy="18" r="1.800" /></>,
  cadeau: <><path d="M3 8h18v4H3zM4.500 12h15v9h-15zM12 8v13" /><path d="M12 8C9 8 6.500 7 6.500 5A2.200 2.200 0 0 1 9 2.800C11 2.800 12 5.500 12 8ZM12 8c3 0 5.500-1 5.500-3A2.200 2.200 0 0 0 15 2.800C13 2.800 12 5.500 12 8Z" /></>,
  medaille: <><circle cx="12" cy="9" r="6.500" /><circle cx="12" cy="9" r="3" /><path d="m8 14.500-2 7 6-3 6 3-2-7" /></>,
  coeur: <path d="M12 21C6 16.500 2.500 13 2.500 8.500A5 5 0 0 1 12 6a5 5 0 0 1 9.500 2.500C21.500 13 18 16.500 12 21Z" />,
  recherche: <><circle cx="10.500" cy="10.500" r="7" /><path d="m16 16 5.500 5.500" /></>,
  panier: <><path d="M1.500 3h3.500l3 12h11l2.500-9H6" /><circle cx="9.500" cy="19.500" r="1.500" /><circle cx="17.500" cy="19.500" r="1.500" /></>,
  grille: <><rect x="3" y="3" width="7" height="7" rx="1.500" /><rect x="14" y="3" width="7" height="7" rx="1.500" /><rect x="3" y="14" width="7" height="7" rx="1.500" /><rect x="14" y="14" width="7" height="7" rx="1.500" /></>,
  liste: <path d="M8 5h13M8 12h13M8 19h13M3 5h.01M3 12h.01M3 19h.01" />,
  actualiser: <path d="M20 5v5h-5M4 19v-5h5M19.500 10A8 8 0 0 0 5 8M4.500 14A8 8 0 0 0 19 16" />,
  casque: <path d="M4 15v-3a8 8 0 0 1 16 0v3M4 13h3v6H5.500A1.500 1.500 0 0 1 4 17.500V13ZM20 13h-3v6h1.500a1.500 1.500 0 0 0 1.500-1.500V13ZM18.500 19c0 1.500-1.500 2.500-4.500 2.500" />,
  enveloppe: <><rect x="2.500" y="4.500" width="19" height="15" rx="2" /><path d="m3 6 9 7 9-7" /></>,
  envoyer: <path d="M21.500 2.500 2 10l7.500 4.500L14 22l7.500-19.500ZM9.500 14.500l5-5" />,
  menu: <path d="M3 6h18M3 12h18M3 18h18" />,
  fermer: <path d="M5 5l14 14M19 5 5 19" />,
  poubelle: <path d="M4 6h16M9 6V3.500h6V6M6 6l1 15h10l1-15M10 10v7M14 10v7" />,
  instagram: <><rect x="2.500" y="2.500" width="19" height="19" rx="5.500" /><circle cx="12" cy="12" r="4.500" /><path d="M17.500 6.500h.01" /></>,
  whatsapp: <><path d="M2.500 21.500 4 16.500A9.500 9.500 0 1 1 7.500 20l-5 1.500Z" /><path d="M8.500 7.500c-1.500 1.500-.5 4 1.800 6.300s5 3.200 6.200 1.700l-2.300-1.800-1.200 1c-1.500-.7-2.500-1.800-3.200-3.200l1-1.200-1.300-2.300-1 -.5Z" /></>,
};

const pleins = {
  facebook: <path d="M12 2a10 10 0 0 0-1.600 19.900v-7H7.900V12h2.500V9.800c0-2.500 1.500-3.900 3.800-3.900 1.100 0 2.200.2 2.200.2v2.500h-1.200c-1.200 0-1.600.8-1.600 1.500V12h2.700l-.4 2.900h-2.300v7A10 10 0 0 0 12 2Z" />,
  tiktok: <path d="M13 2h3.300c.2 2.500 1.800 4.200 4.200 4.400v3.400c-1.600 0-3-.5-4.200-1.300v6.700A6.300 6.300 0 1 1 9.200 9v3.600a2.900 2.900 0 1 0 3.800 2.700V2Z" />,
  youtube: <path fillRule="evenodd" d="M4.500 4.500C8 4 16 4 19.500 4.500c1.700.3 2.500 1.300 2.700 3 .4 3 .4 6 0 9-.2 1.700-1 2.700-2.700 3-3.500.5-11.500.5-15 0-1.700-.3-2.500-1.300-2.700-3-.4-3-.4-6 0-9 .2-1.700 1-2.700 2.700-3ZM10 8.500v7l6-3.500-6-3.500Z" />,
  etoile: <path d="m12 2 3.100 6.500 7 .9-5.100 4.900 1.300 7.100L12 18l-6.300 3.400L7 14.300 1.900 9.400l7-.9L12 2Z" />,
  guillemets: <path d="M10 5C5.500 6.500 3 9.500 3 14a4 4 0 1 0 4-4c.3-1.800 1.500-3 3.500-4L10 5Zm11 0c-4.500 1.500-7 4.500-7 9a4 4 0 1 0 4-4c.3-1.800 1.500-3 3.500-4L21 5Z" />,
};

const Icon = ({ nom, className = 'w-5 h-5', rempli = false }) => {
  const plein = pleins[nom];
  return (
    <svg
      viewBox="0 0 24 24"
      className={`shrink-0 ${className}`}
      fill={plein || rempli ? 'currentColor' : 'none'}
      stroke={plein ? 'none' : 'currentColor'}
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {plein ?? traits[nom]}
    </svg>
  );
};

export default Icon;
