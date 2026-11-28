import { ARTICLES } from "./articles.mjs";
// Pages par usage, une par recherche qui a du volume (Google Trends France,
// 12 mois au 2026-10-25, base 100 = « synthèse vocale ») :
// texte en audio ≈ 1650 (accueil), text to speech ≈ 1940, message répondeur ≈ 320,
// pdf en audio ≈ 270 (+ pdf en mp3 ≈ 50), voix off ia ≈ 97.
// « powerpoint en audio » et « écouter ses cours » ≈ 0 : pas de page dédiée.
// Chaque page reprend la machine de index.html ; seuls les textes changent.

// FAQ : doutes, attentes et limites. Mode d’emploi : gestes et réglages.
// Les deux rubriques sont générées en HTML et Markdown ; seule la FAQ alimente FAQPage.
export const PAGES = [
  {
    "slug": "pdf-en-audio",
    "title": "PDF en audio gratuit — écoute tes documents ou garde le MP3",
    "guide": {
      "title": "Glisse ton cours. Écoute-le en sortant.",
      "steps": [
        "Appuie sur IMPORTER pour ouvrir ton PDF ou ton PowerPoint. Tu peux aussi le déposer sur la radio.",
        "Pour un PDF, ouvre PAGES et sélectionne les passages à lire ou à sauter. Choisis ensuite la voix et la vitesse.",
        "Appuie sur PARLE pour écouter, ou sur MP3 pour emporter ton cours et l’écouter sans connexion."
      ],
      "whyTitle": "Le texte de ton cours, sans résumé",
      "why": "La radio lit le texte extrait de ton cours sans le résumer : elle garde ses explications et ses exemples. Un cours long peut donc donner plusieurs heures d’écoute. Pour cibler tes révisions, choisis les passages dans PAGES, puis garde le MP3 pour les écouter en marchant ou dans les transports."
    },
    "description": "Écoute tes cours PDF ou PowerPoint sans résumé, en français ou en anglais. Télécharge le MP3 pour réviser en sortant. Gratuit et sans compte.",
    "h1": "PDF en audio",
    "faq": [
      [
        "Combien de temps dure l’audio d’un PDF de cours ?",
        "Mesuré sur un cours rédigé, à vitesse 1,0× : environ 188 mots par minute avec Jessica et 175 avec Tom. 1 000 mots donnent donc un peu plus de 5 minutes d’écoute, et un syllabus de plusieurs dizaines de pages se compte en heures."
      ],
      [
        "Les numéros de page et les en-têtes sont-ils lus ?",
        "Au départ, oui : la radio lit le texte tel qu’il est dans le PDF. Si une même ligne revient au bord d’au moins la moitié des pages, comme le titre du cours ou le numéro de page, le bouton NETTOYER apparaît et la retire de la lecture en un clic. Les titres de chapitres et les cellules de tableaux ne sont jamais retirés. NETTOYER n’existe pas pour un PDF scanné relu."
      ],
      [
        "Et les notes de bas de page ?",
        "Elles sont lues avec le reste de la page : comme elles changent d’une page à l’autre, NETTOYER ne les retire pas. Pour les sauter, marque-les « À sauter » dans PAGES."
      ],
      [
        "La radio retrouve-t-elle les chapitres de mon PDF ?",
        "Pour un PDF dont le texte est sélectionnable : s’il a des signets, la table des matières cliquable de ton lecteur PDF, la radio s’en sert comme chapitres. Sinon, elle repère les titres du type « Chapitre 2 », « Partie III » ou « Section 1.4 ». Tu passes ensuite d’un chapitre à l’autre avec le menu des chapitres, ou en écrivant « chapitre suivant » dans COMMANDES."
      ],
      [
        "Mon PDF est protégé par un mot de passe : que faire ?",
        "La radio ne peut pas l’ouvrir et affiche « PDF PROTÉGÉ · DÉVERROUILLE-LE ». Ouvre-le avec son mot de passe dans ton lecteur PDF, enregistre une copie sans protection si tu en as le droit, puis importe cette copie."
      ],
      [
        "Un PDF en anglais est-il lu en anglais ?",
        "Oui : la langue est détectée dans le texte, et un PDF en anglais est lu par Kristin ou Joe, avec un accent américain, sans traduction. Un PDF qui mélange les deux langues est lu avec une seule voix pour tout le texte."
      ],
      [
        "Les schémas et les tableaux sont-ils lus aussi ?",
        "La radio lit le texte qu’elle peut extraire ; elle ne décrit pas les schémas ni les images. L’ordre de lecture d’un tableau ou d’une page à plusieurs colonnes peut être incorrect. Vérifie l’aperçu et garde le PDF à côté pour les informations visuelles."
      ],
      [
        "Mon PDF est-il envoyé quelque part ?",
        "Non : le PDF est ouvert et lu dans ton navigateur, et la voix est produite sur ton appareil. Seule exception, si tu la choisis : MP3 RAPIDE envoie le texte extrait, pas le fichier, à Microsoft Azure pour fabriquer le MP3 en quelques secondes. Un lien de partage héberge une copie chiffrée du texte pendant 7 jours, que toute personne ayant le lien complet peut ouvrir."
      ]
    ],
    "manual": [
      [
        "Importer un PDF",
        "Dépose le PDF sur la radio ou utilise IMPORTER ; un PowerPoint marche aussi, à condition d’être en .pptx. Limites : 100 Mo par fichier, 5 000 pages et 2 millions de caractères extraits. Si la radio affiche « PDF ABÎMÉ · RETÉLÉCHARGE-LE », le fichier est abîmé ou incomplet : télécharge-le à nouveau depuis ta plateforme de cours."
      ],
      [
        "Écouter un seul chapitre d’un long PDF",
        "Pour un PDF dont le texte est sélectionnable, ouvre PAGES : ses vraies pages s’affichent. Avec « À lire », sélectionne le premier mot du passage puis le dernier, ou glisse entre les deux ; la barre indique le nombre de passages et leur durée approximative. « Revenir à la radio » garde tes marques, et ton fichier n’est pas modifié."
      ],
      [
        "Sauter la bibliographie, les exercices ou les annexes",
        "Dans PAGES, choisis « À sauter » et marque le passage de la même façon, du premier au dernier mot. La gomme retire une marque ; « Effacer les marques » les retire toutes."
      ],
      [
        "Retirer les en-têtes et les numéros de page",
        "Quand des lignes se répètent au bord des pages, NETTOYER apparaît après l’import. Un clic les retire de la lecture et du MP3, un second les remet."
      ],
      [
        "PDF scanné, en colonnes ou avec des tableaux",
        "Si des pages sont scannées, la radio ouvre la relecture : ouvre « Texte en désordre ou incomplet ? », coche « Lire aussi les pages scannées » (50 au plus), choisis la langue, puis « Relire le PDF ». Pour un PDF en deux colonnes ou un tableau, change l’ordre de lecture au même endroit avant de relire. La reconnaissance peut se tromper sur les mots et les nombres : corrige le texte si besoin, puis valide avec « Mettre dans la radio ». PAGES, NETTOYER et les chapitres ne sont alors plus disponibles pour ce document."
      ],
      [
        "Faire un MP3 par chapitre",
        "Marque un chapitre « À lire » dans PAGES, choisis la voix et la vitesse, puis appuie sur MP3 : le fichier ne contient que ce passage. Renomme-le avec le titre du chapitre avant de passer au suivant."
      ]
    ]
  },
  {
    "slug": "text-to-speech",
    "title": "Text to speech gratuit — texte en voix, français et anglais",
    "guide": {
      "title": "Colle ton texte. Écoute la suite.",
      "steps": [
        "Colle ou écris ton texte dans l’écran de la radio.",
        "Choisis une voix avec le bouton rotatif et règle la vitesse.",
        "Appuie sur PARLE pour écouter, ou sur MP3 pour garder l’audio."
      ],
      "whyTitle": "Écouter, corriger, recommencer",
      "why": "Un cours à réviser ou un article à écouter : la radio lit ton texte sans le résumer. Tu peux ajuster le rythme, puis garder le MP3 pour l’écouter quand tu sors."
    },
    "description": "Transforme ton texte en voix : colle-le, choisis une voix et écoute ou télécharge le MP3. Synthèse vocale gratuite en français et en anglais, sans compte.",
    "h1": "Text to speech",
    "faq": [
      [
        "Est-ce gratuit, même pour télécharger le MP3 ?",
        "Oui. L’écoute et le téléchargement MP3 sont gratuits, sans compte ni abonnement."
      ],
      [
        "Le texte est-il modifié avant d’être lu ?",
        "Il n’est ni résumé ni reformulé. La radio adapte à l’oral certains nombres, symboles et mots, et marque des pauses entre les titres ou les éléments d’une liste. Le texte affiché reste celui que tu as saisi."
      ],
      [
        "Mon document reste-t-il privé ?",
        "Son texte est extrait et lu sur ton appareil, sans être envoyé à un serveur pour produire la voix. Seule exception, si tu la choisis : MP3 RAPIDE envoie le texte à Microsoft Azure pour fabriquer le MP3 d’un long cours en quelques secondes. Si tu crées un lien de partage, une copie chiffrée du texte est hébergée pendant 7 jours ; toute personne ayant le lien complet peut l’ouvrir. Le site mesure les visites et l’usage des fonctions, jamais le contenu de tes cours."
      ],
      [
        "Pourquoi la préparation de l’audio prend-elle du temps ?",
        "La première fois, la radio télécharge la voix, puis ton appareil prépare l’audio. Un long cours demande davantage de calcul, surtout sur téléphone : pour son MP3, MP3 RAPIDE le fabrique en quelques secondes, en envoyant le texte à Microsoft Azure. Les voix et les passages déjà préparés peuvent être réutilisés tant qu’ils restent en cache."
      ],
      [
        "Puis-je écouter mon cours sans connexion ?",
        "Oui, une fois le MP3 téléchargé, tu peux l’écouter sans connexion dans ton lecteur audio habituel. Dans la radio, un cours enregistré peut aussi rejouer hors connexion ses passages déjà préparés, tant que le navigateur les conserve. Pour emporter un cours entier, garde le MP3."
      ]
    ],
    "manual": [
      [
        "Choisir la voix et la vitesse",
        "Deux voix par langue, en français et en anglais. La langue est détectée dans le texte : [un cours en anglais](/texte-anglais-voix-haute/) est lu en anglais, sans traduction. Le bouton rotatif choisit la voix ; VITESSE règle le débit de 0,7× à 1,5×, pour l’écoute et le MP3."
      ],
      [
        "Retrouver un passage",
        "Pendant l’écoute, utilise les boutons ±30 s, la barre de lecture ou le menu des chapitres. COMMANDES accepte aussi une instruction écrite comme « reviens 3 phrases en arrière ». PARLE devient PAUSE pendant la lecture, puis REPRENDRE."
      ],
      [
        "Télécharger le MP3",
        "Choisis la voix et la vitesse, puis appuie sur MP3. Garde l’onglet ouvert pendant la préparation et l’export ; sur téléphone, évite de verrouiller l’écran. Le fichier reprend le texte et les passages sélectionnés, avec le nettoyage appliqué."
      ],
      [
        "Enregistrer ou partager un cours",
        "Ouvre le menu ⋯ en haut à droite : MES COURS enregistre le texte, les réglages et ta position sur cet appareil. PARTAGER crée un lien valable 7 jours ; la personne qui l’ouvre reçoit le texte et les réglages, puis prépare l’audio sur son appareil. La bibliothèque accepte 20 cours et jusqu’à 200 Mo d’audio préparé ; elle ne se synchronise pas entre tes appareils."
      ]
    ]
  },
  {
    "slug": "voix-off",
    "title": "Voix off gratuite — crée le MP3 de ta vidéo",
    "guide": {
      "title": "Ton script devient une voix off",
      "steps": [
        "Écris ton script dans l’écran ou charge un exemple ci-dessous.",
        "Choisis une voix et une vitesse, puis appuie sur PARLE pour écouter le résultat.",
        "Ajuste ton texte si besoin, télécharge le MP3 et ajoute-le à ton montage."
      ],
      "whyTitle": "Trouve le rythme de ta vidéo",
      "why": "Une phrase sonne trop longue ? Raccourcis-la et écoute à nouveau. Chaque essai est gratuit, et ton script reste sur ton appareil."
    },
    "description": "Donne une voix à tes vidéos : écris ton script, écoute le résultat et télécharge le MP3. Deux voix par langue, en français et en anglais. Gratuit, sans compte.",
    "h1": "Voix off",
    "examples": [
      [
        "Introduction de tuto",
        "Aujourd’hui, on transforme un document en audio. Je te montre comment choisir les passages à écouter, puis télécharger le résultat."
      ],
      [
        "Présentation de recette",
        "Une poêle, quelques légumes et vingt minutes devant toi. Voici une recette simple pour ce soir."
      ],
      [
        "Présentation de produit",
        "Voici notre nouvelle collection. On te présente les coupes, les couleurs et les détails pour t’aider à choisir."
      ]
    ],
    "faq": [
      [
        "Est-ce gratuit, même pour télécharger le MP3 ?",
        "Oui. L’écoute et le téléchargement MP3 sont gratuits, sans compte ni abonnement."
      ],
      [
        "Puis-je utiliser ma propre voix ?",
        "Non. La radio propose deux voix par langue, en français et en anglais ; elle ne clone pas ta voix."
      ],
      [
        "Mon script est-il envoyé à un service de synthèse vocale ?",
        "Non. La voix est préparée dans ton navigateur, sur ton appareil. Seul MP3 RAPIDE, si tu le choisis, envoie le texte à Microsoft Azure pour fabriquer le MP3. Si tu choisis de partager une session, une copie chiffrée du texte est hébergée pendant 7 jours."
      ]
    ],
    "manual": [
      [
        "Préparer un script à écouter",
        "Écris comme tu parles, avec des phrases courtes et une idée à la fois. Fais un essai pour repérer les mots mal prononcés et les phrases qui manquent de pauses, puis ajuste le texte."
      ],
      [
        "Choisir la voix et la vitesse",
        "Deux voix par langue, en français et en anglais. La langue est détectée dans le texte : un cours en anglais est lu en anglais, sans traduction. Le bouton rotatif choisit la voix ; VITESSE règle le débit de 0,7× à 1,5×, pour l’écoute et le MP3."
      ],
      [
        "Télécharger le MP3",
        "Choisis la voix et la vitesse, puis appuie sur MP3. Garde l’onglet ouvert pendant la préparation et l’export ; sur téléphone, évite de verrouiller l’écran. Le fichier reprend le texte et les passages sélectionnés, avec le nettoyage appliqué."
      ],
      [
        "Ajouter la voix au montage",
        "Importe le MP3 dans ton logiciel de montage comme une piste audio. Ajuste sa position et son volume pour l’accorder aux images."
      ]
    ]
  },
  {
    "slug": "message-repondeur",
    "title": "Message de répondeur — crée ton MP3 sans t’enregistrer",
    "guide": {
      "title": "Un message clair, sans passer au micro",
      "steps": [
        "Choisis un exemple ci-dessous et remplace les noms, dates et horaires par les tiens.",
        "Écoute avec PARLE. Ajuste la vitesse pour que chaque numéro soit facile à comprendre.",
        "Télécharge le MP3, puis ajoute-le à ta messagerie si elle accepte les fichiers audio."
      ],
      "whyTitle": "Change ton annonce quand tes horaires changent",
      "why": "Congés, nouveaux horaires ou indisponibilité : adapte simplement ton texte. Tu peux réécouter le message et télécharger une nouvelle version gratuitement."
    },
    "description": "Prépare ton message de répondeur sans t’enregistrer : adapte un exemple, choisis une voix et télécharge le MP3. Gratuit et sans compte.",
    "h1": "Message de répondeur",
    "examples": [
      [
        "Pro, simple",
        "Bonjour, vous êtes bien sur la messagerie de [ton nom]. Je ne peux pas vous répondre pour le moment. Laissez-moi votre nom, votre numéro et l'objet de votre appel, je vous rappelle dès que possible. Merci et bonne journée."
      ],
      [
        "Entreprise, avec horaires",
        "Bonjour et merci de votre appel. Nos bureaux sont ouverts du lundi au vendredi, de 9 heures à 18 heures. Laissez-nous un message avec vos coordonnées, nous vous rappellerons rapidement."
      ],
      [
        "Absence ou vacances",
        "Bonjour, je suis absent jusqu'au [date]. Pour toute urgence, contactez [nom] au [numéro]. Sinon, laissez-moi un message, je vous rappelle à mon retour."
      ],
      [
        "Perso",
        "Salut, c'est [ton prénom] ! Je ne suis pas dispo pour l'instant. Laisse-moi un message et je te rappelle vite."
      ],
      [
        "Avec une pointe d'humour",
        "Bonjour, vous êtes bien chez [ton prénom]. Je suis en train de chercher mon téléphone, qui sonne quelque part sous un coussin. Laissez un message, je le retrouverai avant ce soir."
      ]
    ],
    "faq": [
      [
        "Le MP3 fonctionne-t-il avec ma messagerie ?",
        "Cela dépend de ton opérateur ou de ton standard. Vérifie qu’il accepte l’import d’un fichier audio et quels formats il demande. S’il impose un enregistrement au micro, tu ne pourras pas y ajouter directement le MP3."
      ],
      [
        "Est-ce gratuit, même pour télécharger le MP3 ?",
        "Oui. L’écoute et le téléchargement MP3 sont gratuits, sans compte ni abonnement."
      ],
      [
        "Dois-je enregistrer ma voix ?",
        "Non. La radio lit le texte avec une des voix proposées, en français ou en anglais. Elle ne reproduit pas ta voix."
      ]
    ],
    "manual": [
      [
        "Personnaliser le message",
        "Charge un exemple ou écris ton annonce dans l’écran. Remplace les passages entre crochets par tes informations et vérifie les noms, les numéros et les horaires avant l’export."
      ],
      [
        "Faire lire les numéros et les horaires",
        "Sépare les groupes de chiffres par des espaces et ajoute de la ponctuation pour les pauses. Écoute le résultat et ralentis la voix si nécessaire."
      ],
      [
        "Choisir la voix et la vitesse",
        "Deux voix par langue, en français et en anglais. La langue est détectée dans le texte : un cours en anglais est lu en anglais, sans traduction. Le bouton rotatif choisit la voix ; VITESSE règle le débit de 0,7× à 1,5×, pour l’écoute et le MP3."
      ],
      [
        "Télécharger le MP3",
        "Choisis la voix et la vitesse, puis appuie sur MP3. Garde l’onglet ouvert pendant la préparation et l’export ; sur téléphone, évite de verrouiller l’écran. Le fichier reprend le texte et les passages sélectionnés, avec le nettoyage appliqué."
      ]
    ]
  }
];

