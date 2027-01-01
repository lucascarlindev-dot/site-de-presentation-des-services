// Tout ce qui change souvent est ici. Après modification : node build.mjs
// Une valeur vide ('') s'affiche en rouge « à compléter » sur le site.
export const config = {
  domaine: 'https://ladjoint-pme.fr',
  fondateur: 'Lucas Carlin',          // prénom et nom
  // À REMPLIR PAR LE FONDATEUR — bloquant pour la mise en ligne
  parcours: '',           // 2 ou 3 phrases, à la première personne
  telephone: '07 51 08 23 63',          // ex. 06 12 34 56 78
  email: 'contact@ladjoint-pme.fr',              // ex. bonjour@ladjoint-pme.fr
  // À REMPLIR PAR LE FONDATEUR — bloquant pour la mise en ligne
  formulaire: '',         // URL qui reçoit le formulaire (POST). Vide = rien n'est envoyé
  lancement: true,        // false dès que les 3 places sont prises
  prix: {
    cadrage: '249 €', audit: '1 900 €',
    depannage: '2 900 €', paysagisme: '2 900 €', proprete: '3 900 €',
    maintenance: '150 €/mois',
  },
  prixLancement: { terrain: '2 030 €', proprete: '2 730 €', audit: '1 330 €' },
  legal: {
    // À REMPLIR PAR LE FONDATEUR — bloquant pour la mise en ligne
    raisonSociale: '',
    // À REMPLIR PAR LE FONDATEUR — bloquant pour la mise en ligne
    statut: '',
    // À REMPLIR PAR LE FONDATEUR — bloquant pour la mise en ligne
    adresse: '',
    siret: '897 764 908 00017',
    // À REMPLIR PAR LE FONDATEUR — bloquant pour la mise en ligne
    tva: '',
    // À REMPLIR PAR LE FONDATEUR — bloquant pour la mise en ligne
    hebergeur: '',
    // À REMPLIR PAR LE FONDATEUR — bloquant pour la mise en ligne
    conservation: '',     // durée de conservation des demandes du formulaire, ex. 12 mois
  },
};
