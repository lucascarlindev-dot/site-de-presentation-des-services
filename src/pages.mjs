import { config as c } from './config.mjs';
const P = c.prix, PL = c.prixLancement;
export const todo = (v, nom) => v || `<mark>${nom} à compléter</mark>`;

export default L => {
  const photo = `<img class="portrait" src="photo.webp" width="880" height="1085" alt="${c.fondateur}, fondateur de L’Adjoint">`;
  const cta = (t = 'Demander un diagnostic gratuit') => `<a class="btn" href="${L('contact')}">${t}</a>`;
  const second = `<a class="btn second" href="${L('tarifs')}">Voir tous les prix</a>`;
  const etiquette = t => t ? `<p class="etiquette">${t}</p>` : '';
  const faq = q => `<div class="qr">${q.map(([a, b]) => `<details><summary>${a}</summary><p>${b}</p></details>`).join('')}</div>`;
  const dl = r => `<dl>${r.map(([a, b]) => `<div${a === 'Total HT' ? ' class="total"' : ''}><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;
  const feuille = (titre, num, corps, attr = '') => `<article class="feuille" ${attr}><header><b>${titre}</b><span class="num">${num}</span></header>${corps}</article>`;
  const exemple = '<p class="exemple">Exemple fictif, pour montrer le principe.</p>';
  const prenom = c.fondateur.split(' ')[0];
  const final = (t, p) => `<section class="bande final"><div><h2>${t}</h2><p class="lead">${p}</p><div class="btns">${cta()}<span>ou appelez ${prenom} au <a href="tel:${c.telephone.replace(/\s/g, '')}">${c.telephone}</a></span></div></div></section>`;

  const lancement = (n = '') => c.lancement ? `<section class="bande"><div class="pile">${etiquette(n)}<h2>L’Adjoint démarre : 3 places à -30 %</h2>
    <p class="lead">On n’a pas encore de cas clients à vous montrer, et on préfère vous le dire. Les 3 premières entreprises paient 30 % de moins. En échange : un cas client documenté, un témoignage et 2 recommandations.</p></div>
    <div class="encart lancement"><ul class="offre">
      <li><span>Pilote dépannage ou paysagisme</span><span><b>dès ${PL.terrain}</b><s>${P.depannage}</s></span></li>
      <li><span>Pilote propreté</span><span><b>dès ${PL.proprete}</b><s>${P.proprete}</s></span></li>
      <li><span>Audit express</span><span><b>${PL.audit}</b><s>${P.audit}</s></span></li></ul>
    <p class="petit">Prix HT. Une fois les 3 places prises, retour aux tarifs pleins.</p>${cta('Demander une place')}</div></section>` : '';

  const gardeFous = (n = '') => `<section class="bande"><div class="tete">${etiquette(n)}<h2>Rien ne part sans votre accord</h2></div><div class="grille garde">
    <div class="carte"><h3>L’agent reste en interne</h3><p>Il prépare, il trie, il propose. Il n’écrit jamais à un client sans validation.</p></div>
    <div class="carte"><h3>Un humain valide ce qui engage</h3><p>Nouveaux devis, réclamations et montants de plus de 2 000 € passent par vous, un par un.</p></div>
    <div class="carte"><h3>Les chiffres sont vérifiés</h3><p>Un script contrôle les calculs, les montants et les dates. Pas de facture inventée.</p></div></div></section>`;
  // Les rôles explicites gardent le sens du tableau quand le mobile l'affiche en cartes
  const niveaux = `<div class="niveaux"><table role="table"><tbody role="rowgroup">${[
    ['Ça part tout seul', 'Uniquement les messages dont vous avez approuvé le modèle une fois. Par exemple, la relance d’un devis resté 3 jours sans réponse.'],
    ['Vous validez le lot', 'Un clic pour ce qui se répète. Par exemple, les 12 factures du 1er du mois.'],
    ['Vous validez à l’unité', 'Un nouveau devis, une réclamation, un montant de plus de 2 000 €.'],
  ].map(([a, b]) => `<tr role="row"><th scope="row" role="rowheader">${a}</th><td role="cell">${b}</td></tr>`).join('')}</tbody></table></div>`;

  // Schéma de l'accueil : en marches sur grand écran, empilé en dessous de 1024 px
  const boites = ['Demande reçue', 'L’Adjoint prépare', 'Vous validez', 'C’est envoyé'];
  const boite = (t, i, x, y, l) => `<g${i === 2 ? ' class="v"' : ''}><rect x="${x + .5}" y="${y + .5}" width="${l - 1}" height="71" rx="8"/><text x="${x + l / 2}" y="${y + 36}">${t}</text></g>`;
  const fleche = (x, y, l) => `<path d="M${x} ${y + 4}v${l - 9}"/><path class="pointe" d="m${x - 5} ${y + l - 10} 5 5 5-5"/>`;
  const dessin = (classe, large, pas, x) => `<svg class="schema ${classe}" viewBox="0 0 ${large} ${72 * 4 + pas * 3}" role="img" aria-label="${boites.join(', puis ')}.">${boites.map((t, i) => boite(t, i, x(i), i * (72 + pas), large === 440 ? 236 : large) + (i < 3 ? fleche(large === 440 ? x(i) + 170 : large / 2, i * (72 + pas) + 72, pas) : '')).join('')}</svg>`;
  const schema = dessin('marches', 440, 44, i => i * 68) + dessin('pile-v', 330, 32, () => 0);

  const donnees = ['Est-ce que nos fichiers vont entraîner ChatGPT ?', 'Non, vos données ne servent pas à entraîner des modèles d’IA. Elles sont traitées dans un cadre conforme au RGPD, avec un accord de sous-traitance écrit (article 28) qui liste les prestataires autorisés. Un hébergement chez vous ou dans l’Union européenne est possible, selon votre préférence.'];
  const arret = ['Si on arrête, on perd tout ?', 'Non. Ce qui est construit vous appartient, avec une documentation claire pour qu’un autre puisse reprendre. La maintenance est facultative.'];
  const equipe = ['Mon équipe va-t-elle s’en servir ?', 'Elle participe dès le cadrage, et tout se passe là où elle travaille déjà : mail, CRM, drive, messagerie. Pas de nouvel onglet à ouvrir.'];
  const ia = ['C’est de l’IA ?', 'Oui, L’Adjoint s’appuie sur des outils d’IA. Mais ce n’est pas ce que vous achetez. Vous achetez du temps récupéré, un périmètre cadré, et la garantie qu’un humain valide ce qui engage votre entreprise. L’IA est un moyen, pas la promesse.'];
  const auditDuree = ['L’audit express, c’est 2 semaines à temps plein ?', `Non. C’est 3 à 4 jours de travail réel, étalés sur 2 semaines. Ce n’est pas 2 semaines à temps plein. Le prix est fixe : ${P.audit}, quel que soit le temps réel passé.${c.lancement ? ' Si l’offre de lancement est encore active, elle s’applique aussi à l’audit.' : ''}`];
  const factureElectronique = ['Je ne suis pas prêt pour la facture électronique.', 'Vous n’êtes pas le seul. On vous accompagne sur la mise en conformité, en vous connectant à une plateforme partenaire. La réception est obligatoire depuis septembre 2026 pour tout le monde, et l’émission le sera en septembre 2027 pour les PME. Et c’est souvent le bon moment pour automatiser le reste de l’admin en même temps.'];
  const informatique = ['Je ne suis pas à l’aise avec l’informatique. C’est un problème ?', 'Non, c’est même le cas de la plupart des patrons pour qui on a conçu L’Adjoint. Vous expliquez votre métier, on s’occupe de la technique.'];
  const logiciel = ['Est-ce que je dois changer de logiciel ?', 'On part de ce que vous avez, même si c’est Excel et un carnet. La seule exception est la facture électronique : la loi impose de passer par une plateforme agréée, et on vous y accompagne.'];

  /* ---------- Pages métier ---------- */
  const metier = m => `
  <section class="bande hero"><div class="pile"><h1>${m.h1}</h1><p class="lead">${m.intro}</p><div class="btns">${cta()}${second}</div></div>
    <div class="pile large">${m.feuille}${exemple}</div></section>
  <section class="bande"><div class="tete"><h2>${m.momentsTitre}</h2></div>
    <div class="grille deux">${m.moments.map(([t, a, b, r]) => `<div class="carte"><h3>${t}</h3><p>${a}</p><p>${b}</p><p><b>Vous gardez la main :</b> ${r}</p></div>`).join('')}</div></section>
  <section class="bande"><div class="encart"><div class="duo"><div class="pile"><h2>Le pilote ${m.nom}, à partir de ${m.prix} HT</h2>
    <p class="lead">On commence par un seul besoin, clair et isolé. Une fois qu’il tourne, vous décidez de la suite.</p>
    <div class="btns">${cta()}</div><a href="${L('tarifs')}">Voir tous les prix</a></div>
    <div class="pile"><h3>On choisit ensemble par quoi commencer</h3><ul class="puces">${m.pack.map(x => `<li>${x}</li>`).join('')}</ul>
    <h3>Toujours compris</h3><ul class="puces"><li>Le branchement sur vos outils actuels</li><li>Vos règles de validation, écrites noir sur blanc</li><li>La prise en main avec votre équipe et la documentation</li><li>L’accompagnement vers la facture électronique, relié à une plateforme partenaire</li></ul></div></div></div></section>
  ${gardeFous()}
  <section class="bande"><div class="tete"><h2>Ce que vous vous demandez sûrement</h2></div>${faq([...m.faq, donnees, arret])}
    <p class="sous"><a class="suite" href="${L('accueil', 'faq')}">Voir toutes les questions</a></p></section>
  ${final(m.finTitre, 'Vingt minutes au téléphone. Vous racontez une semaine normale, on vous dit ce qui peut être allégé.')}`;

  return [
  { slug: 'accueil', titre: "L'Adjoint — Automatisation IA pour PME de terrain", desc: "L'Adjoint automatise devis, factures, relances et plannings pour les PME de terrain grâce à l'IA. Diagnostic gratuit de 20 min. Vous restez propriétaire de tout.", html: `
  <section class="bande hero"><div class="pile"><h1>Votre bras droit administratif.</h1>
    <p class="lead">L’Adjoint automatise devis, factures, relances et plannings des PME de terrain. Vous ne recrutez pas, vous ne changez pas votre façon de travailler.</p>
    <div class="btns">${cta()}${second}</div><p class="petit rassure">20 minutes au téléphone, avec ${prenom} directement.</p></div>
    <div>${schema}</div></section>
  <section class="bande"><div class="tete">${etiquette('01 — Pour qui')}<h2>Vous êtes sur le terrain. L’admin attend le soir.</h2></div><div class="grille">
    <a class="carte" href="${L('depannage')}"><span class="etiquette">Dépannage</span><h3>Vous perdez des appels parce que vous êtes en intervention.</h3><p>Prise d’appel, devis, relances, plannings et factures.</p><span class="suite">Voir pour le dépannage</span></a>
    <a class="carte" href="${L('proprete')}"><span class="etiquette">Propreté</span><h3>Un contrat signé, c’est dix tâches admin qui commencent.</h3><p>Plannings, pointages, factures, relances et contrats.</p><span class="suite">Voir pour la propreté</span></a>
    <a class="carte" href="${L('paysagisme')}"><span class="etiquette">Paysagisme</span><h3>La saison commence, et l’admin aussi.</h3><p>Devis, plannings saisonniers, relances et contrats d’entretien.</p><span class="suite">Voir pour le paysagisme</span></a></div></section>
  ${gardeFous('02 — Les 3 garde-fous')}
  <section class="bande"><div class="duo milieu"><div class="pile"><h2>Essayez : validez la journée en trois clics</h2><p class="lead">Vous décidez une fois pour toutes ce qui peut partir seul. Le reste vous attend.</p></div>
    <div class="pile large"><div data-carnet aria-live="polite">
      ${feuille('Devis à valider', 'N° 0214', dl([['Déplacement', '45,00 €'], ['Remplacement mitigeur', '189,00 €'], ['Main d’œuvre, 1 h 30', '87,00 €'], ['Total HT', '321,00 €']]) + '<p class="note">Préparé d’après votre message vocal de 17 h 40 et vos tarifs.</p><div class="btns"><button class="btn valider" type="button" data-tampon="Validé">Valider le devis</button></div>')}
      ${feuille('12 factures à envoyer', '1er du mois', dl([['Contrats d’entretien', '9'], ['Interventions terminées', '3'], ['Montants vérifiés', '12 sur 12'], ['Total HT', '4 860,00 €']]) + '<p class="note">Mêmes clients et mêmes montants que prévu aux contrats.</p><div class="btns"><button class="btn valider" type="button" data-tampon="Lot validé">Valider le lot</button></div>', 'hidden')}
      ${feuille('Relance envoyée', 'N° 0209', dl([['Client', 'M. Morel'], ['Devis sans réponse', 'depuis 3 jours'], ['Modèle utilisé', '« Petite relance »'], ['Approuvé par', 'vous, une fois']]) + '<p class="note">Rien à faire : vous aviez déjà approuvé ce message.</p><div class="btns"><button class="btn valider" type="button" data-tampon="Vu">C’est noté</button></div>', 'hidden')}
      ${feuille('L’admin du jour est faite', 'Terminé', '<p class="note">Un devis validé, douze factures parties, une relance suivie. Vous pouvez retourner sur le chantier.</p><div class="btns"><button class="btn valider" type="button" data-act="debut">Revoir l’exemple</button></div>', 'hidden data-fin')}
    </div>${exemple}</div></div>${niveaux}</section>
  <section class="bande"><div class="tete">${etiquette('03 — Comment ça marche')}<h2>On commence petit, et vous pouvez vous arrêter à chaque étape</h2></div>
    <ol class="etapes">
      <li><h3>Le diagnostic, gratuit</h3><p>20 minutes au téléphone. Où perdez-vous du temps, combien de personnes sont touchées, quels outils utilisez-vous, à quoi ressemble une semaine normale.</p></li>
      <li><h3>Le pilote, ou l’audit</h3><p>Le besoin est clair ? On construit un premier pilote, en 3 semaines environ. Vous ne savez pas où part votre temps ? L’audit express le trouve en 2 semaines.</p></li>
      <li><h3>La suite, si ça marche</h3><p>Le pilote fait ses preuves dans votre entreprise. Ensuite seulement, on parle d’élargir à d’autres tâches.</p></li></ol></section>
  <section class="bande"><div class="tete">${etiquette('04 — Ce que fait L’Adjoint')}<h2>Ce que vous faites le soir, préparé dans la journée</h2></div>
    <div class="lignes">${[
      ['Les devis', 'Photos, notes et messages à remettre au propre après le dernier client.', 'Un devis rédigé avec vos tarifs, qu’il ne vous reste qu’à relire.'],
      ['Les relances', 'On y pense trop tard, ou on n’ose pas.', 'Le bon message au bon moment, avec vos mots.'],
      ['Les factures', 'Un paquet à faire d’un coup, en fin de mois.', 'Le lot est prêt, les montants sont vérifiés, vous cliquez.'],
      ['Les plannings', 'Un absent, un imprévu, et dix coups de fil.', 'Une proposition de planning à jour, que vous ajustez.'],
      ['Les appels manqués', 'Un numéro inconnu et pas de message.', 'Une fiche avec le nom, l’adresse, le problème et l’urgence.'],
    ].map(([a, b, d]) => `<div><h3>${a}</h3><p>${b}</p><p><strong>Avec L’Adjoint :</strong> ${d}</p></div>`).join('')}</div></section>
  <section class="bande"><div class="duo milieu"><div class="pile"><h2>Moins cher qu’une embauche, et payé une seule fois</h2>
    <p class="lead">L’Adjoint ne remplace pas une personne. Il vous évite d’en recruter une juste pour absorber la paperasse.</p>
    <a href="${L('tarifs')}">Voir tous les prix</a></div>
    <div class="barres"><div><span>Une assistante, chaque année</span><i style="width:100%"></i><b>environ 30 000 à 40 000 €</b></div>
    <div class="p"><span>Un pilote L’Adjoint, une fois</span><i style="width:8.3%"></i><b>à partir de ${P.depannage} HT</b></div></div></div></section>
  <section class="bande"><div class="tete">${etiquette('05 — Tarifs')}<h2>Des prix affichés, pas d’abonnement obligatoire</h2></div>
    <table class="prix court"><thead><tr><th scope="col">Offre</th><th scope="col">Prix HT</th></tr></thead><tbody>${[
      ['Diagnostic', 'Gratuit', '20 minutes pour savoir où part votre temps.'],
      ['Pilote, à partir de', `${P.depannage} HT`, 'Un besoin clair, automatisé en premier.'],
      ['Audit express', `${P.audit} HT`, 'Vous perdez du temps sans savoir où.'],
    ].map(([a, b, d]) => `<tr><th scope="row">${a}<span class="desc">${d}</span></th><td>${b}</td></tr>`).join('')}</tbody></table>
    <p class="sous"><a href="${L('tarifs')}">Voir tous les prix</a></p>
    <div class="signe"><blockquote class="citation">« Si un simple connecteur suffit, je vous le dis et je ne vous vends rien. »</blockquote>
    <p><strong>${c.fondateur}</strong>, fondateur de L’Adjoint. Pas de commercial, pas de standard. <a href="${L('a-propos')}">Comment on travaille</a></p></div></section>
  ${lancement('06 — Preuves')}
  <section class="bande legere"><div class="encart court">${etiquette('07 — Facture électronique')}<h2>La facture électronique est déjà là</h2>
    <p>Depuis le 1er septembre 2026, toute entreprise assujettie à la TVA doit pouvoir recevoir ses factures au format électronique. Les PME et les micro-entreprises devront aussi les émettre ainsi à partir du 1er septembre 2027.</p>
    <p>On vous relie à une plateforme partenaire et on en profite pour alléger le reste. Cet accompagnement est compris dans chaque pilote.</p>${cta()}</div></section>
  <section class="bande" id="faq"><div class="tete">${etiquette('08 — FAQ')}<h2>Les questions qu’on nous pose</h2></div>${faq([donnees, arret, equipe, ia, auditDuree, factureElectronique])}</section>` },

  { slug: 'depannage', titre: "Automatisation IA pour entreprises de dépannage — L'Adjoint", desc: "Devis, plannings, relances, factures : L'Adjoint automatise l'admin des entreprises de dépannage grâce à l'IA. Récupérez des heures sans recruter. Diagnostic gratuit.", html: metier({
    nom: 'dépannage', prix: P.depannage,
    h1: 'Vous perdez des appels parce que vous êtes en intervention.',
    intro: 'Les mains prises, le téléphone sonne. Le client appelle le suivant sur la liste. L’Adjoint prend la demande, prépare la suite, et vous rappelez en sachant déjà de quoi il s’agit.',
    feuille: feuille('Appel de 14 h 12', 'Urgent', dl([['Client', 'Mme Garnier'], ['Adresse', '12 rue des Tilleuls'], ['Problème', 'Fuite sous l’évier'], ['Eau coupée', 'Oui'], ['Joignable', 'Jusqu’à 19 h']]) + '<p class="note">Aucun prix ferme annoncé, aucun engagement pris. À vous de rappeler.</p>'),
    momentsTitre: 'Une journée d’interventions, sans la paperasse du soir',
    moments: [
      ['Le téléphone sonne, vous êtes sous un évier', 'Sans réponse, le client passe au numéro suivant.', 'L’Adjoint prend le message : qui, où, quoi, à quel point ça presse. Vous recevez une fiche.', 'le prix, le rappel et tout ce qui vous engage.'],
      ['Le devis attend que vous soyez assis', 'Vous avez tout en tête en sortant de chez le client. Le soir, beaucoup moins.', 'Vous dictez deux phrases dans le camion. Le devis est rédigé avec vos tarifs.', 'la relecture et l’envoi de chaque nouveau devis.'],
      ['Le devis est parti, puis plus rien', 'Relancer prend du temps, alors on laisse filer.', 'La relance part au bout de 3 jours, avec un message que vous avez approuvé.', 'les réponses et la négociation.']],
    pack: ['La prise des appels manqués', 'Les devis', 'Les relances', 'Le planning des interventions', 'Les factures'],
    faq: [['C’est un robot qui répond à mes clients ?', 'Quand vous ne pouvez pas décrocher, oui. L’assistant vocal prévient l’appelant qu’il parle à un assistant automatique, qualifie la demande et vous prépare un compte rendu. Il ne communique jamais de prix ferme et ne prend aucun engagement au nom de votre entreprise sans validation humaine.'],
      ['Et si c’est une vraie urgence ?', 'Vous fixez les critères, par exemple une fuite active ou une porte claquée. Dans ce cas, vous êtes prévenu tout de suite.']],
    finTitre: 'Combien d’appels avez-vous manqués cette semaine ?' }) },

  { slug: 'proprete', titre: "Automatisation IA pour entreprises de propreté — L'Adjoint", desc: "Plannings, pointages, devis, factures : L'Adjoint automatise l'admin des entreprises de propreté grâce à l'IA. Récupérez des heures sans recruter. Diagnostic gratuit.", html: metier({
    nom: 'propreté', prix: P.proprete,
    h1: 'Un contrat signé, c’est dix tâches admin qui commencent.',
    intro: 'Un nouveau site, c’est un planning, des agents, des pointages, une facture chaque mois et un renouvellement à ne pas rater. L’Adjoint tient le fil, vous gardez les clients et les équipes.',
    feuille: feuille('Pointages de la semaine', '1 écart', dl([['Cabinet Lenoir', '10 h sur 10 h'], ['Résidence du Parc', '14 h sur 14 h'], ['Bureaux Delta', '7 h sur 9 h'], ['À facturer comme prévu', '2 sites sur 3']]) + '<p class="note">Bureaux Delta : 2 heures manquent mardi. À vérifier avant de facturer.</p>'),
    momentsTitre: 'Du premier passage à la facture, sans ressaisie',
    moments: [
      ['Un agent est absent à 6 h du matin', 'Il faut trouver qui est disponible, qui connaît le site, qui prévenir.', 'Une solution de remplacement est proposée, avec le message prêt à envoyer.', 'le choix de la personne et l’accord avec elle.'],
      ['Les pointages ne collent pas au contrat', 'Vous comparez les heures à la main, site par site.', 'Les écarts ressortent tout seuls, avant la facture.', 'la décision : facturer, corriger ou en parler au client.'],
      ['Le 1er du mois, tout part en même temps', 'Les mêmes factures, les mêmes clients, et une soirée de saisie.', 'Le lot est prêt d’après les contrats et les heures validées.', 'le clic qui envoie le lot, et tout montant au-dessus de 2 000 €.']],
    pack: ['Les plannings', 'Les pointages', 'Les factures', 'Les relances de paiement', 'Le suivi des contrats et des renouvellements'],
    faq: [['Pourquoi ce pilote est-il plus cher que les autres ?', 'Parce qu’il faut croiser plusieurs sites, plusieurs agents et des contrats différents. Il y a plus de cas à prévoir avant que ça tourne proprement.'],
      ['Mes agents devront-ils installer quelque chose ?', 'On part de votre façon actuelle de pointer. Le diagnostic sert justement à vérifier ce qui peut être relié tel quel.']],
    finTitre: 'Et si le prochain contrat n’ajoutait pas une soirée de travail ?' }) },

  { slug: 'paysagisme', titre: "Automatisation IA pour paysagistes — L'Adjoint", desc: "Devis, plannings, relances, factures : L'Adjoint automatise l'admin des paysagistes et entreprises d'espaces verts grâce à l'IA. Récupérez des heures sans recruter.", html: metier({
    nom: 'paysagisme', prix: P.paysagisme,
    h1: 'La saison commence, et l’admin aussi.',
    intro: 'Au printemps, tout le monde veut son devis la même semaine. Vous êtes dehors du matin au soir. L’Adjoint prépare les devis, le planning et le suivi des contrats pendant que vous êtes sur le terrain.',
    feuille: feuille('Contrats d’entretien', 'Mars', dl([['Copropriété Les Érables', 'à renouveler'], ['Jardin de M. Roux', '1re tonte à caler'], ['Mairie annexe', 'taille prévue'], ['Mme Petit', 'devis à relancer']]) + '<p class="note">Le courrier de renouvellement des Érables est prêt à relire.</p>'),
    momentsTitre: 'De la visite du jardin au contrat de l’année',
    moments: [
      ['La visite est faite, le devis attend', 'Photos sur le téléphone, mesures sur un papier, idées dans la tête.', 'Vous envoyez le tout depuis le jardin. Un devis structuré vous attend, avec ce qu’il manque.', 'les prix, les choix de plantation et l’envoi.'],
      ['Trois jours de pluie, tout le planning bouge', 'Il faut décaler les chantiers et prévenir chacun.', 'Un nouveau planning est proposé, avec les messages aux clients concernés.', 'l’ordre des chantiers et la validation des messages.'],
      ['Un contrat arrive à échéance sans prévenir', 'On s’en rend compte quand le client est parti ailleurs.', 'L’échéance est signalée à l’avance et le courrier est préparé.', 'le tarif de l’année et la relation avec le client.']],
    pack: ['Les devis', 'Le planning saisonnier', 'Les relances', 'Le suivi des contrats d’entretien'],
    faq: [['Quand faut-il s’y prendre pour être prêt au printemps ?', 'L’hiver est le bon moment : un pilote demande environ 3 semaines, et vous avez un peu plus de temps pour nous expliquer vos habitudes.'],
      ['Et hors saison, ça sert à quoi ?', 'Aux renouvellements de contrats, aux relances de paiement et à la préparation de la saison suivante.']],
    finTitre: 'Préparez la saison avant qu’elle vous rattrape' }) },

  { slug: 'tarifs', titre: "Prix : diagnostic, audit, pilotes et maintenance — L'Adjoint", desc: "Diagnostic gratuit, audit express 1 900 €, pilotes à partir de 2 900 € : tous les tarifs L'Adjoint annoncés à l'avance. Sans abonnement obligatoire.", html: `
  <section class="bande"><div class="tete"><h1>Des prix clairs, annoncés à l’avance.</h1><p class="lead">Pas de devis surprise, pas d’abonnement obligatoire. Voilà ce que ça coûte, en HT.</p></div>
    <div><table class="prix trois" role="table"><thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">Offre</th><th scope="col" role="columnheader">Ce que ça comprend</th><th scope="col" role="columnheader">Prix HT</th></tr></thead><tbody role="rowgroup">${[
      ['Diagnostic', '20 minutes au téléphone pour comprendre votre semaine et vous dire si on peut vous aider.', 'Gratuit'],
      ['Session cadrage', '1 heure pour repartir avec un plan clair avant de vous engager.', P.cadrage],
      ['Audit express', '3 à 4 jours de travail sur 2 semaines, pour savoir où part votre temps et par quoi commencer.', P.audit],
      ['Pilote dépannage ou paysagisme', 'Une première tâche prise en charge dans vos outils, prise en main et documentation comprises.', `<small>À partir de</small>${P.depannage}`],
      ['Pilote propreté', 'La même chose, avec plusieurs sites, agents et contrats à croiser.', `<small>À partir de</small>${P.proprete}`],
      ['Maintenance', 'Surveillance, corrections et ajustements. Facultative.', `<small>À partir de</small>${P.maintenance}`],
      ['Extension', 'D’autres tâches, une fois le pilote réussi.', '<small>Sur devis, après pilote réussi</small>'],
    ].map(([a, d, b]) => `<tr role="row"><th scope="row" role="rowheader">${a}</th><td class="desc" role="cell">${d}</td><td role="cell">${b}</td></tr>`).join('')}</tbody></table>
    <p class="petit" style="margin:24px 0 32px;max-width:800px">Les prix des pilotes sont des planchers. Le périmètre exact est arrêté pendant le diagnostic, et vous connaissez le montant définitif avant de signer.</p>${cta()}</div></section>
  ${lancement()}
  <section class="bande"><div class="tete"><h2>Pilote ou audit : par où entrer ?</h2></div><div class="grille deux">
    <div class="carte"><h3>« Je sais ce qui me prend du temps. »</h3><p>Prenez le pilote. On traite ce point précis, en 3 semaines environ, et vous jugez sur pièce.</p></div>
    <div class="carte"><h3>« Je perds du temps, mais je ne sais pas où. »</h3><p>Prenez l’audit express. On regarde votre semaine réelle et vous repartez avec un ordre de priorité, que vous continuiez avec nous ou non.</p></div></div></section>
  <section class="bande"><div class="duo milieu"><div class="pile"><h2>Ce que vous recevez avec l’audit express</h2>
    <p class="lead">On écoute d’abord votre métier, sans parler d’outils. Puis on compte.</p>
    <ul class="puces"><li>La première semaine, on échange avec vous et les personnes qui font l’admin</li><li>La deuxième, on chiffre le temps passé et on rédige le plan</li><li>À la fin, vous savez quoi traiter en premier, ce que ça coûte, et ce qu’il vaut mieux laisser tel quel</li></ul></div>
    <div class="pile large">${feuille('Extrait d’audit', '8 salariés', dl([['Saisie des factures', '3 h par semaine'], ['Plannings', '2 h 30 par semaine'], ['Relances de devis', '2 h par semaine'], ['Total repéré', '7 h 30 par semaine']]) + '<p class="note">Priorité : les factures. Pour les relances, votre logiciel sait déjà le faire : un réglage suffit, pas besoin de nous.</p>')}${exemple}</div></div></section>
  <section class="bande"><div class="tete"><h2>Vos questions sur les prix</h2></div>${faq([
    ['Y a-t-il un abonnement ?', 'Aucun abonnement obligatoire. Vous payez le pilote une fois et il vous appartient. La maintenance se prend si vous la voulez.'],
    ['Pourquoi « à partir de » pour les pilotes ?', 'Parce que deux entreprises n’ont ni les mêmes outils ni les mêmes habitudes. Le diagnostic fixe le périmètre, puis le devis fixe le prix.'],
    ['Et si je n’ai pas besoin de vous ?', 'On vous le dit pendant le diagnostic. Il est gratuit et ne vous engage à rien.'],
    auditDuree, factureElectronique])}</section>
  ${final('Vingt minutes pour savoir si ça vaut le coup', 'Vous racontez, on écoute, et on vous dit franchement ce qu’on en pense.')}` },

  { slug: 'a-propos', titre: "L'Adjoint — Un atelier d'automatisation IA pour PME de terrain", desc: "L'Adjoint est un atelier d'automatisation IA pour PME de terrain. Un seul interlocuteur : le fondateur. Pas d'agence, pas de SaaS.", html: `
  <section class="bande hero"><div class="pile"><h1>Un atelier, pas une agence.</h1>
    <p class="lead">L’Adjoint construit des assistants administratifs pour les entreprises de terrain, celles où le patron fait encore beaucoup lui-même.</p>
    <p>Vous parlez directement à ${todo(c.fondateur, 'Prénom')}, du premier appel jusqu’à la mise en route.</p></div>
    ${photo}</section>
  <section class="bande"><div class="pile"><h2>Le fondateur</h2><p class="lead">${todo(c.parcours, 'Parcours')}</p></div></section>
  <section class="bande"><div class="tete"><h2>Notre façon de travailler</h2></div><div class="grille">
    <div class="carte"><h3>Votre métier d’abord</h3><p>On écoute comment vous travaillez avant de citer le moindre outil.</p></div>
    <div class="carte"><h3>Un « non » quand il faut</h3><p>Si un réglage dans votre logiciel suffit, on vous l’indique et on s’arrête là.</p></div>
    <div class="carte"><h3>Vous restez propriétaire</h3><p>Ce qu’on construit est à vous, documenté, sans abonnement obligatoire.</p></div></div></section>
  ${gardeFous()}
  <section class="bande"><div class="tete"><h2>Avant de vous lancer</h2></div>${faq([informatique, logiciel, equipe])}</section>
  <section class="bande final"><div><blockquote class="citation">Quelqu’un de concret, qui parle votre langue, respecte vos données et livre un premier résultat propre en quelques semaines.</blockquote><p>C’est ce que cherchent la plupart des patrons qu’on a en tête. C’est ce qu’on essaie d’être.</p>${cta()}</div></section>` },

  { slug: 'contact', titre: 'Réserver un diagnostic gratuit de 20 minutes | L’Adjoint', desc: 'Un appel de 20 minutes, gratuit et sans engagement, pour savoir ce qui peut être allégé dans votre admin.', html: `
  <section class="bande"><div class="duo"><div class="pile"><h1>20 minutes pour y voir clair</h1>
    <p class="lead">C’est gratuit et sans engagement. On vous posera quatre questions, vous pouvez déjà y réfléchir :</p>
    <ul class="puces"><li>Où perdez-vous le plus de temps ?</li><li>Combien de personnes sont touchées ?</li><li>Quels outils utilisez-vous déjà ?</li><li>À quoi ressemble une semaine normale ?</li></ul>
    <h2 class="t3">Vous préférez appeler ?</h2><p>${c.telephone ? `<a href="tel:${c.telephone.replace(/\s/g, '')}">${c.telephone}</a>` : todo('', 'Téléphone')}<br>${c.email ? `<a href="mailto:${c.email}">${c.email}</a>` : todo('', 'E-mail')}</p></div>
    <div class="feuille"><header><b>Demande de rappel</b><span class="num">Gratuit</span></header>
    <form id="demande" data-url="${c.formulaire}" style="margin-top:22px">
      <div class="cote"><label for="nom">Votre nom<input id="nom" name="nom" autocomplete="name" required></label>
      <label for="tel">Votre téléphone<input id="tel" name="telephone" type="tel" autocomplete="tel" required></label></div>
      <div class="cote"><label for="metier">Votre métier<select id="metier" name="metier"><option>Dépannage</option><option>Propreté</option><option>Paysagisme</option><option>Autre</option></select></label>
      <label for="moment">Quand vous rappeler<select id="moment" name="moment"><option>Tôt le matin</option><option>Dans la journée</option><option>En fin de journée</option></select></label></div>
      <label for="temps">Qu’est-ce qui vous prend le plus de temps ? (facultatif)<textarea id="temps" name="temps"></textarea></label>
      <button class="btn">Demander mon rappel</button><p id="retour" role="status"></p>
      <p class="petit">Vos coordonnées servent uniquement à vous rappeler. <a href="${L('mentions-legales')}">En savoir plus</a></p></form></div></div></section>` },

  { slug: 'recommander', titre: "Recommandez L'Adjoint — 30 % pour vous", desc: "Vous connaissez un dirigeant de PME qui perd du temps sur l'admin ? Recommandez L'Adjoint et touchez 30 % du montant du pilote encaissé, payés sous 24 h.", html: `
  <section class="bande hero"><div class="pile"><h1>Recommandez L’Adjoint. Touchez 30 %.</h1><p class="lead">Présentez-le-nous. S’il signe un pilote, vous touchez 30 % de son montant HT, versés sous 24 h après encaissement effectif du pilote réglé par le client, selon les termes du contrat d’apporteur d’affaires.</p><div class="btns">${cta('Proposer un contact')}</div></div>
    <div class="pile large">${feuille('Votre commission', '30 %', `<table><tbody>${[['Pilote signé', '2 900 € HT'], ['Votre part', '870 €'], ['Versement', 'sous 24 h']].map(([a, b]) => `<tr><th scope="row">${a}</th><td>${b}</td></tr>`).join('')}</tbody></table>` + '<p class="note">Sous 24 h après encaissement effectif du pilote.</p>')}</div></section>
  <section class="bande"><div class="grille">
    <div class="carte"><h2 class="t3">Pour qui</h2><p>Artisans, experts-comptables, agences locales, consultants : toute personne en contact avec des entreprises de terrain.</p></div>
    <div class="carte"><h2 class="t3">Ce que vous faites</h2><p>Une mise en relation, après signature d’un contrat d’apporteur d’affaires. Pas de vente, pas de négociation, pas de suivi.</p></div>
    <div class="carte"><h2 class="t3">Ce qui compte</h2><p>La commission porte sur le pilote uniquement. L’audit, l’extension et la maintenance n’en font pas partie.</p></div></div></section>` },

  { slug: 'mentions-legales', titre: 'Mentions légales et données personnelles | L’Adjoint', desc: 'Mentions légales et politique de données de L’Adjoint.', html: `
  <section class="bande"><div class="pile"><h1>Mentions légales</h1>
    <h2 class="t3">Éditeur</h2><p>${todo(c.legal.raisonSociale, 'Raison sociale')}<br>${todo(c.legal.statut, 'Statut et capital')}<br>${todo(c.legal.adresse, 'Adresse')}<br>${c.legal.siret ? 'SIRET : ' + c.legal.siret : todo('', 'SIRET')}<br>${todo(c.legal.tva, 'Numéro de TVA')}<br>Responsable de la publication : ${todo(c.fondateur, 'nom')}<br>${c.telephone}, ${c.email}</p>
    <h2 class="t3">Hébergeur</h2><p>${todo(c.legal.hebergeur, 'Nom, adresse et téléphone de l’hébergeur')}</p>
    <h2 class="t3">Vos données</h2><p>Le formulaire recueille votre nom, votre téléphone, votre métier et ce que vous choisissez d’écrire. Ces informations servent uniquement à vous rappeler.</p>
    <p>Vous pouvez demander à les consulter, les corriger ou les effacer : ${todo(c.email, 'e-mail')}. En cas de désaccord, vous pouvez saisir la CNIL.</p>
    <p>Les données collectées via le formulaire de contact sont conservées pendant 3 ans à compter du dernier contact avec l’entreprise, conformément aux recommandations de la CNIL.</p>
    <h2 class="t3">Cookies</h2><p>Ce site n’en dépose aucun et ne mesure pas votre visite.</p></div></section>` },
  ];
};