export const HOME = {
  "slug": "",
  "title": "Texte en audio gratuit — écoute tes textes, PDF et PowerPoint",
  "description": "Du texte en audio pour réviser : écoute tes cours sans résumé et garde le MP3 pour sortir. Synthèse vocale gratuite en français et en anglais, sans compte.",
  "h1": "Texte en audio",
  "guide": {
    "title": "Révise tes cours en les écoutant",
    "steps": [
      "Glisse ton PDF ou ton PowerPoint de cours sur la radio, ou choisis-le avec IMPORTER.",
      "Choisis la voix et la vitesse. Un cours en anglais est lu avec une voix anglaise.",
      "Appuie sur PARLE pour écouter, ou télécharge le MP3 pour réviser en marchant, dans les transports ou quand tu sors."
    ],
    "whyTitle": "Ton cours, sans résumé automatique",
    "why": "La radio lit le texte de ton cours [sans le résumer](/cours-en-podcast/) : les explications et les exemples restent dans la lecture. Un long cours peut donc donner un long audio ; [pour cibler tes révisions](/blocus-reviser-en-ecoutant/), sélectionne des passages dans PAGES avant de télécharger le MP3. C’est gratuit et sans compte, et tes documents restent sur ton appareil."
  },
  "faq": [
    [
      "Est-ce gratuit, même pour télécharger le MP3 ?",
      "Oui. L’écoute et le téléchargement MP3 sont gratuits, sans compte ni abonnement."
    ],
    [
      "Est-ce utile si je suis dys ?",
      "Oui. La radio a été créée par un étudiant dys pour réviser en écoutant ses cours. Elle lit à voix haute ton PDF ou ton PowerPoint, à la vitesse que tu choisis, pour t’éviter de [déchiffrer de longs textes](/outil-lecture-dyslexie/). Elle ne remplace pas un accompagnement ni des aménagements."
    ],
    [
      "Est-ce que mon cours est résumé ?",
      "Non. La radio lit le texte extrait de ton document, sans le résumer ni le reformuler : un long cours peut donc donner [plusieurs heures d’audio](/temps-lecture-voix-haute/). Tu peux [choisir les passages à écouter](/reviser-veille-examen/) et retirer les répétitions."
    ],
    [
      "Mon document reste-t-il privé ?",
      "Son texte est extrait et lu sur ton appareil, sans être envoyé à un serveur pour produire la voix. Seule exception, si tu la choisis : MP3 RAPIDE envoie le texte à Microsoft Azure pour fabriquer le MP3 d’un long cours en quelques secondes. Si tu crées un lien de partage, une copie chiffrée du texte est hébergée pendant 7 jours ; toute personne ayant le lien complet peut l’ouvrir. Le site mesure les visites et l’usage des fonctions, jamais le contenu de tes cours."
    ],
    [
      "Est-ce que ça fonctionne avec un PDF scanné ?",
      "Oui, la radio peut reconnaître le texte des pages scannées, en français ou en anglais, jusqu’à 50 pages par import. Cette étape peut prendre plusieurs minutes et se tromper sur les mots ou les nombres : vérifie le texte avant de l’écouter."
    ],
    [
      "Pourquoi la préparation de l’audio prend-elle du temps ?",
      "La première fois, la radio télécharge la voix, puis ton appareil prépare l’audio. Un long cours demande davantage de calcul, surtout sur téléphone : pour son MP3, MP3 RAPIDE le fabrique en quelques secondes, en envoyant le texte à Microsoft Azure. Les voix et les passages déjà préparés peuvent être réutilisés tant qu’ils restent en cache."
    ],
    [
      "Puis-je écouter mon cours sans connexion ?",
      "Oui, une fois le MP3 téléchargé, tu peux l’écouter sans connexion dans ton lecteur audio habituel. Dans la radio, un cours enregistré peut aussi rejouer hors connexion ses passages déjà préparés, tant que le navigateur les conserve. Pour emporter un cours entier, garde le MP3."
    ]
  ],
  "manual": [
    [
      "Importer un PDF ou un PowerPoint",
      "Dépose un PDF ou un fichier PPTX sur la radio, ou utilise IMPORTER. Pour un ancien fichier PPT, enregistre-le d’abord en PPTX. Limites : 100 Mo par fichier, 5 000 pages PDF et 2 millions de caractères extraits ; la reconnaissance des scans est limitée à 50 pages. Sur téléphone, commence par un extrait court."
    ],
    [
      "Choisir la voix et la vitesse",
      "Deux voix par langue, en français et en anglais. La langue est détectée dans le texte : un cours en anglais est lu en anglais, sans traduction. Le bouton rotatif choisit la voix ; VITESSE règle le débit de 0,7× à 1,5×, pour l’écoute et le MP3."
    ],
    [
      "Choisir et nettoyer les passages",
      "Pour un PDF avec du texte sélectionnable, PAGES permet de marquer les passages à lire ou à sauter. Après l’import, si des en-têtes ou pieds de page se répètent, le bouton NETTOYER apparaît : un clic les retire, un second les remet. Les chapitres numérotés sont protégés ; ton fichier n’est pas modifié."
    ],
    [
      "Lire un scan ou corriger l’ordre du texte",
      "Dans la relecture, ouvre « Texte en désordre ou incomplet ? ». Pour un scan, coche « Lire aussi les pages scannées », choisis la langue, puis « Relire le PDF ». Pour des colonnes ou un tableau, change l’ordre de lecture avant de relire le PDF. Corrige le résultat si nécessaire, puis valide avec « Mettre dans la radio » ; cela réinitialise les sélections et le nettoyage précédents."
    ],
    [
      "Retrouver un passage",
      "Pendant l’écoute, utilise les boutons ±30 s, la barre de lecture ou le menu des chapitres. COMMANDES accepte aussi une instruction écrite comme « reviens 3 phrases en arrière ». PARLE devient PAUSE pendant la lecture, puis REPRENDRE."
    ],
    [
      "Télécharger le MP3",
      "Choisis la voix et la vitesse, puis appuie sur MP3. Garde l’onglet ouvert pendant la préparation et l’export ; sur téléphone, évite de verrouiller l’écran. Le fichier reprend le texte et les passages sélectionnés, avec le nettoyage appliqué."
    ],
    [
      "Enregistrer ou partager un cours",
      "Ouvre le menu ⋯ en haut à droite : MES COURS enregistre le texte, les réglages et ta position sur cet appareil. PARTAGER crée un lien valable 7 jours ; la personne qui l’ouvre reçoit le texte et les réglages, puis prépare l’audio sur son appareil. La bibliothèque accepte 20 cours et jusqu’à 200 Mo d’audio préparé ; elle ne se synchronise pas entre tes appareils."
    ]
  ]
};

export const PUBLIC_PAGES = [HOME, ...PAGES, ...ARTICLES];
