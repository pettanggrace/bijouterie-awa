import React from 'react';
import Icon from './Icon';
import Logo from './Logo';
import { contact, reseaux, lienWhatsApp } from '../data/contact';
import { liens } from '../data/navigation';

const BlocContact = () => (
  <div>
    <h3 className="font-semibold text-lg">Contactez-nous</h3>
    <p className="flex items-center gap-2.5 mt-3"><Icon nom="whatsapp" />{contact.telephone}</p>
    <a href={`mailto:${contact.email}`} className="flex items-center gap-2.5 mt-2 hover:text-or-clair">
      <Icon nom="enveloppe" />{contact.email}
    </a>
  </div>
);

const BlocLiens = () => (
  <div>
    <h3 className="font-semibold text-lg">Liens rapides</h3>
    <ul className="grid grid-cols-2 gap-x-6 gap-y-1.5 mt-3 text-sm">
      {liens.map(({ id, nom }) => (
        <li key={id}><a href={`#${id}`} className="hover:text-or-clair">{nom}</a></li>
      ))}
    </ul>
  </div>
);

const Newsletter = () => {
  const inscrire = (evenement) => {
    evenement.preventDefault();
    const adresse = new FormData(evenement.currentTarget).get('email');
    const sujet = encodeURIComponent('Inscription à la newsletter');
    const corps = encodeURIComponent(`Bonjour, je souhaite recevoir vos offres et nouveautés à cette adresse : ${adresse}`);
    window.location.href = `mailto:${contact.email}?subject=${sujet}&body=${corps}`;
  };

  return (
    <div>
      <h3 className="font-semibold text-lg">Newsletter</h3>
      <p className="mt-1 text-sm">Recevez nos offres et nouveautés.</p>
      <form onSubmit={inscrire} className="flex mt-3">
        <input
          type="email" name="email" required placeholder="Votre adresse email" aria-label="Votre adresse email"
          className="flex-1 min-w-0 px-4 py-2.5 rounded-l-lg bg-white text-encre text-sm"
        />
        <button type="submit" aria-label="S'inscrire à la newsletter" className="bouton-or px-4 rounded-r-lg">
          <Icon nom="envoyer" />
        </button>
      </form>
    </div>
  );
};

const Footer = ({ surBoutique }) => {
  return (
    <footer id="contact" className="fond-violet text-white">
      <div className="max-w-7xl mx-auto px-5 py-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x divide-white/25 lg:[&>*]:px-7 lg:[&>*:first-child]:pl-0 lg:[&>*:last-child]:pr-0">
        <div><Logo slogan /></div>

        {surBoutique ? <BlocLiens /> : <BlocContact />}

        <div>
          <h3 className="font-semibold text-lg">Suivez-nous</h3>
          <div className="flex gap-5 mt-3">
            {reseaux.map(({ nom, url, icone }) => (
              <a key={nom} href={url} aria-label={nom} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-or-clair">
                <Icon nom={icone} className="w-6 h-6" />
              </a>
            ))}
          </div>
        </div>

        {surBoutique ? <Newsletter /> : (
          <div>
            <a
              href={lienWhatsApp("Bonjour, je souhaite avoir des renseignements sur vos bijoux.")}
              target="_blank" rel="noopener noreferrer"
              className="bouton-or inline-flex items-center gap-3 px-6 py-3 rounded-lg font-semibold leading-tight"
            >
              <Icon nom="whatsapp" className="w-7 h-7" />
              <span>Nous écrire<br />sur WhatsApp</span>
            </a>
          </div>
        )}
      </div>

      <p className="border-t border-white/15 py-5 px-5 text-sm text-center">
        © 2026 Bijouterie d'Awa. Tous droits réservés.
      </p>
    </footer>
  );
};

export default Footer;
