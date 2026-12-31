export const contact = {
  telephone: '+237 6XX XX XX XX',
  email: 'contact@bijouteriedawa.com',

  whatsapp: '',
};

export const reseaux = [
  { nom: 'Facebook', url: 'https://www.facebook.com/', icone: 'facebook' },
  { nom: 'Instagram', url: 'https://www.instagram.com/', icone: 'instagram' },
  { nom: 'TikTok', url: 'https://www.tiktok.com/', icone: 'tiktok' },
  { nom: 'YouTube', url: 'https://www.youtube.com/', icone: 'youtube' },
];

export const lienWhatsApp = (message) =>
  `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`;
