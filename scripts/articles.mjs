// Contenu éditorial original ; les HTML et Markdown sont générés au build.
export const ARTICLES = [{
  kind: "article",
  slug: "ecouter-ses-cours",
  title: "Écouter ses cours PDF ou PowerPoint pour réviser : le guide",
  h1: "Comment écouter ses cours PDF ou PowerPoint pour réviser",
  navLabel: "Guide étudiant",
  description: "Un cours à réviser dans le train ou en marchant ? Prépare ton PDF ou PowerPoint, retire les répétitions et emporte le MP3. Exemple et captures à l’appui.",
  published: "2026-10-29",
  updated: "2026-11-26",
  intro: "Tu as un cours de vingt pages à revoir et un trajet devant toi. Avec speechsynthe.si, tu peux transformer le texte de ton PDF ou PowerPoint en audio, puis télécharger le MP3 pour l’écouter sans connexion. C’est gratuit et sans compte.",
  premise: "La radio lit le texte extrait : elle ne le résume pas et ne le reformule pas. Une définition reste une définition, une longue liste reste une longue liste. C’est utile si tu veux retrouver le contenu du cours, mais l’audio peut durer longtemps. Les schémas, les tableaux et les formules demandent encore de regarder le document.",
  related: [
    { href: "/powerpoint-en-mp3/", label: "Convertir un PowerPoint en MP3", text: "ce que la radio lit dans un fichier .pptx, et ce qu’elle laisse de côté." },
    { href: "/pdf-en-audio/", label: "Lire un PDF à voix haute", text: "pour un cours en PDF, avec le choix des pages et la lecture des pages scannées." },
    { href: "/pdf-voix-haute-telephone/", label: "Lire un PDF à voix haute sur son téléphone", text: "choisir les pages du doigt et préparer le MP3 avant de partir." },
    { href: "/temps-lecture-voix-haute/", label: "Combien de temps dure l’écoute d’un cours ?", text: "nos mesures avec les deux voix, et une table de 1 000 à 10 000 mots." },
    { href: "/cours-en-podcast/", label: "Transformer un cours en audio", text: "podcast résumé par une IA ou cours lu mot pour mot : ce qui change, et comment faire un MP3 par chapitre." },
    { href: "/texte-anglais-voix-haute/", label: "Lire un texte en anglais à voix haute", text: "quand la radio prend une voix anglaise, et que faire d’un cours moitié français, moitié anglais." },
    { href: "/outil-lecture-dyslexie/", label: "Dyslexie : écouter ses cours au lieu de les déchiffrer", text: "le mot lu surligné, la vitesse, et ce que la radio ne fait pas pour un lecteur dys." },
    { href: "/planning-blocus/", label: "Planning blocus", text: "un exemple sur trois semaines pour six cours : se tester au bureau, écouter dans les temps morts." },
    { href: "/reviser-veille-examen/", label: "Réviser la veille d’un examen", text: "ce qui vaut encore la peine d’être écouté la veille, et un MP3 prêt pour le trajet du matin." }
  ],
  sample: { href: "/assets/guides/cours-exemple-moyenne-mediane.pdf", label: "Télécharger le cours d’exemple (PDF, 2 pages)", description: "Un mini-cours original sur la moyenne et la médiane, créé pour ce guide. Aucun document d’étudiant n’est utilisé dans les captures." },
  sections: [
    {
      id: "preparer", title: "1. Pars d’un passage que tu veux vraiment revoir",
      paragraphs: [
        "Choisis un chapitre, quelques diapositives ou une synthèse. Pour un premier essai, un passage court te permet de vérifier le résultat avant de préparer tout un cours. Un [PowerPoint très visuel](/powerpoint-en-mp3/), avec trois mots et un graphique par diapositive, ne devient pas une explication orale complète : la radio n’invente pas ce qui manque.",
        "Ouvre la radio, clique sur IMPORTER ou glisse ton fichier dessus. Elle accepte les PDF et les PowerPoint au format .pptx. Si ton fichier est un ancien .ppt, enregistre-le en .pptx ou en PDF depuis ton logiciel de présentation."
      ]
    },
    {
      id: "verifier", title: "2. Relis ce que la radio va prononcer",
      paragraphs: [
        "Après l’import, le texte apparaît dans la radio. Ouvre le menu ⋯, puis RELIRE LE TEXTE pour le vérifier dans un écran plus grand. Si le PDF contient des [pages scannées](/pdf-scanne-a-voix-haute/), cet écran s’ouvre automatiquement. Vérifie quelques lignes : les phrases sont-elles dans le bon ordre ? Les nombres sont-ils corrects ? Tu peux corriger le texte directement, puis cliquer sur « Mettre dans la radio ».",
        "Si les colonnes se mélangent ou si du texte manque, ouvre « Texte en désordre ou incomplet ? ». Pour un PDF scanné, tu peux activer la reconnaissance du texte, en français ou en anglais, jusqu’à 50 pages par import. Elle s’exécute sur ton appareil, peut prendre plusieurs minutes et peut se tromper."
      ],
      figure: { src: "/assets/guides/relire-cours.jpg", width: 1100, height: 850, alt: "Le cours d’exemple dans l’écran sombre Relire avant d’écouter, avec le texte modifiable et le bouton Mettre dans la radio.", caption: "Le texte affiché ici est celui qui sera lu. Une vérification rapide évite d’écouter une colonne dans le mauvais ordre." }
    },
    {
      id: "nettoyer", title: "3. Enlève ce qui coupe le fil du cours",
      paragraphs: [
        "Un nom d’école ou une année scolaire répétés sur chaque page deviennent vite pénibles à entendre. Quand la radio repère ces répétitions, le bouton NETTOYER apparaît : un clic les retire, un second les remet. Les chapitres numérotés sont protégés.",
        "Avec un PDF au texte sélectionnable, PAGES permet aussi de choisir les passages à lire ou à sauter. Tu peux ainsi laisser de côté une page de garde ou un sommaire. L’objectif est de retirer le bruit autour du cours, sans perdre les titres qui t’aident à te repérer. Ton fichier d’origine reste intact."
      ]
    },
    {
      id: "ecouter", title: "4. Écoute un extrait avant de tout lancer",
      paragraphs: [
        "La langue est détectée à partir du texte : un cours en anglais peut être lu en anglais. Deux voix sont disponibles par langue. Choisis celle que tu préfères, commence à vitesse normale, puis appuie sur PARLE. Si un passage technique va trop vite, baisse la vitesse.",
        "Dans le cours d’exemple, écoute le calcul de la moyenne, puis fais une pause avant la réponse de l’exercice. Essaie de l’expliquer avec tes mots et vérifie ensuite dans le PDF. C’est une façon de te servir de l’audio pour réviser ; le laisser tourner ne permet pas, à lui seul, de vérifier que tu as compris.",
        "Tu peux revenir de 30 secondes, avancer dans la lecture ou reprendre après une pause. Pour retrouver le texte et ta position plus tard sur ce navigateur, ouvre le menu ⋯ puis MES COURS. Cette bibliothèque reste sur ton appareil : elle ne se synchronise pas avec ton téléphone."
      ],
      figure: { src: "/assets/guides/radio-cours.jpg", width: 1100, height: 850, alt: "La radio orange avec le cours Moyenne et médiane importé, les réglages de voix et de vitesse, le bouton PARLE et l’export MP3.", caption: "Une fois le texte prêt, choisis ta voix et ta vitesse. Le menu ⋯ regroupe les actions pour conserver ou partager le cours." }
    },
    {
      id: "emporter", title: "5. Prépare le MP3 avant de partir",
      paragraphs: [
        "Clique sur MP3 pour générer le fichier à emporter. La radio doit fabriquer l’audio : ce n’est pas seulement le téléchargement d’un fichier déjà prêt. Le premier chargement du moteur vocal et la préparation d’un long cours peuvent prendre du temps.",
        "Garde l’onglet ouvert jusqu’à la fin. Sur téléphone, évite de verrouiller l’écran pendant cette préparation. Pour un trajet, prépare le fichier à l’avance, puis ouvre-le dans ton lecteur audio habituel : le MP3 téléchargé fonctionne sans connexion.",
        "Les réglages de voix et de vitesse choisis sont utilisés pour l’export. Les outils de la radio, comme NETTOYER ou le choix des passages, servent à préparer le contenu avant l’export ; ils ne modifient pas un MP3 déjà téléchargé."
      ]
    },
    {
      id: "limites", title: "Quand garder le cours sous les yeux ?",
      paragraphs: [
        "Pour une liste de notions, un texte de droit ou une explication rédigée, essaie l’écoute et juge si elle te convient. Pour un schéma, une formule ou un tableau, garde le document à portée de main : entendre des nombres sans leur disposition peut faire perdre le sens.",
        "Les documents sont traités dans ton navigateur. Si tu choisis PARTAGER, une copie chiffrée du texte et des réglages est envoyée pour créer un lien valable sept jours. Toute personne qui possède ce lien peut ouvrir le cours : utilise-le uniquement pour du contenu que tu peux partager. Si tu choisis MP3 RAPIDE pour un long cours, le texte est envoyé à Microsoft Azure pour fabriquer le MP3 ; sinon, le MP3 est préparé sur ton appareil."
      ]
    }
  ]
}, {
  kind: "article",
  slug: "powerpoint-en-mp3",
  title: "Convertir un PowerPoint en MP3 pour réviser ses cours",
  h1: "Comment convertir un PowerPoint de cours en MP3",
  navLabel: "PowerPoint en MP3",
  description: "Transforme les diapos de ton cours PowerPoint (.pptx) en MP3 à écouter hors ligne, une diapo par chapitre. Ce que la voix lit, ce qu’elle laisse de côté.",
  published: "2026-10-31",
  updated: "2026-11-13",
  intro: "Ton prof a déposé son cours en PowerPoint et tu voudrais le réviser dans le bus ou en marchant. Avec speechsynthe.si, tu importes le fichier .pptx, la radio lit le texte de tes diapos et tu télécharges le MP3. C’est gratuit, sans compte, et ta présentation est lue sur ton appareil.",
  premise: "Un diaporama n’est pas un cours rédigé. La radio lit le texte écrit sur les diapos, mot pour mot : elle n’explique pas un schéma, ne lit pas les notes du présentateur et ne complète pas une puce de trois mots. Ce guide montre ce que tu vas vraiment entendre, pour que tu saches avant l’export si ton PowerPoint s’y prête.",
  related: [
    { href: "/ecouter-ses-cours/", label: "Écouter ses cours pour réviser", text: "la méthode pas à pas, avec un petit cours d’exemple en PDF à télécharger." },
    { href: "/pdf-en-audio/", label: "Lire un PDF à voix haute", text: "pour un cours en PDF, avec le choix des pages et la lecture des pages scannées." },
    { href: "/pdf-voix-haute-telephone/", label: "Lire un PDF à voix haute sur son téléphone", text: "choisir les pages du doigt et préparer le MP3 avant de partir." },
    { href: "/cours-en-podcast/", label: "Transformer un cours en audio", text: "podcast résumé par une IA ou cours lu mot pour mot : ce qui change pour réviser." }
  ],
  sections: [
    {
      id: "ce-qui-est-lu", title: "Ce que la radio lit dans un fichier .pptx",
      paragraphs: [
        "La présentation est ouverte directement dans ton navigateur : elle est décompressée et lue sur ton appareil, sans être envoyée à un serveur. Chaque diapo qui contient du texte devient un chapitre, numéroté comme dans ta présentation. Tu passes ensuite d’une diapo à l’autre avec le sélecteur de chapitres, au lieu de chercher dans une longue piste audio.",
        "Le titre de la diapo est lu en premier, sur sa propre ligne, avec un court silence avant et après : tu entends où commence chaque partie. Viennent ensuite les zones de texte et les puces, puis les tableaux, lus ligne par ligne, les cellules d’une même ligne à la suite.",
        "Les zones réservées au numéro de diapo, à la date et au pied de page, celles que PowerPoint remplit avec « En-tête et pied de page », ne sont pas lues. Les diapos masquées non plus : elles sont sautées, et la numérotation des chapitres garde leur place. Une diapo sans texte n’a pas de chapitre."
      ]
    },
    {
      id: "ce-qui-manque", title: "Ce qu’elle ne lit pas : notes, images et graphiques",
      paragraphs: [
        "Les notes du présentateur ne sont pas lues. Si ton prof a mis ses explications dans les notes, sous les diapos, l’audio ne contiendra que les titres et les puces. Ouvre ton fichier et regarde où se trouve le texte avant de compter sur l’écoute.",
        "Les images, les graphiques et les SmartArt ne sont ni lus ni décrits. Le texte contenu dans une image, comme la capture d’une page de manuel, n’est pas reconnu : dans la radio, la reconnaissance de texte ne fonctionne que pour les PDF scannés. Un schéma fait de flèches reste muet, sauf si ses étiquettes sont écrites dans des formes ou des zones de texte.",
        "La radio ne résume pas et ne reformule pas. Un diaporama de mots-clés donne un audio de mots-clés : utile pour te remettre en tête un plan que tu connais déjà, moins pour découvrir une matière. Pour un cours plein de formules ou de courbes, garde les diapos sous les yeux et réserve l’écoute aux définitions et aux passages rédigés."
      ]
    },
    {
      id: "ordre", title: "L’ordre de lecture n’est pas toujours celui de l’écran",
      paragraphs: [
        "Sur une diapo, la radio suit l’ordre dans lequel les éléments sont empilés dans le fichier, de l’arrière-plan vers le premier plan, et non leur position à l’écran. Le titre passe d’abord, puis les zones de texte dans cet ordre, puis les tableaux en dernier. Un encadré ajouté après coup en haut de la diapo peut donc être lu après le texte du bas.",
        "Si l’ordre te gêne sur une diapo importante, tu peux le changer dans PowerPoint avec « Mettre au premier plan » ou « Mettre à l’arrière-plan », ou corriger le texte dans la radio (étape 3). Pour une diapo chargée, le plus sûr reste d’écouter les premières secondes de son chapitre."
      ]
    },
    {
      id: "importer", title: "1. Importe ton fichier .pptx",
      paragraphs: [
        "Ouvre la radio, clique sur IMPORTER ou glisse le fichier dessus. La radio accepte le format .pptx. Si ta présentation vient de Google Slides ou de Keynote, télécharge-la ou exporte-la d’abord en .pptx.",
        "Un ancien fichier .ppt est refusé avec le message « ENREGISTRE-LE EN .PPTX » : ouvre-le dans ton logiciel de présentation et enregistre-le au bon format. Une présentation protégée par un mot de passe doit être déverrouillée avant l’import. Les limites sont larges pour un cours : 100 Mo par fichier, 5 000 diapos et 2 millions de caractères.",
        "Après l’import, ouvre le sélecteur de chapitres : tu dois y retrouver tes diapos, une par ligne, avec leur titre. Le choix des passages avec PAGES n’existe que pour les PDF. Pour sauter des diapos d’un PowerPoint, masque-les dans ton logiciel avant l’import."
      ]
    },
    {
      id: "nettoyer", title: "2. Retire le pied de page répété avec NETTOYER",
      paragraphs: [
        "Beaucoup de cours ont le nom de l’école, de la matière ou de l’année tapé dans une simple zone de texte, sur chaque diapo. Ce texte-là est lu, à chaque fois. Quand la radio repère une ligne qui revient au début ou à la fin d’au moins la moitié des diapos, le bouton NETTOYER apparaît. Un clic retire ces répétitions, un second les remet. Ton fichier d’origine n’est pas modifié.",
        "Nous avons fait l’essai avec un petit cours fictif sur la photosynthèse : six diapos, dont une masquée, et un pied de page tapé à la main sur les cinq autres. NETTOYER l’a retiré partout, sauf sur la diapo qui contient un tableau : comme les tableaux sont lus en dernier, la ligne n’y était plus en fin de diapo. Après le nettoyage, jette un œil au texte, surtout autour des tableaux."
      ],
      figure: { src: "/assets/guides/radio-powerpoint.jpg", width: 1100, height: 850, alt: "La radio orange avec le diaporama photosynthese.pptx importé : le texte des premières diapos à l’écran, le chapitre 1 sélectionné et le bouton NETTOYÉ activé.", caption: "Le cours d’exemple après un clic sur NETTOYER : la radio indique « 1 répétition retirée », et le sélecteur de chapitres suit les diapos." }
    },
    {
      id: "corriger", title: "3. Corrige le texte seulement si c’est utile",
      paragraphs: [
        "Ouvre le menu ⋯, puis RELIRE LE TEXTE. Tu peux y corriger un nombre mal écrit, supprimer une ligne inutile ou remettre deux phrases dans le bon ordre, puis cliquer sur « Mettre dans la radio ».",
        "Dès que tu modifies le texte, la radio ne sait plus où commence chaque diapo : les chapitres par diapo sont remplacés par un découpage automatique, et le bouton NETTOYER disparaît. Fais donc le nettoyage d’abord et garde les corrections pour ce qui gêne vraiment l’écoute. Si tu ouvres cet écran sans rien changer, tes chapitres restent en place."
      ]
    },
    {
      id: "exporter", title: "4. Choisis la voix, puis télécharge le MP3",
      paragraphs: [
        "La langue est détectée à partir du texte : un cours en anglais est lu par une voix anglaise. Deux voix sont proposées par langue. La vitesse va de 0,7× à 1,5× : commence à vitesse normale, accélère pour une révision rapide ou ralentis pour un passage dense. Appuie sur PARLE pour écouter le premier chapitre avant de tout exporter.",
        "Clique ensuite sur MP3. La radio fabrique l’audio sur ton appareil, avec la voix et la vitesse choisies et le texte tel qu’il est à l’écran, nettoyage compris. Pour un long cours, cela peut prendre du temps : garde l’onglet ouvert et, sur téléphone, évite de verrouiller l’écran. Le fichier téléchargé s’écoute ensuite sans connexion, dans ton lecteur audio habituel.",
        "Pour retrouver le cours plus tard sur le même navigateur, ouvre le menu ⋯, puis MES COURS. Cette bibliothèque reste sur ton appareil : elle ne se synchronise pas avec ton téléphone."
      ]
    },
    {
      id: "pdf-ou-pptx", title: "PowerPoint ou PDF : quel fichier importer ?",
      paragraphs: [
        "Si tu as les deux versions d’un même cours, le .pptx donne directement un chapitre par diapo, avec son titre : c’est pratique pour naviguer pendant l’écoute. Le PDF permet en plus de choisir les passages à lire avec PAGES et de reconnaître le texte des pages scannées.",
        "Dans les deux cas, l’audio sert mieux la révision si tu l’écoutes par petits morceaux : un chapitre, une pause, puis ce que tu as retenu, dit avec tes mots. Le guide pour écouter ses cours détaille cette méthode, avec un exemple."
      ]
    }
  ]
}, {
  kind: "article",
  slug: "pdf-voix-haute-telephone",
  title: "Lire un PDF à voix haute sur son téléphone, sans app",
  h1: "Comment lire un PDF à voix haute sur son téléphone",
  navLabel: "PDF sur téléphone",
  description: "Ton cours PDF lu à voix haute sur ton téléphone, sans installer d’application : choisis les pages du doigt, écoute, puis garde le MP3 pour le trajet.",
  published: "2026-11-02",
  updated: "2026-11-10",
  intro: "Ton cours est un PDF sur ton téléphone et tu préférerais l’écouter plutôt que de le relire sur un petit écran. Pas besoin d’installer une application : speechsynthe.si s’ouvre dans le navigateur. Tu importes le PDF, la radio le lit à voix haute, et tu peux télécharger le MP3. C’est gratuit et sans compte.",
  premise: "La radio lit le texte du PDF tel qu’il est écrit : elle ne le résume pas, ne décrit pas les images et n’explique pas un schéma. Sur un téléphone, deux choses demandent un peu d’organisation : choisir les pages du bout du doigt, et préparer l’audio avant de ranger le téléphone dans ta poche. Ce guide montre comment faire, étape par étape.",
  related: [
    { href: "/pdf-en-audio/", label: "PDF en audio", text: "le mode d’emploi complet de la radio pour les PDF, avec les questions fréquentes." },
    { href: "/ecouter-ses-cours/", label: "Écouter ses cours pour réviser", text: "la méthode pour réviser avec l’audio, et un petit cours d’exemple à télécharger." },
    { href: "/powerpoint-en-mp3/", label: "Convertir un PowerPoint en MP3", text: "si ton cours est un diaporama .pptx plutôt qu’un PDF." },
    { href: "/pdf-scanne-a-voix-haute/", label: "PDF scanné à voix haute", text: "le détail de la reconnaissance du texte, et les erreurs à corriger avant d’écouter." }
  ],
  sections: [
    {
      id: "ouvrir", title: "1. Ouvre ton PDF depuis le téléphone",
      paragraphs: [
        "Va sur speechsynthe.si dans le navigateur de ton téléphone et appuie sur IMPORTER. Ton téléphone ouvre son propre sélecteur de fichiers : choisis le PDF là où il est rangé. La radio accepte aussi les PowerPoint au format .pptx. Le PDF est ouvert et son texte extrait sur ton appareil ; il n’est pas envoyé à un serveur pour produire la voix.",
        "Les limites sont larges : 100 Mo par fichier et 5 000 pages. Sur un téléphone, commence quand même par un chapitre ou quelques pages. Préparer l’audio demande du calcul, et un long cours prend du temps, surtout sur un téléphone. Un premier essai court te dit vite si la voix et le rythme te conviennent.",
        "Pas de cours sous la main ? La touche EXEMPLE, à côté d’IMPORTER, charge un mini-cours de deux pages sur la moyenne et la médiane, puis lance la lecture. Si tu comptes revenir souvent, ajoute le site à ton écran d’accueil depuis le menu de ton navigateur : il s’ouvrira alors comme une application, sans rien installer depuis un magasin d’applications."
      ]
    },
    {
      id: "pages", title: "2. Choisis les pages à écouter, du bout du doigt",
      paragraphs: [
        "Après l’import, le début du texte s’affiche dans l’écran de la radio. Si ton PDF a un texte sélectionnable, la touche PAGES ouvre le cours page par page. Choisis « À lire » ou « À sauter », touche le premier mot du passage, puis le dernier : tout ce qui se trouve entre les deux est surligné. La gomme retire un surlignage de la même façon.",
        "Sur un écran tactile, faire glisser le doigt fait défiler les pages et ne surligne rien. Tu peux donc parcourir tout le cours sans marquer un passage par erreur. Si tu ne marques rien, tout le texte est lu. Tu peux surligner seulement le chapitre de demain avec « À lire », ou garder tout le cours et passer la page de garde et la bibliographie en « À sauter ». Appuie ensuite sur « Revenir à la radio ».",
        "Si le nom de l’école ou du cours revient en haut ou en bas de chaque page, la radio le repère et affiche le bouton NETTOYER. Un clic retire ces répétitions, un second les remet. Sur le cours d’exemple, l’écran indique alors « 1 RÉPÉTITION RETIRÉE ». Ton fichier d’origine n’est jamais modifié."
      ],
      figure: { src: "/assets/guides/radio-telephone.jpg", width: 780, height: 1400, narrow: true, alt: "La radio orange sur un écran de téléphone : le cours d’exemple Moyenne et médiane importé, le premier chapitre à l’écran, les touches PAGES et NETTOYÉ, puis IMPORTER, EXEMPLE et EFFACE.", caption: "Le cours d’exemple sur un écran de téléphone, après un clic sur NETTOYER. Les touches PARLE et MP3 sont juste en dessous." }
    },
    {
      id: "scan", title: "3. Si ton PDF est fait de photos ou de pages scannées",
      paragraphs: [
        "Un PDF fait de photos de pages ou d’un polycopié passé au scanner n’a souvent aucun texte sélectionnable. Dans ce cas, l’écran de relecture s’ouvre tout seul après l’import. Ouvre « Texte en désordre ou incomplet ? », coche « Lire aussi les pages scannées », choisis le français ou l’anglais, puis appuie sur « Relire le PDF ».",
        "La reconnaissance du texte se fait sur ton téléphone, jusqu’à 50 pages par import. Elle peut prendre plusieurs minutes et se tromper, en particulier sur les nombres et les mots rares. Relis le résultat avant de l’écouter, corrige ce qui gêne, puis valide avec « Mettre dans la radio »."
      ]
    },
    {
      id: "voix", title: "4. Règle la voix, puis écoute un premier passage",
      paragraphs: [
        "Les commandes de la radio sont sous l’écran, avec PARLE et MP3 tout en bas. La langue est détectée dans le texte : un cours en anglais est lu par une voix anglaise, sans traduction. Il y a deux voix par langue, en français et en anglais. Le bouton rotatif change de voix et le curseur VITESSE règle le débit de 0,7× à 1,5×.",
        "Appuie sur PARLE. La première fois, la radio télécharge la voix sur ton téléphone : l’écran affiche « CHARGEMENT VOIX » avec un pourcentage. Ensuite, la voix reste dans le cache de ton navigateur. Si ton forfait mobile est limité, fais ce premier essai en wifi.",
        "Pendant l’écoute, les touches de 30 secondes te font reculer ou avancer, et la liste des chapitres, en bas de l’écran, t’emmène directement à une partie du cours. PARLE devient PAUSE, puis REPRENDRE."
      ]
    },
    {
      id: "ecran", title: "5. Le point à connaître : garde l’écran allumé",
      paragraphs: [
        "Dans le navigateur, la radio fabrique l’audio sur ton téléphone, au fur et à mesure. Garde donc l’onglet ouvert et évite de verrouiller l’écran pendant la préparation. Si tu passes à une autre application ou si l’écran se met en veille, la lecture et la préparation peuvent s’interrompre, selon ton téléphone et ton navigateur.",
        "Pour écouter avec le téléphone en poche, la bonne méthode est donc le MP3, décrit à l’étape suivante. Une fois téléchargé, c’est un fichier audio comme un autre, que tu écoutes dans ton lecteur habituel.",
        "Pour reprendre un cours plus tard, ouvre le menu ⋯, puis MES COURS, et appuie sur « Enregistrer ce cours ». Ta position est gardée quand tu quittes l’onglet, et ce cours revient à l’écran la prochaine fois que tu ouvres la radio. Cette bibliothèque reste sur ton téléphone : elle ne se synchronise pas avec ton ordinateur."
      ]
    },
    {
      id: "mp3", title: "6. Télécharge le MP3 avant de partir",
      paragraphs: [
        "Appuie sur MP3. La radio fabrique le fichier sur ton téléphone, avec la voix et la vitesse choisies, les passages retenus dans PAGES et le nettoyage. L’avancement s’affiche à l’écran en pourcentage. Le fichier porte le nom de la voix, par exemple speechsynthe-si-jessica.mp3, et arrive dans les téléchargements de ton navigateur.",
        "Pour un cours de plusieurs chapitres, lance l’export avant de quitter le wifi, écran allumé, et si possible téléphone branché. Une fois le MP3 téléchargé, il s’écoute sans connexion : dans le train, en marchant ou à la salle de sport.",
        "Tu peux aussi préparer le MP3 sur ordinateur, où corriger un long texte est plus confortable, puis copier le fichier sur ton téléphone comme n’importe quel fichier audio."
      ]
    },
    {
      id: "limites", title: "Quand le téléphone n’est pas le bon outil",
      paragraphs: [
        "Un tableau, une page à plusieurs colonnes ou une formule passent mal à l’oral : l’ordre de lecture peut être faux, et entendre des nombres sans leur disposition fait vite perdre le sens. Rien ne décrit une image ou un schéma. Pour ces passages, garde le PDF sous les yeux, ou marque-les « À sauter » et revois-les à part.",
        "L’écoute sert surtout aux passages rédigés : définitions, explications, textes à connaître. Écoute un chapitre, mets en pause et redis l’essentiel avec tes mots : c’est plus utile que de laisser tourner l’audio pendant une heure. Le guide pour écouter ses cours détaille cette méthode.",
        "Tes documents restent sur ton appareil. Si tu appuies sur PARTAGER, une copie chiffrée du texte et des réglages est envoyée pour créer un lien valable sept jours ; toute personne qui a ce lien peut ouvrir le cours. Réserve-le à un contenu que tu as le droit de partager. Si tu choisis MP3 RAPIDE pour un long cours, le texte est envoyé à Microsoft Azure pour fabriquer le MP3 ; sinon, le MP3 est préparé sur ton appareil."
      ]
    }
  ]
}, {
  kind: "article",
  slug: "pdf-scanne-a-voix-haute",
  title: "PDF scanné à voix haute : faire reconnaître le texte",
  h1: "Comment faire lire à voix haute un PDF scanné",
  navLabel: "PDF scanné",
  description: "Polycopié passé au scanner ou photos de pages : fais reconnaître le texte sur ton appareil, corrige-le, puis écoute ton cours ou garde le MP3.",
  published: "2026-11-04",
  updated: "2026-11-04",
  intro: "Ton cours est un polycopié passé au scanner, ou une série de photos de pages réunies en PDF. Tu l’ouvres pour l’écouter et rien ne se passe : il n’y a pas de texte, seulement des images. Avec speechsynthe.si, tu peux faire reconnaître ce texte dans ton navigateur, le relire, puis l’écouter ou le télécharger en MP3. C’est gratuit et sans compte.",
  premise: "La reconnaissance du texte, qu’on appelle aussi OCR, transforme l’image d’une page en lettres. Elle se trompe parfois, surtout sur les nombres et les mots rares : la radio te montre donc le résultat avant de le lire. Pour ce guide, nous avons fabriqué un petit cours de biologie de trois pages, uniquement en images, et suivi le parcours sur un écran de téléphone. Les messages cités sont ceux qui s’affichent à l’écran.",
  related: [
    { href: "/pdf-en-audio/", label: "PDF en audio", text: "le mode d’emploi complet de la radio pour les PDF, avec les questions fréquentes." },
    { href: "/pdf-voix-haute-telephone/", label: "Lire un PDF à voix haute sur son téléphone", text: "choisir les pages du doigt et préparer le MP3 avant de partir." },
    { href: "/ecouter-ses-cours/", label: "Écouter ses cours pour réviser", text: "la méthode pour réviser avec l’audio, et un petit cours d’exemple à télécharger." }
  ],
  sections: [
    {
      id: "pourquoi", title: "Pourquoi un PDF scanné ne se lit pas tout seul",
      paragraphs: [
        "Un PDF créé depuis un traitement de texte contient du texte : tu peux le sélectionner, le copier, et la radio le lit directement. Un PDF sorti d’un scanner ou d’une application photo ne contient souvent qu’une image par page. Pour l’ordinateur, c’est une photo, pas des mots. Le test est simple : ouvre le PDF et essaie de sélectionner une phrase. Si rien ne se surligne, c’est un scan.",
        "La radio fait ce test pour toi, page par page : une page qui contient une image et presque aucun texte est considérée comme scannée. Un même PDF peut mélanger les deux, par exemple un cours imprimé avec quelques pages photocopiées au milieu. Les pages qui ont du texte sont lues normalement ; seules les pages scannées passent par la reconnaissance."
      ]
    },
    {
      id: "importer", title: "1. Importe le PDF : l’écran de relecture s’ouvre seul",
      paragraphs: [
        "Ouvre speechsynthe.si, sur ordinateur ou sur téléphone, et appuie sur IMPORTER, puis choisis ton PDF. Dès qu’il contient au moins une page scannée, la radio ouvre l’écran « Relire avant d’écouter » au lieu de lancer la lecture.",
        "Si tout le PDF est scanné, la zone de texte est vide et le bouton « Mettre dans la radio » reste grisé : il n’y a encore rien à lire. Si seules quelques pages sont scannées, le texte des autres pages est déjà là, mais celui des pages scannées manque. Dans les deux cas, ne valide pas tout de suite et passe à l’étape suivante. « Annuler » referme l’écran sans toucher à ce qui était déjà dans la radio."
      ]
    },
    {
      id: "reconnaitre", title: "2. Lance la reconnaissance du texte",
      paragraphs: [
        "En bas de l’écran, appuie sur « Texte en désordre ou incomplet ? » : les réglages s’ouvrent. Coche « Lire aussi les pages scannées (50 maximum) », puis choisis la « Langue des scans », Français ou Anglais. Appuie enfin sur « Relire le PDF ».",
        "La radio affiche « Lecture du PDF en cours… », puis « Reconnaissance de la page 1/3 sur cet appareil… », et ainsi de suite jusqu’à la dernière page. « Annuler » arrête l’opération et referme l’écran. À la fin, le message devient « Nouveau texte prêt. Vérifie surtout les noms, les nombres et les tableaux. » et le texte reconnu remplit la zone.",
        "Tout se passe sur ton appareil : ton PDF n’est envoyé à aucun serveur. La première fois, la radio télécharge le moteur de reconnaissance et le modèle de la langue choisie ; ils restent ensuite dans le cache du navigateur. La durée dépend du nombre de pages, de leur netteté et de ton appareil. Sur notre cours de trois pages nettes, quelques secondes ont suffi sur un ordinateur récent. Pour un long polycopié sur un téléphone, compte plusieurs minutes, garde l’écran allumé et, si ton forfait mobile est limité, fais le premier essai en wifi."
      ],
      figure: { src: "/assets/guides/relecture-scan.jpg", width: 780, height: 1688, narrow: true, alt: "L’écran sombre Relire avant d’écouter sur un téléphone : le texte reconnu du cours d’essai en haut, puis la case Lire aussi les pages scannées cochée, la langue Français et le bouton Relire le PDF.", caption: "Le cours d’essai juste après la reconnaissance. Les réglages occupent le bas de l’écran : un nouvel appui sur « Texte en désordre ou incomplet ? » les referme." }
    },
    {
      id: "corriger", title: "3. Relis et corrige le texte reconnu",
      paragraphs: [
        "Les réglages restent ouverts après la reconnaissance et cachent une partie du texte. Appuie de nouveau sur « Texte en désordre ou incomplet ? » pour les refermer : la zone de texte reprend toute la place, et tu peux corriger directement, comme dans un traitement de texte.",
        "Sur notre cours d’essai, les phrases et les accents sont bien passés, « photosynthèse » et « thylakoïdes » compris, tout comme « 12,5 % » et « 48 plants ». En revanche, « Groupe A » est devenu « Groupe À », « 1 190 cm2 » est devenu « 1190 cm2 », et « Groupe D : 1 107 cm2 » a été coupé en deux lignes, « Groupe » puis « D :1107 cm2 ». À l’oral, « Groupe À » s’entend « groupe à », et un chiffre faux ne se remarque pas en écoutant. Relis donc d’abord les nombres, les noms propres et les tableaux.",
        "Retire aussi ce qui revient sur chaque page. NETTOYER n’est pas proposé après une reconnaissance : sur l’essai, la ligne « Cours de biologie — page 1 sur 3 » était lue à la fin de chaque page, avec son numéro. Supprime ces lignes à la main, comme les suites de signes sans sens que la reconnaissance ajoute parfois ; lors d’un de nos essais, « ° PA) 2 » est apparu juste avant un titre.",
        "Garde les titres seuls sur leur ligne : la radio marque une courte pause autour d’eux. Sur l’essai, les trois titres « Chapitre … » sont devenus les trois chapitres du sélecteur. Les lignes coupées par la largeur de la page sont recollées : une ligne qui continue en minuscule est rattachée à la précédente, pour que la voix ne s’arrête pas au milieu d’une phrase. Quand le texte te convient, appuie sur « Mettre dans la radio »."
      ]
    },
    {
      id: "ecouter", title: "4. Écoute, puis télécharge le MP3",
      paragraphs: [
        "Le texte reconnu est maintenant dans la radio, sous le nom de ton fichier. Il se lit comme n’importe quel cours : la langue de la voix est détectée dans le texte, tu choisis l’une des deux voix, tu règles la vitesse de 0,7× à 1,5×, puis tu appuies sur PARLE. Le sélecteur de chapitres t’emmène directement à une partie.",
        "Pour écouter sans connexion, appuie sur MP3 : la radio fabrique le fichier sur ton appareil, avec la voix et la vitesse choisies, puis le télécharge. Garde l’onglet ouvert pendant la préparation. Pour ne pas refaire la reconnaissance plus tard, ouvre le menu ⋯, puis MES COURS, et appuie sur « Enregistrer ce cours » : le texte corrigé reste sur ce navigateur.",
        "Après une reconnaissance, PAGES, qui sert à surligner les passages à lire dans un PDF au texte sélectionnable, n’est pas proposé. Pour sauter une partie, supprime-la dans l’écran de relecture, que tu rouvres avec le menu ⋯ puis RELIRE LE TEXTE, ou importe seulement les pages utiles."
      ]
    },
    {
      id: "long", title: "Un long polycopié : la limite des 50 pages",
      paragraphs: [
        "La reconnaissance traite au plus 50 pages scannées par import. Au-delà, les pages scannées suivantes ne sont pas lues, et l’écran le signale par un message qui commence par « Document limité ». Les pages qui contiennent déjà du texte ne comptent pas dans ces 50.",
        "Pour un syllabus de 120 pages scannées, découpe-le en parties de 50 pages au plus : la plupart des lecteurs PDF savent enregistrer ou imprimer une sélection de pages au format PDF. Importe ensuite chaque partie, corrige-la, puis enregistre-la dans MES COURS. Chaque import remplace le texte de la radio, mais la bibliothèque garde jusqu’à 20 cours sur ton appareil.",
        "Commencer par un seul chapitre a un autre avantage : tu vois tout de suite si la qualité du scan suffit, avant d’y passer une soirée."
      ]
    },
    {
      id: "limites", title: "Ce que la reconnaissance ne sait pas faire",
      paragraphs: [
        "Elle lit le texte imprimé, en français ou en anglais. Elle n’est pas faite pour l’écriture à la main : des notes manuscrites donnent peu de texte utilisable, ou un texte faux. Une page photographiée de travers, floue ou à moitié dans l’ombre donne aussi beaucoup d’erreurs. Si tu scannes toi-même, pose la page bien à plat, sous une bonne lumière, et cadre-la en entier.",
        "Les images, les schémas et les graphiques ne sont ni lus ni décrits. Un tableau scanné devient du texte à plat, et son ordre de lecture peut être faux : garde le document sous les yeux pour ces passages. Le réglage « Ordre de lecture » vaut pour les pages qui ont déjà du texte ; sur une page scannée, c’est la reconnaissance qui décide de l’ordre, alors vérifie les pages à deux colonnes.",
        "Enfin, la reconnaissance ne fonctionne que sur les PDF. Si ton PowerPoint est fait de captures d’écran, exporte-le d’abord en PDF depuis ton logiciel de présentation, puis importe ce PDF."
      ]
    }
  ]
}, {
  kind: "article",
  slug: "temps-lecture-voix-haute",
  title: "Temps de lecture à voix haute par une voix de synthèse",
  h1: "Combien de temps dure l’écoute d’un cours lu par une voix de synthèse ?",
  navLabel: "Durée d’écoute",
  description: "Mesuré sur un cours de 669 mots : 188 mots par minute avec la voix Jessica, 175 avec Tom. Durées de 1 000 à 10 000 mots et effet de la vitesse.",
  published: "2026-11-09",
  updated: "2026-11-23",
  tocTitle: "Dans cette page",
  intro: "Avant de transformer un cours en audio, une question revient : combien de temps va durer l’écoute ? Nous avons mesuré la réponse avec les deux voix de synthèse françaises de speechsynthe.si, sur un texte de cours écrit pour l’occasion. Cette page donne les chiffres obtenus, la méthode, et une table pour estimer la durée de ton propre cours.",
  premise: "Ces chiffres valent pour des voix de synthèse, pas pour une personne qui lit à voix haute : une voix humaine a son propre rythme, qui change d’un lecteur à l’autre. Ils valent aussi pour nos textes et notre appareil. Un cours rempli de nombres ou de listes ne se lit pas au même rythme qu’un texte rédigé, et nous le montrons plus bas.",
  related: [
    { href: "/ecouter-ses-cours/", label: "Écouter ses cours pour réviser", text: "la méthode pour réviser avec l’audio, et un petit cours d’exemple à télécharger." },
    { href: "/pdf-en-audio/", label: "PDF en audio", text: "le mode d’emploi complet de la radio pour les PDF, avec le choix des pages." },
    { href: "/powerpoint-en-mp3/", label: "Convertir un PowerPoint en MP3", text: "ce que la radio lit dans un diaporama .pptx, et ce qu’elle laisse de côté." },
    { href: "/pdf-voix-haute-telephone/", label: "Lire un PDF à voix haute sur son téléphone", text: "préparer le MP3 avant de partir, sans installer d’application." },
    { href: "/planning-blocus/", label: "Planning blocus", text: "un exemple sur trois semaines pour six cours : se tester au bureau, écouter dans les temps morts." }
  ],
  sample: { href: "/assets/guides/texte-mesure-duree.txt", label: "Télécharger le texte mesuré (TXT, 669 mots)", description: "Le texte de cours écrit pour cette mesure, sur la mémoire et les révisions. Colle-le dans la radio pour refaire le test sur ton appareil et comparer la durée affichée." },
  sections: [
    {
      id: "reponse", title: "La réponse courte",
      paragraphs: [
        "À vitesse normale (1,0×), la voix Jessica de speechsynthe.si lit un cours rédigé en français à environ 188 mots par minute, et la voix Tom à environ 175 mots par minute.",
        "Un texte de cours de 669 mots donne 3 min 34 s d’audio avec Jessica et 3 min 49 s avec Tom. À ce rythme, 1 000 mots représentent un peu plus de 5 minutes d’écoute, et 5 000 mots entre 27 et 29 minutes.",
        "Un exercice plein de nombres se lit plus lentement : 144 mots par minute avec Jessica et 133 avec Tom, soit environ un quart de mots en moins par minute que le texte rédigé.",
        "Le curseur de vitesse ne divise pas la durée autant que son chiffre le laisse penser : à 1,5×, l’écoute dure environ 26 % de moins avec Jessica et 29 % de moins avec Tom, et non un tiers de moins."
      ]
    },
    {
      id: "methode", title: "Comment nous avons mesuré",
      paragraphs: [
        "Nous avons écrit deux textes originaux. Le premier est un cours rédigé de 669 mots sur la mémoire et les révisions, en neuf paragraphes, sans titre ni liste. Le second est un exercice corrigé de statistique de 258 mots, avec une série de notes, une moyenne, une médiane et une étendue. Les deux sont publiés en fichiers texte : speechsynthe.si/assets/guides/texte-mesure-duree.txt et speechsynthe.si/assets/guides/texte-mesure-duree-chiffres.txt.",
        "Chaque texte a été lu par la radio dans Google Chrome, sur un Mac, avec le même moteur que celui du site en ligne le 9 novembre 2026. Nous avons mesuré la durée exacte de l’audio produit, celui qui est placé dans le MP3 quand tu appuies sur MP3. Pour le vérifier, un des enregistrements a été exporté en MP3 : sa durée ne différait de celle de l’audio que de 0,08 seconde.",
        "Les mots sont comptés comme dans un traitement de texte : une suite de caractères entre deux espaces compte pour un mot, à condition de contenir une lettre ou un chiffre. « L’encodage » et « 13,5 » comptent donc chacun pour un mot, et un point-virgule isolé ne compte pas.",
        "Le cours de 669 mots a été lu deux fois à vitesse normale avec chaque voix. Les deux durées obtenues diffèrent de 1,5 seconde avec Jessica et de 0,3 seconde avec Tom : la synthèse n’est pas tout à fait identique d’une fois à l’autre, mais l’écart reste inférieur à 1 %. Les autres vitesses n’ont été mesurées qu’une fois."
      ]
    },
    {
      id: "vitesse-normale", title: "À vitesse normale : 188 et 175 mots par minute",
      paragraphs: [
        "Jessica lit plus vite que Tom : sur le même cours, son audio est plus court d’environ 15 secondes. Aucune des deux voix n’est meilleure dans l’absolu ; si tu as du mal à suivre l’une, essaie l’autre avant de toucher à la vitesse.",
        "Les durées ci-dessous sont celles qui ont été mesurées, sans calcul. Le débit est le nombre de mots du texte divisé par la durée de l’audio."
      ],
      table: {
        caption: "Durées mesurées le 9 novembre 2026 (moyenne des deux passages à 1,0× pour le cours rédigé)",
        head: ["Texte et voix", "Vitesse", "Durée de l’audio", "Mots par minute"],
        rows: [
          ["Cours rédigé (669 mots), Jessica", "1,0×", "3 min 34 s", "188"],
          ["Cours rédigé (669 mots), Tom", "1,0×", "3 min 49 s", "175"],
          ["Exercice chiffré (258 mots), Jessica", "1,0×", "1 min 47 s", "144"],
          ["Exercice chiffré (258 mots), Tom", "1,0×", "1 min 56 s", "133"]
        ]
      }
    },
    {
      id: "ton-cours", title: "Combien de minutes pour ton cours ?",
      paragraphs: [
        "Le nombre de pages ne suffit pas pour prévoir la durée : une diapositive peut contenir dix mots, une page de syllabus en contenir plusieurs centaines. Notre cours d’exemple de deux pages, celui du guide pour écouter ses cours, compte environ 270 mots, soit à peine une minute et demie d’écoute. Mieux vaut partir du nombre de mots.",
        "Pour le connaître, ouvre ton cours dans un traitement de texte : Word l’affiche dans la barre du bas, et Google Docs dans le menu Outils, puis Nombre de mots. Pour un PDF, copie une page représentative dans l’un de ces logiciels, compte ses mots, puis multiplie par le nombre de pages.",
        "La table ci-dessous applique les débits mesurés sur le cours rédigé. Ce sont des calculs, pas des mesures : compte un peu plus si ton cours contient beaucoup de nombres, de formules ou de listes."
      ],
      table: {
        caption: "Durée d’écoute calculée à partir des débits mesurés (arrondie à la minute)",
        head: ["Longueur du cours", "Jessica 1,0×", "Tom 1,0×", "Jessica 1,5×", "Tom 1,5×"],
        rows: [
          ["1 000 mots", "5 min", "6 min", "4 min", "4 min"],
          ["3 000 mots", "16 min", "17 min", "12 min", "12 min"],
          ["5 000 mots", "27 min", "29 min", "20 min", "20 min"],
          ["10 000 mots", "53 min", "57 min", "40 min", "41 min"]
        ]
      }
    },
    {
      id: "chiffres", title: "Les nombres ralentissent l’écoute",
      paragraphs: [
        "Sur l’exercice de statistique, le débit tombe à 144 mots par minute avec Jessica et à 133 avec Tom. La raison tient à l’écart entre l’écrit et l’oral : « 145,5 » compte pour un seul mot à l’écrit, mais il en faut quatre pour le dire à voix haute : « cent quarante-cinq virgule cinq ». Les nombres prennent donc plus de temps que leur place sur la page.",
        "Pour un cours de statistique, de gestion ou de physique, compte environ un tiers de temps en plus que dans la table précédente. C’est aussi le genre de passage où l’écoute seule montre ses limites : entendre une suite de notes ne permet pas de voir le tableau. Garde le document sous les yeux pour ces parties, ou écoute-les à une vitesse plus basse."
      ]
    },
    {
      id: "curseur", title: "Le curseur de vitesse : 1,5× ne divise pas le temps par 1,5",
      paragraphs: [
        "Le curseur VITESSE de la radio va de 0,7× à 1,5×, par pas de 0,1. Sur le cours rédigé, voici ce que nous avons mesuré. Avec Jessica : 4 min 37 s à 0,7× (145 mots par minute), 3 min 12 s à 1,2× (209 mots par minute) et 2 min 39 s à 1,5× (253 mots par minute). Avec Tom : 5 min 16 s à 0,7× (127 mots par minute), 3 min 17 s à 1,2× (204 mots par minute) et 2 min 43 s à 1,5× (247 mots par minute).",
        "Passer de 1,0× à 1,5× fait donc gagner environ un quart du temps d’écoute, pas un tiers. À 0,7×, l’audio dure 30 % de plus avec Jessica et 38 % de plus avec Tom. À vitesse rapide, les deux voix se rapprochent : 4 secondes d’écart seulement à 1,5×, contre 15 à vitesse normale.",
        "Si tu découvres un cours, commence à 1,0×. Une vitesse plus haute convient mieux pour repasser un chapitre que tu connais déjà. Les réglages de voix et de vitesse choisis au moment d’appuyer sur MP3 sont ceux du fichier téléchargé : pour changer de vitesse après coup, il faut refaire l’export, ou utiliser la vitesse de lecture de ton lecteur audio s’il en propose une."
      ]
    },
    {
      id: "estimation", title: "La durée affichée par la radio",
      paragraphs: [
        "Pendant la lecture, la radio affiche la durée totale, précédée d’un « ~ » tant que tout l’audio n’est pas prêt. Au tout début, avant le premier passage, elle ne connaît que la longueur du texte et compte environ 14 caractères par seconde. Pour notre cours rédigé de 4 024 caractères, cela donne une première estimation de 4 min 47 s, plus longue que la durée réelle, 3 min 34 s avec Jessica et 3 min 49 s avec Tom.",
        "Dès que les premiers passages sont prêts, la radio recalcule la durée à partir de l’audio déjà produit. Dans notre essai avec Jessica, sur un ordinateur, l’affichage est passé de « ~4:47 » à « ~3:44 » dès le premier passage, a oscillé quelques secondes autour de 3:40, puis s’est fixé sur « 3:34 », sans « ~ », une fois tout l’audio prêt, en moins de 25 secondes. Quand le « ~ » disparaît, la durée affichée est exacte. Si tu veux savoir combien de temps prendra ton cours, attends donc quelques secondes après avoir appuyé sur PARLE."
      ]
    },
    {
      id: "limites", title: "Ce que ces chiffres ne disent pas",
      paragraphs: [
        "Ils reposent sur deux textes, une machine et une seule date. Un autre cours, avec plus de titres, de listes ou de mots anglais, peut donner un débit un peu différent ; les titres, par exemple, sont entourés d’une courte pause. La durée de l’audio ne devrait guère changer d’un appareil à l’autre, puisque le moteur est le même, mais nous ne l’avons mesurée que sur un Mac. Le temps de préparation, lui, dépend beaucoup de l’appareil : sur un téléphone, fabriquer le MP3 d’un long cours prend plus de temps que sur un ordinateur.",
        "Ils ne disent rien de ce que tu retiens. Une heure d’écoute n’équivaut pas à une heure d’étude : l’audio permet de repasser la matière, mais pour vérifier que tu sais, il faut encore essayer de la retrouver sans support. Les deux textes de la mesure sont publiés pour que chacun puisse refaire le test et comparer."
      ]
    }
  ]
}, {
  kind: "article",
  slug: "cours-en-podcast",
  title: "Transformer un cours en audio : podcast IA ou cours lu ?",
  h1: "Transformer un cours en audio : deux façons très différentes",
  navLabel: "Cours en podcast",
  description: "Transformer un cours en audio : un podcast IA qui résume, ou ton cours lu mot pour mot, gratuitement, sans compte, avec un MP3 par chapitre à emporter.",
  published: "2026-11-13",
  updated: "2026-12-22",
  tocTitle: "Dans cette page",
  intro: "Tu voudrais transformer ton cours en audio et le réviser en l’écoutant, comme un podcast, dans le train ou en marchant. En cherchant comment le transformer, tu tombes surtout sur des outils d’intelligence artificielle qui fabriquent une émission à deux voix à partir de ton PDF. C’est une possibilité. Il en existe une autre : faire lire ton cours tel qu’il est écrit, et l’emporter en MP3. Ce guide explique la différence, puis montre comment faire la seconde avec speechsynthe.si, gratuitement et sans compte.",
  premise: "Les deux approches ne donnent pas le même fichier et ne servent pas au même moment de l’étude. Un podcast généré par une IA raconte ton cours avec ses propres mots. Une voix de synthèse qui lit ton cours n’ajoute et ne retire rien. Aucune n’est meilleure dans l’absolu : tout dépend de ce que tu dois savoir le jour de l’examen.",
  related: [
    { href: "/ecouter-ses-cours/", label: "Écouter ses cours pour réviser", text: "la méthode pas à pas, avec un petit cours d’exemple en PDF à télécharger." },
    { href: "/powerpoint-en-mp3/", label: "Convertir un PowerPoint en MP3", text: "ce que la radio lit dans un diaporama .pptx, et ce qu’elle laisse de côté." },
    { href: "/temps-lecture-voix-haute/", label: "Combien de temps dure l’écoute d’un cours ?", text: "nos mesures : environ 5 minutes d’écoute pour 1 000 mots." },
    { href: "/pdf-voix-haute-telephone/", label: "Lire un PDF à voix haute sur son téléphone", text: "choisir les pages du doigt et préparer le MP3 avant de partir." }
  ],
  sections: [
    {
      id: "deux-choses", title: "« Podcast de cours » : deux choses sous le même nom",
      paragraphs: [
        "Le premier type, c’est le podcast généré. Tu donnes ton cours à un outil d’intelligence artificielle, il le lit, en tire l’essentiel et produit une discussion entre deux voix, comme une émission de radio. NotebookLM, de Google, est le plus connu ; beaucoup d’autres outils proposent la même idée.",
        "Le second type, c’est le cours lu. Une voix de synthèse prononce le texte de ton PDF ou de ton PowerPoint, du premier au dernier mot, dans l’ordre. Il n’y a pas d’animateur, pas de musique, pas de reformulation : c’est ton cours, à l’oral. C’est ce que fait speechsynthe.si.",
        "La différence compte parce qu’elle change ce que tu entends. Avec le premier, tu écoutes ce qu’une IA a retenu de ton cours. Avec le second, tu écoutes ton cours."
      ]
    },
    {
      id: "podcast-genere", title: "Ce que fait un podcast généré par une IA",
      paragraphs: [
        "D’après la page d’aide de NotebookLM consultée le 13 novembre 2026, ses « aperçus audio » sont par défaut une conversation entre deux animateurs IA à partir des sources que tu ajoutes. D’autres formats existent : un « Briefing » plus court, présenté par une seule voix, une « Critique » et un « Débat ». Tu peux régler la longueur et télécharger le fichier audio. Il faut un compte Google, et ton cours est envoyé chez Google pour être analysé.",
        "Google prévient lui-même que ces aperçus audio sont générés par IA et peuvent contenir des inexactitudes. C’est logique : pour résumer, l’outil choisit ce qui lui semble important, reformule et relie les idées entre elles. Il peut laisser de côté le détail que ton professeur juge essentiel, ou dire une chose un peu différente de ton syllabus sans que tu t’en rendes compte à l’oreille.",
        "Ce format a de vrais atouts. Une discussion vivante est agréable à écouter, et une vue d’ensemble aide à entrer dans une matière que tu ne connais pas encore. Pour un premier contact avec un chapitre, ou pour te remettre en tête le plan général, il peut très bien convenir."
      ]
    },
    {
      id: "cours-lu", title: "Pourquoi écouter ton cours mot pour mot",
      paragraphs: [
        "À l’examen, on te demande souvent ce qui est écrit dans ton cours, et pas une version approchée : une définition précise, les étapes d’un raisonnement dans le bon ordre, les conditions d’un article de loi, une liste à connaître en entier. Pour ces contenus-là, un résumé ne suffit pas. Il faut réentendre les mots exacts.",
        "C’est le rôle du cours lu. La radio de speechsynthe.si ne résume pas et ne reformule pas : une définition reste une définition, une liste de sept éléments reste une liste de sept éléments. Ce que tu entends est exactement ce que tu reliras dans ton PDF. Si une phrase te paraît étrange, c’est qu’elle l’est dans le cours, pas dans l’audio.",
        "L’inconvénient est la durée. Un cours lu en entier dure plus longtemps qu’un résumé : dans nos mesures, la voix Jessica lit environ 188 mots par minute, soit un peu plus de 5 minutes d’écoute pour 1 000 mots. Un chapitre de 3 000 mots donne donc un épisode d’environ un quart d’heure. C’est pour cela que le découpage en épisodes, plus bas, est utile."
      ]
    },
    {
      id: "comparer", title: "Les deux formats côte à côte",
      paragraphs: [
        "Le tableau résume ce qui distingue les deux approches. La colonne de gauche s’appuie sur la page d’aide de NotebookLM ; d’autres générateurs de podcast peuvent fonctionner un peu autrement."
      ],
      table: {
        caption: "Podcast généré par une IA et cours lu par une voix de synthèse",
        head: ["Critère", "Podcast généré (exemple : NotebookLM)", "Cours lu (speechsynthe.si)"],
        rows: [
          ["Ce que tu entends", "Une discussion qui résume et reformule ton cours", "Le texte de ton cours, dans l’ordre, sans ajout"],
          ["Voix", "Deux animateurs par défaut, une seule pour le Briefing", "Une voix, au choix parmi deux par langue (français, anglais)"],
          ["Exactitude", "Peut contenir des inexactitudes, selon Google", "Les mots de ton document ; vérifie seulement l’extraction du texte"],
          ["Durée", "Réglable, plus courte que le cours", "Celle du texte : environ 5 minutes pour 1 000 mots"],
          ["Compte et envoi", "Compte Google ; le cours est envoyé chez Google", "Sans compte ; le texte est lu sur ton appareil"],
          ["Usage conseillé", "Découvrir une matière, avoir une vue d’ensemble", "Mémoriser le contenu exact avant l’examen"]
        ]
      }
    },
    {
      id: "preparer", title: "1. Prépare le cours à transformer",
      paragraphs: [
        "Ouvre speechsynthe.si et appuie sur IMPORTER. La radio accepte les PDF et les PowerPoint au format .pptx. Un ancien fichier .ppt est refusé avec le message « ENREGISTRE-LE EN .PPTX ». Un document Word est refusé avec « CHOISIS UN PDF OU UN PPTX » : enregistre-le d’abord en PDF depuis ton traitement de texte.",
        "Ensuite, retire ce qui gâcherait l’écoute. Si le nom de l’école ou du cours revient sur chaque page, le bouton NETTOYER apparaît et retire ces répétitions en un clic. Avec un PDF, PAGES te permet de marquer la page de garde, le sommaire ou la bibliographie « À sauter ». Si ton PDF est scanné, la radio peut en reconnaître le texte, jusqu’à 50 pages par import ; relis-le avant d’écouter, car la reconnaissance se trompe parfois sur les nombres.",
        "Pour un diaporama, chaque diapo devient un chapitre, avec son titre. Les notes du présentateur ne sont pas lues : si ton professeur a mis ses explications dans les notes, l’audio ne contiendra que les puces des diapos."
      ]
    },
    {
      id: "episodes", title: "2. Découpe-le en épisodes",
      paragraphs: [
        "Un fichier de deux heures est difficile à utiliser. Comme pour un vrai podcast, mieux vaut des épisodes courts : un chapitre par fichier, de 10 à 20 minutes. Tu sais ainsi où tu en es, et tu peux réécouter seulement la partie qui te pose problème.",
        "Avec un PDF au texte sélectionnable, ouvre PAGES, choisis « À lire », puis clique ou touche le premier mot du chapitre et le dernier : seul ce passage sera lu et mis dans le MP3. Reviens à la radio, exporte, puis recommence avec le chapitre suivant. Avec un PowerPoint, masque dans ton logiciel les diapos que tu ne veux pas dans l’épisode avant l’import, ou découpe ton fichier en plusieurs parties.",
        "Chaque MP3 téléchargé porte le nom de la voix, par exemple speechsynthe-si-jessica.mp3. Renomme-le tout de suite, par exemple « Droit civil 03 - Les contrats.mp3 » : tu retrouveras tes épisodes dans l’ordre, sans confondre deux fichiers qui portent le même nom."
      ]
    },
    {
      id: "mp3", title: "3. Choisis la voix et fabrique le MP3",
      paragraphs: [
        "La langue est détectée dans le texte : un cours en anglais est lu par une voix anglaise. Il y a deux voix par langue. Appuie sur PARLE pour écouter le début, puis règle la vitesse entre 0,7× et 1,5×. Pour une matière que tu découvres, reste à 1,0× ; pour repasser un chapitre déjà connu, une vitesse plus haute fait gagner environ un quart du temps à 1,5×.",
        "Appuie ensuite sur MP3. Par défaut, la radio fabrique l’audio sur ton appareil : garde l’onglet ouvert et, sur téléphone, l’écran allumé jusqu’à la fin. Pour un long chapitre, la radio peut te proposer MP3 RAPIDE, qui prépare le fichier en quelques secondes avec une voix proche. Dans ce cas, ton texte est envoyé à Microsoft Azure pour fabriquer l’audio. C’est à toi de choisir, à chaque export ; « Sur mon appareil » garde le texte chez toi.",
        "Le fichier obtenu est un MP3 ordinaire. Il s’écoute sans connexion, dans le lecteur audio de ton téléphone ou de ton ordinateur."
      ]
    },
    {
      id: "ecouter", title: "4. Écoute-le comme un épisode, pas comme un fond sonore",
      paragraphs: [
        "Un cours lu ne remplace pas l’étude. Laisser tourner l’audio pendant une heure donne l’impression de travailler, mais ne prouve pas que tu as retenu. Écoute un épisode, mets en pause, puis redis l’essentiel avec tes mots, sans regarder. Vérifie ensuite dans ton cours ce que tu as oublié.",
        "Certains passages ne gagnent rien à l’oral. Un tableau, un schéma ou une formule perdent leur sens sans leur disposition : la radio ne décrit pas les images, et une suite de nombres s’écoute mal. Marque ces pages « À sauter » et revois-les sur papier.",
        "Rien n’empêche de combiner les deux formats. Un podcast généré peut t’aider à entrer dans un chapitre la première semaine, et ton cours lu à le fixer mot pour mot avant l’examen. Garde simplement en tête que seul le second contient exactement ce que ton professeur a écrit."
      ]
    }
  ]
}, {
  kind: "article",
  slug: "texte-anglais-voix-haute",
  title: "Lire un texte en anglais à voix haute pour réviser",
  h1: "Faire lire un texte en anglais à voix haute : voix anglaise ou française ?",
  navLabel: "Texte en anglais",
  description: "Un texte ou un cours en anglais à écouter ? Quand la radio prend une voix anglaise, pourquoi une phrase seule reste en français, et le cas du cours mixte.",
  published: "2026-11-19",
  updated: "2026-11-19",
  tocTitle: "Dans cette page",
  intro: "Tu as un article en anglais à préparer, un chapitre de ton syllabus rédigé en anglais ou un texte à lire pour ton cours de langue. Tu voudrais l’entendre lu à voix haute, avec une prononciation anglaise et pas un anglais prononcé à la française. Avec speechsynthe.si, c’est gratuit et sans compte : tu colles le texte, et la radio choisit seule une voix anglaise. Ce guide explique quand elle le fait, et les cas où elle reste en français.",
  premise: "La radio lit, elle ne traduit pas : un texte anglais est lu en anglais, mot pour mot. Elle choisit une seule langue pour tout le texte, d’après les petits mots qu’elle y trouve. Ce choix marche très bien pour un texte entièrement anglais. Il demande un peu d’attention pour une phrase isolée ou pour un cours qui mélange le français et l’anglais.",
  related: [
    { href: "/ecouter-ses-cours/", label: "Écouter ses cours pour réviser", text: "la méthode pas à pas, du PDF ou du PowerPoint jusqu’au MP3." },
    { href: "/pdf-scanne-a-voix-haute/", label: "PDF scanné à voix haute", text: "lancer la reconnaissance du texte, en français ou en anglais, et la relire." },
    { href: "/temps-lecture-voix-haute/", label: "Combien de temps dure l’écoute d’un cours ?", text: "nos mesures avec les deux voix françaises, et une table de 1 000 à 10 000 mots." },
    { href: "/pdf-en-audio/", label: "Lire un PDF à voix haute", text: "importer un PDF, choisir les pages et exporter le MP3." }
  ],
  sections: [
    {
      id: "coller", title: "1. Colle ton texte : la voix anglaise se choisit seule",
      paragraphs: [
        "Ouvre speechsynthe.si et colle ton texte anglais dans la radio. Dans la ligne d’état, sous l’écran, tu lis alors « VOIX : JESSICA · EN · VITESSE 1.0× ». Le « · EN » veut dire que la radio a reconnu l’anglais et qu’elle lira avec une voix anglaise. Il n’y a rien à régler et aucune langue à choisir dans un menu.",
        "Le bouton de voix garde ses deux positions, JESSICA et TOM. Avec un texte anglais, elles correspondent à deux voix anglaises : une voix féminine et une voix masculine, toutes les deux à l’accent américain. Il n’y a pas de voix britannique. Si tu prépares un oral où l’accent britannique compte, garde-le en tête.",
        "Appuie sur PARLE. La première fois, la radio télécharge la voix anglaise, puis elle commence à lire. Pendant la lecture, le mot prononcé est surligné dans le texte, ce qui aide à suivre l’orthographe en même temps que le son."
      ]
    },
    {
      id: "seuil", title: "2. Pourquoi une phrase seule reste parfois en français",
      paragraphs: [
        "Pour décider, la radio compte les petits mots les plus fréquents de chaque langue : the, and, of, to, is, you… d’un côté, le, la, de, et, est… de l’autre. Elle prend une voix anglaise quand elle trouve au moins trois de ces mots anglais, et une fois et demie plus de mots anglais que de mots français. Sinon, elle reste en français. Seuls les 20 000 premiers caractères du texte comptent.",
        "Sur un paragraphe entier, la règle ne pose aucun problème : un texte anglais contient des dizaines de ces petits mots. Sur une phrase courte, en revanche, il peut en manquer. Voici ce que donne la règle sur quelques phrases, vérifié avec le code de la radio le 19 novembre 2026.",
        "Si le « · EN » n’apparaît pas alors que ton texte est en anglais, ajoute la phrase suivante, ou colle le paragraphe entier : la radio bascule d’elle-même dès qu’elle a assez d’indices. Le statut se met à jour pendant que tu tapes, avant même d’appuyer sur PARLE."
      ],
      table: {
        caption: "Langue choisie par la radio pour quelques phrases anglaises",
        head: ["Phrase collée seule", "Voix choisie", "Pourquoi"],
        rows: [
          ["This is a test.", "Française", "Deux petits mots anglais seulement (this, is)"],
          ["Hello, how are you?", "Française", "Deux seulement (are, you)"],
          ["I do not understand this exercise.", "Française", "Deux seulement (not, this)"],
          ["The cat is on the table.", "Anglaise", "Trois (the, is, the) ; « on » ne compte pas, il existe dans les deux langues"],
          ["Read the text and answer the questions below.", "Anglaise", "Trois (the, and, the)"],
          ["Summarise the chapter in your own words.", "Anglaise", "Trois (the, in, your)"]
        ]
      }
    },
    {
      id: "cours-mixte", title: "3. Un cours moitié français, moitié anglais",
      paragraphs: [
        "C’est le cas le plus courant à l’université : un cours en français qui cite des définitions en anglais, ou un syllabus anglais avec des consignes en français. La radio ne change pas de voix en cours de route. Elle choisit une seule langue pour tout le texte, celle qui domine.",
        "Si le français domine, tout est lu par la voix française, y compris les passages anglais, qui sont alors prononcés à la française. Si l’anglais domine, c’est l’inverse : la voix anglaise lit aussi les phrases françaises, avec son accent. Dans nos essais, deux phrases françaises suivies de deux phrases anglaises plus longues ont suffi à faire basculer tout le texte en anglais.",
        "La solution est de séparer les langues. Pour écouter le passage anglais, colle-le seul dans la radio. Pour un PDF importé, ouvre le menu ⋯, puis RELIRE LE TEXTE : tu peux y supprimer la partie française avant d’écouter, ou faire deux écoutes, une par langue. Ton fichier d’origine n’est pas modifié."
      ]
    },
    {
      id: "fichiers", title: "4. PDF, PowerPoint et pages scannées en anglais",
      paragraphs: [
        "Un PDF dont le texte est sélectionnable et un PowerPoint au format .pptx passent par la même règle qu’un texte collé : la radio extrait le texte, puis choisit la langue d’après les mots trouvés. Un article scientifique en anglais est donc lu par une voix anglaise dès l’import.",
        "Un PDF scanné demande une étape de plus. La reconnaissance du texte n’est pas lancée seule : dans l’écran « Relire avant d’écouter », ouvre « Texte en désordre ou incomplet ? », coche « Lire aussi les pages scannées (50 maximum) », choisis « Anglais » dans « Langue des scans », puis appuie sur « Relire le PDF ». La langue proposée par défaut est le français : si tu l’oublies, la reconnaissance d’un texte anglais sera moins bonne.",
        "La reconnaissance se fait sur ton appareil et peut se tromper, surtout sur les noms propres et les nombres. Relis le texte avant de le mettre dans la radio. Le guide sur les PDF scannés détaille chaque message affiché."
      ]
    },
    {
      id: "reviser", title: "5. S’en servir pour réviser un cours d’anglais",
      paragraphs: [
        "Entendre un texte pendant que tu le lis aide à repérer comment se prononcent les mots que tu connais seulement à l’écrit. Commence à une vitesse plus basse : le curseur de vitesse va de 0,7× à 1,5×. À 0,7×, chaque mot est plus facile à distinguer ; une fois le texte familier, remonte à 1,0×.",
        "Pour un texte à présenter à l’oral, une méthode simple consiste à écouter une phrase, mettre en pause, la redire à voix haute, puis comparer. Le bouton « ↶ 30 s » permet de réentendre un passage. Pour réécouter dans le train, appuie sur MP3 : le fichier garde la voix et la vitesse choisies et s’écoute sans connexion.",
        "Pour un long texte, la radio peut proposer MP3 RAPIDE, qui prépare le fichier en quelques secondes avec une voix anglaise de Microsoft Azure. Dans ce cas, ton texte est envoyé à Azure pour fabriquer l’audio. Si tu choisis « Sur mon appareil », le MP3 est préparé dans ton navigateur et le texte ne quitte pas ton appareil."
      ]
    },
    {
      id: "limites", title: "Ce que la radio ne fait pas",
      paragraphs: [
        "Elle ne traduit pas : si tu as besoin du sens d’un passage, il faut un dictionnaire ou un traducteur à côté. Elle ne corrige pas ta prononciation et ne t’écoute pas parler. Elle ne change pas de voix d’un paragraphe à l’autre entre le français et l’anglais.",
        "Une voix de synthèse peut aussi mal prononcer un nom propre, un sigle ou un mot très technique. Pour un mot dont la prononciation compte à l’examen, vérifie-le dans un dictionnaire qui donne la prononciation. La radio sert surtout à entendre un texte entier de façon régulière, autant de fois que tu veux."
      ]
    }
  ]
}, {
  kind: "article",
  slug: "outil-lecture-dyslexie",
  title: "Outil de lecture dyslexie : ton cours lu à voix haute",
  h1: "Dyslexie : un outil gratuit pour écouter ses cours au lieu de les déchiffrer",
  navLabel: "Dyslexie",
  description: "Dyslexique ? speechsynthe.si lit ton PDF ou PowerPoint à voix haute et surligne le mot lu, de 0,7× à 1,5×, avec export MP3. Et ce qu’il ne fait pas.",
  published: "2026-11-21",
  updated: "2026-11-30",
  tocTitle: "Dans cette page",
  intro: "Tu es dyslexique, tu es dans le supérieur, et ton cours tient en quatre-vingts pages de PDF. Le lire, c’est déchiffrer ligne après ligne et arriver au bout fatigué, sans être sûr d’avoir tout compris. speechsynthe.si lit ce PDF ou ce PowerPoint à voix haute, gratuitement et sans compte. La radio a été créée par un étudiant dys pour réviser en écoutant. Cette page dit ce qu’elle fait pour un lecteur dys, et surtout ce qu’elle ne fait pas.",
  premise: "La radio n’est pas un logiciel de compensation complet. Elle ne change pas la police de ton document, ne colore pas les syllabes et ne résume rien. Elle fait une seule chose : elle lit le texte de ton cours, mot pour mot, et surligne à l’écran le mot qu’elle prononce. Si c’est ce dont tu as besoin pour avancer dans un syllabus, elle peut t’aider. Si tu as surtout besoin d’un affichage adapté, il te faudra un autre outil à côté.",
  related: [
    { href: "/pdf-en-audio/", label: "Lire un PDF à voix haute", text: "importer un PDF, choisir les pages, retirer les en-têtes et exporter le MP3." },
    { href: "/pdf-scanne-a-voix-haute/", label: "PDF scanné à voix haute", text: "faire reconnaître le texte d’un cours photocopié, et le relire avant d’écouter." },
    { href: "/pdf-voix-haute-telephone/", label: "Lire un PDF à voix haute sur son téléphone", text: "choisir les pages du doigt et préparer le MP3 avant de partir." },
    { href: "/temps-lecture-voix-haute/", label: "Combien de temps dure l’écoute d’un cours ?", text: "nos mesures avec les deux voix, et une table de 1 000 à 10 000 mots." },
    { href: "/ecouter-ses-cours/", label: "Écouter ses cours pour réviser", text: "la méthode pas à pas, du PDF ou du PowerPoint jusqu’au MP3." },
    { href: "/reviser-avec-un-tdah/", label: "Réviser avec un TDAH", text: "si ta difficulté est surtout de rester attentif : des blocs courts à écouter, puis un test." }
  ],
  sources: [
    { href: "https://www.ffdys.com/actualites/rentree-litteraire-2021-comment-rendre-la-lecture-accessible/", label: "FFDys, « Rentrée littéraire 2021 : comment rendre la lecture accessible ? »", text: "Corine Niget, 6 septembre 2021, propos de Laetitia Branciard, vice-présidente de la FFDys." },
    { href: "https://pubmed.ncbi.nlm.nih.gov/28112580/", label: "Wood, Moxley, Tighe et Wagner (2018)", text: "« Does Use of Text-to-Speech and Related Read-Aloud Tools Improve Reading Comprehension for Students With Reading Disabilities? A Meta-Analysis », Journal of Learning Disabilities." },
    { href: "https://pubmed.ncbi.nlm.nih.gov/31339391/", label: "Giannouli et Banou (2020)", text: "« The intelligibility and comprehension of synthetic versus natural speech in dyslexic students », Disability and Rehabilitation: Assistive Technology." },
    { href: "https://labua.univ-angers.fr/la-dyslexie-dans-le-contexte-universitaire/", label: "Lab’UA, Université d’Angers, « La dyslexie dans le contexte universitaire »", text: "page consultée le 21 novembre 2026." }
  ],
  sections: [
    {
      id: "pourquoi", title: "1. Écouter plutôt que déchiffrer : ce qu’on en sait",
      paragraphs: [
        "Pour beaucoup de lecteurs dys, le problème n’est pas de comprendre le cours, c’est d’y accéder. Le décodage des mots prend une part de l’attention qui manque ensuite pour le sens, et la fatigue arrive vite sur un long texte. La page de l’Université d’Angers consacrée à la dyslexie à l’université le résume ainsi : « Ainsi, un·e dys ne sera pas en situation de handicap à l’écoute d’un texte, mais le sera lors de la lecture. »",
        "Laetitia Branciard, vice-présidente de la Fédération française des dys, décrit un usage très concret, l’alternance : « Ils vont lire tout seul un moment, puis, quand ils sont fatigués, ils écouteront la voix. » Tu n’as pas à choisir entre lire et écouter pour tout le semestre : tu peux passer de l’un à l’autre selon ta fatigue et la matière.",
        "Côté recherche, une méta-analyse de 2018 (Wood et collègues) a regroupé des études sur la synthèse vocale chez des élèves et étudiants qui ont des difficultés de lecture. Elle trouve un effet moyen positif sur la compréhension (0,35) et conclut que ces outils « may assist » la compréhension, en demandant d’autres études. Les outils étudiés servent à écouter le texte en le suivant des yeux. Une étude de 2020 auprès de 43 étudiants dyslexiques grecs (Giannouli et Banou) nuance : les mots et les phrases isolés étaient mieux reconnus avec une voix humaine qu’avec une voix de synthèse, mais pour comprendre un texte entier, la différence n’était pas significative. Selon les auteurs, le contexte du texte aiderait à compenser."
      ]
    },
    {
      id: "surlignage", title: "2. Pendant l’écoute, le mot lu est surligné",
      paragraphs: [
        "Ouvre speechsynthe.si, glisse ton PDF ou ton PowerPoint (.pptx) sur la radio, puis appuie sur PARLE. Pendant la lecture, l’écran affiche le texte et surligne le mot prononcé : un rectangle vert clair, un mot à la fois. Quand le mot lu sort de l’écran, le texte saute pour le replacer au milieu. Tu peux donc suivre des yeux sans chercher où en est la voix.",
        "Le surlignage est calculé à partir de la longueur des mots, pas d’une analyse du son : il peut prendre un peu d’avance ou de retard, surtout autour des pauses et des sigles, puis se recale au morceau de texte suivant. En pause, le surlignage disparaît et l’écran repasse au texte complet ; REPRENDRE repart là où tu t’es arrêté.",
        "La vitesse se règle de 0,7× à 1,5×, par pas de 0,1. À 0,7×, la voix prononce plus lentement chaque mot ; ce n’est pas un enregistrement ralenti. Deux voix sont proposées par langue, Jessica et Tom en français : choisis celle que tu comprends le mieux. Dans nos mesures, Tom parle un peu plus lentement (175 mots par minute à 1,0×, contre 188 pour Jessica). Un texte en anglais est lu par une voix anglaise."
      ],
      figure: { src: "/assets/guides/radio-mot-surligne.jpg", width: 1000, height: 769, alt: "La radio orange pendant la lecture du cours d’exemple Moyenne et médiane : le mot « toutes » est surligné en vert clair dans la phrase « Pour la calculer, on additionne toutes les valeurs ».", caption: "Le cours d’exemple pendant la lecture, capturé dans un navigateur le 21 novembre 2026 : un seul mot est surligné, celui que la voix prononce." }
    },
    {
      id: "revenir", title: "3. Réentendre une phrase sans la chercher",
      paragraphs: [
        "Quand une phrase t’a échappé, la retrouver dans le texte est justement ce qui coûte. Plutôt que de relire, écris « phrase précédente » ou « reviens 3 phrases en arrière » dans COMMANDES, en bas de l’écran de la radio : la radio repart au début de la phrase demandée. « ↶ 30 s » et le menu des chapitres servent pour les retours plus longs."
      ]
    },
    {
      id: "limites", title: "4. Ce que la radio ne fait pas pour un lecteur dys",
      paragraphs: [
        "L’affichage n’est presque pas réglable. Le texte est écrit dans une police à points, d’allure rétro, en vert lumineux sur fond sombre, en 22 pixels sur ordinateur et 17 ou 18 sur téléphone. Tu ne peux changer ni la police, ni l’espacement des lettres, des mots ou des lignes, ni les couleurs. Seul le zoom du navigateur (Ctrl et +, ou écarter deux doigts sur téléphone) agrandit le texte, avec toute la radio. L’écran montre quelques lignes à la fois. Si une police adaptée ou un fort interlignage t’aident à lire, garde ton lecteur de PDF habituel ouvert à côté pour lire, et sers-toi de la radio pour la voix.",
        "Le surlignage porte sur un mot, jamais sur la ligne ou la phrase entière, et il n’y a pas de découpage en syllabes ni de couleurs alternées. La radio ne résume pas, ne simplifie pas les phrases et ne décrit pas les schémas, les images ni les formules. Elle n’est pas non plus un outil de dépistage ou de rééducation.",
        "Elle ne remplace ni un accompagnement ni des aménagements d’examen. Si tu n’en as pas encore, le service d’accompagnement des étudiants à besoins spécifiques de ton établissement est l’endroit où demander : temps supplémentaire, supports numériques, lecteur pendant l’examen selon les cas."
      ]
    },
    {
      id: "fichiers", title: "5. Ton cours : PDF, PowerPoint ou scan, et le MP3",
      paragraphs: [
        "La radio lit un PDF dont le texte est sélectionnable, un PowerPoint .pptx, et reconnaît aussi les pages scannées, jusqu’à 50 par import. Pour un PDF, PAGES permet de ne garder qu’un chapitre : moins de texte, c’est aussi moins de fatigue. Une reconnaissance de scan peut se tromper sur des mots et des nombres, et un lecteur dys les repère moins facilement à la relecture : en cas de doute sur une définition, vérifie-la dans le document d’origine.",
        "Le bouton MP3 enregistre le cours avec ta voix et ta vitesse, pour le réécouter sans écran. Attention : pour un long texte, l’option MP3 RAPIDE utilise d’autres voix, proches mais pas identiques, et envoie le texte à Microsoft Azure. Si la voix que tu comprends le mieux compte, choisis « Sur mon appareil ». Les guides sur le PDF et sur le téléphone détaillent ces étapes."
      ]
    },
    {
      id: "methode", title: "Quand l’écoute aide, et quand elle ne suffit pas",
      paragraphs: [
        "Nous te conseillons de suivre le texte des yeux la première fois que tu écoutes un chapitre : c’est l’usage pour lequel ces outils sont conçus, et le surlignage est là pour ça. Laisser tourner l’audio en faisant autre chose est utile pour repasser un chapitre que tu connais, mais rien ne montre que cela suffise pour apprendre une matière nouvelle.",
        "Garde le PDF sous les yeux pour les tableaux, les schémas et les formules : entendre une suite de nombres sans leur disposition fait souvent perdre le sens. Et pour vérifier que tu as retenu, mets en pause et redis la notion avec tes mots avant de reprendre. Pour savoir combien de temps prendra l’écoute d’un syllabus, compte un peu plus de 5 minutes pour 1 000 mots à vitesse normale, d’après nos mesures."
      ]
    }
  ]
}, {
  kind: "article",
  slug: "planning-blocus",
  title: "Planning blocus : l’exemple qui te rend 15 heures",
  h1: "Planning blocus : l’exemple qui te rend 15 heures",
  navLabel: "Planning blocus",
  description: "Un exemple de planning blocus sur 3 semaines pour 6 cours : quoi faire au bureau, quoi écouter dans le bus, et combien de temps prend chaque cours.",
  published: "2026-12-08",
  updated: "2026-12-21",
  tocTitle: "Dans cette page",
  intro: "Six cours. Trois semaines. Et chaque soir, la même pensée : « je n’aurai jamais le temps de tout relire ».",
  premise: "Tu as raison. Tu n’auras pas le temps. Mais le problème n’est pas ton planning. C’est ce que tu mets dedans.",
  related: [
    { href: "/reviser-partiels-une-semaine/", label: "Réviser ses partiels en 1 semaine", text: "la version courte : le plan J-7, et quoi faire s’il ne reste que 3 jours." },
    { href: "/reviser-veille-examen/", label: "Réviser la veille d’un examen", text: "ce qui vaut encore la peine d’être écouté la veille, et un MP3 prêt pour le trajet du matin." },
    { href: "/se-concentrer-pour-reviser/", label: "Comment se concentrer pour réviser", text: "des blocs à durée fixe, de vraies pauses et des nuits complètes pour tenir ces trois semaines." }
  ],
  sources: [
    { href: "https://doi.org/10.1177/1529100612453266", label: "Dunlosky, Rawson, Marsh, Nathan et Willingham (2013)", text: "« Improving Students’ Learning With Effective Learning Techniques », Psychological Science in the Public Interest." },
    { href: "https://doi.org/10.1111/j.1467-9280.2006.01693.x", label: "Roediger et Karpicke (2006)", text: "« Test-enhanced learning: taking memory tests improves long-term retention », Psychological Science." },
    { href: "https://doi.org/10.1037/0033-2909.132.3.354", label: "Cepeda, Pashler, Vul, Wixted et Rohrer (2006)", text: "« Distributed practice in verbal recall tasks: A review and quantitative synthesis », Psychological Bulletin." }
  ],
  sections: [
    {
      id: "pourquoi", title: "Pourquoi ton planning de blocus explose toujours en deuxième semaine",
      paragraphs: [
        "Tu fais un beau tableau le premier jour. Deux chapitres par jour, un cours par jour, une journée de marge. Puis la deuxième semaine arrive, tu as trois jours de retard, et tu te mets à relire en diagonale en espérant que ça rentre.",
        "Ce qui a mangé ton temps, ce n’est pas la paresse. C’est la relecture.",
        "Relire un syllabus, c’est l’activité qui prend le plus d’heures au bureau. Et c’est aussi celle qui rapporte le moins. Les chercheurs qui ont comparé dix techniques de révision (Dunlosky et son équipe, 2013) ont classé la relecture parmi les moins efficaces. Les deux qui marchent le mieux : te tester et étaler tes révisions sur plusieurs jours.",
        "Autrement dit : tu passes tes meilleures heures, assis à ton bureau, sur ce qui marche le moins."
      ]
    },
    {
      id: "deplacer", title: "Le vrai changement : sortir la relecture de ton bureau",
      paragraphs: [
        "Tu ne peux pas supprimer la relecture. Il faut bien revoir la matière au moins une fois. Mais tu peux la déplacer.",
        "Fais le compte de tes temps morts pendant le blocus : le trajet, les courses, la marche pour t’aérer, la vaisselle, la file à la cafét’. Même 45 minutes par jour, sur trois semaines, ça fait près de 16 heures.",
        "16 heures, c’est plus de trois relectures complètes de six cours de 12 000 mots, si tu les écoutes en accéléré au lieu de les lire.",
        "Et ton bureau ne sert plus qu’à ce qui marche vraiment : les questions, les exercices, la feuille blanche."
      ]
    },
    {
      id: "exemple", title: "L’exemple de planning (3 semaines, 6 cours)",
      paragraphs: [
        "À adapter à tes dates d’examen. Le principe ne change pas : à l’oreille, tu revois. Au bureau, tu te testes."
      ],
      table: {
        caption: "Planning blocus sur 3 semaines, pour 6 cours", wrap: true,
        head: ["Période", "Au bureau (matin et après-midi)", "En dehors (trajets, marche, pauses)"],
        rows: [
          ["Semaine 1", "Lis une fois chaque chapitre, fais tes fiches, note les questions probables", "Écoute les chapitres du jour à vitesse normale"],
          ["Semaine 2", "Teste-toi : anciens examens, questions du cours, feuille blanche. Note les chapitres où tu bloques", "Réécoute seulement les chapitres ratés, en accéléré (1,5×)"],
          ["Semaine 3", "Exercices, récitation, révision du premier examen en priorité", "Écoutes courtes et ciblées : une définition, une page, rien de plus"],
          ["Veille d’examen", "Feuille blanche sur tout le cours", "Un seul MP3 pour le trajet du matin"]
        ]
      },
      list: {
        intro: "Trois règles qui font marcher ce planning :",
        ordered: true,
        items: [
          "Après chaque écoute, deux minutes sans support. Coupe le son, redis à voix haute ce que tu viens d’entendre. C’est ce moment-là qui fait d’une écoute une vraie révision.",
          "Laisse quelques jours entre deux passages sur le même chapitre, plutôt que de le réécouter trois fois le même soir.",
          "En Belgique, les examens de janvier sont étalés. Refais le cycle pour chaque cours, en commençant par le premier examen."
        ]
      }
    },
    {
      id: "trier", title: "Quels cours écouter, et lesquels garder sur papier",
      paragraphs: [
        "Tout ne passe pas à l’oreille. Trie avant de commencer."
      ],
      list: {
        items: [
          "À écouter : les cours rédigés en phrases. Droit, histoire, socio, psycho, philo, la théorie d’un cours de gestion.",
          "Sur papier : formules, tableaux, schémas, diapos de trois mots.",
          "À faire : exercices, problèmes, cas pratiques. Les écouter ne t’apprendra pas à les résoudre."
        ]
      },
      outro: [
        "Un même cours peut se partager : écoute la théorie de stat, garde les exercices pour ton bureau."
      ]
    },
    {
      id: "duree", title: "Combien de temps prend l’écoute d’un cours ?",
      paragraphs: [
        "[On a mesuré](/temps-lecture-voix-haute/). À vitesse normale, la voix lit environ 188 mots par minute. En accéléré (1,5×), 253."
      ],
      table: {
        caption: "Durée d’écoute selon la taille du syllabus",
        head: ["Ton syllabus", "Vitesse normale", "En accéléré"],
        rows: [
          ["6 000 mots", "environ 32 min", "environ 24 min"],
          ["12 000 mots", "environ 1 h 04", "environ 47 min"],
          ["6 cours de 12 000 mots", "plus de 6 h", "environ 4 h 45"]
        ]
      },
      outro: [
        "Pour connaître le nombre de mots de ton cours, ouvre-le dans Word ou Google Docs : le compteur est en bas."
      ]
    },
    {
      id: "audio", title: "Transformer ton syllabus en audio, en 2 minutes",
      paragraphs: [
        "C’est exactement ce que fait [speechsynthe.si](/) : tu y déposes ton PDF ou ton PowerPoint, et une voix te le lit. Gratuit, sans compte, sans rien installer."
      ],
      list: {
        items: [
          "Tu ne gardes que les pages utiles. Dans un PDF, tu choisis les pages à lire, et tu sautes les tableaux et les schémas.",
          "Tu emportes ton cours sans connexion. Un MP3 par chapitre, sur ton téléphone, pour le bus ou le train.",
          "Tu reprends là où tu t’étais arrêté. Le site garde jusqu’à 20 cours avec ta position.",
          "Tu as raté une phrase ? Un bouton te ramène 30 secondes en arrière."
        ]
      },
      cta: "Écoute ton premier chapitre maintenant",
      outro: [
        "Commence par un seul chapitre ce soir. Si tu arrives à le redire après l’avoir écouté, tu viens de gagner ta première heure de blocus."
      ]
    }
  ],
  faq: [
    ["Écouter son cours, ça marche vraiment ?", "Écouter, c’est une relecture par l’oreille : ça ne vaut pas mieux qu’une relecture sur papier, et ça ne remplace pas le fait de te tester. Ce que ça change, c’est où tu relis. Tu récupères tes temps morts, et ton bureau reste libre pour ce qui marche le mieux."],
    ["Je peux écouter mes cours en dormant ?", "Non, ça ne fonctionne pas pour apprendre un cours. Par contre, revoir un chapitre juste avant de dormir aide à le retenir. On l’explique dans [notre guide sur l’apprentissage en dormant](/apprendre-en-dormant/)."],
    ["Et si mes slides n’ont que des mots-clés ?", "La voix lit ce qui est écrit, rien de plus. Si tes diapos tiennent en trois mots, garde-les pour ton bureau et écoute plutôt le syllabus."],
    ["C’est vraiment gratuit ?", "Oui. Pas de compte, pas de carte bancaire, rien à installer."]
  ]
}, {
  kind: "article",
  slug: "reviser-veille-examen",
  title: "Réviser la veille d’un examen : ce qui s’écoute encore",
  h1: "Réviser la veille d’un examen : ce qui vaut encore la peine d’être écouté",
  navLabel: "Veille d’examen",
  description: "La veille d’un examen, tout ne s’écoute pas. Les passages à réécouter, ceux à laisser sur papier, et un MP3 prêt pour le trajet du matin.",
  published: "2026-11-25",
  updated: "2026-12-02",
  tocTitle: "Dans cette page",
  intro: "Ton examen est demain. Tu ne vas pas relire tout le syllabus ce soir, et tu te demandes ce que tu pourrais encore écouter : pendant le repas, dans le bus demain matin, dans la file devant l’auditoire. speechsynthe.si lit tes PDF et tes PowerPoint à voix haute, gratuitement et sans compte. Mais la veille, le temps est compté et tout ne vaut pas la peine d’être écouté. Ce guide t’aide à choisir les quelques passages qui méritent encore ton oreille, à les préparer en quelques minutes, et à garder le reste de la soirée pour ce qui compte davantage.",
  premise: "La veille, on ne découvre plus un cours : on remet en mémoire ce qu’on a déjà travaillé, et on vérifie qu’on sait le redire. L’écoute sert à la première partie, pas à la seconde. Ce guide la réserve donc à des passages courts et choisis, et garde l’essentiel de la soirée pour te tester.",
  related: [
    { href: "/planning-blocus/", label: "Planning blocus", text: "un exemple sur trois semaines pour six cours : se tester au bureau, écouter dans les temps morts." },
    { href: "/reviser-partiels-une-semaine/", label: "Réviser ses partiels en 1 semaine", text: "le plan J-7, jour par jour, et la version en 3 jours." },
    { href: "/temps-lecture-voix-haute/", label: "Combien de temps dure l’écoute d’un cours ?", text: "nos mesures avec les deux voix, et une table de 1 000 à 10 000 mots." },
    { href: "/pdf-voix-haute-telephone/", label: "Lire un PDF à voix haute sur son téléphone", text: "choisir les pages du doigt et préparer le MP3 avant de partir." },
    { href: "/ecouter-ses-cours/", label: "Écouter ses cours pour réviser", text: "la méthode pas à pas, du PDF ou du PowerPoint jusqu’au MP3, avec un cours d’exemple." },
    { href: "/apprendre-en-dormant/", label: "Apprendre en dormant ?", text: "pourquoi un cours écouté la nuit ne remplace pas la révision du soir." },
    { href: "/apprendre-cours-par-coeur/", label: "Apprendre un cours par cœur", text: "pour les définitions à savoir au mot près : écouter, réciter, vérifier." },
    { href: "/reviser-examen-oral/", label: "Réviser un examen oral", text: "répondre à voix haute sans ses notes, préparer les relances, écouter ses réponses modèles." }
  ],
  sources: [
    { href: "https://doi.org/10.1111/j.1467-9280.2006.01693.x", label: "Roediger et Karpicke (2006)", text: "« Test-enhanced learning: taking memory tests improves long-term retention », Psychological Science." }
  ],
  sections: [
    {
      id: "veille", title: "1. Ce que la veille peut encore faire",
      paragraphs: [
        "La veille d’un examen n’est pas le moment d’apprendre un chapitre que tu n’as jamais ouvert. C’est le moment de rafraîchir ce que tu as déjà travaillé, de combler deux ou trois trous précis, et de vérifier que tu sais redire l’essentiel sans support.",
        "Une expérience souvent citée aide à placer l’écoute. Roediger et Karpicke (2006) ont fait lire des textes à des étudiants, puis les leur ont fait relire, ou bien écrire de mémoire. Au test passé cinq minutes plus tard, ceux qui avaient relu faisaient mieux. Deux jours ou une semaine plus tard, c’était l’inverse. Leur étude n’a pas testé de délai d’une nuit : elle ne dit donc pas laquelle des deux gagne quand l’examen est le lendemain. Nous en tirons un conseil prudent : la relecture, et l’écoute qui en est une version par l’oreille, peut rafraîchir un passage la veille, mais elle ne remplace pas le moment où tu essaies de le redire toi-même.",
        "Si ton blocus n’a pas encore commencé, le guide sur le blocus explique comment placer l’écoute sur plusieurs semaines. Celui-ci ne parle que des dernières vingt-quatre heures."
      ]
    },
    {
      id: "choisir", title: "2. Choisis les passages à réécouter",
      paragraphs: [
        "Commence par te tester, pas par écouter. Prends une feuille blanche ou les questions d’un ancien examen, et passe chaque chapitre en revue en quelques minutes : ce que tu sais redire, ce qui te fait hésiter, ce qui manque. Ce sont les passages où tu hésites qui méritent une écoute ce soir. Ceux que tu sais déjà redire n’en ont pas besoin ; ceux qui manquent complètement demandent plutôt une vraie lecture, crayon en main.",
        "Parmi ces passages, certains s’écoutent bien : une définition à connaître mot pour mot, un raisonnement rédigé, une chronologie racontée, l’introduction d’un chapitre qui en donne le plan. D’autres s’écoutent mal : formules, tableaux, schémas, diapos faites de trois mots-clés. La radio lit le texte dans l’ordre, mot pour mot. Elle ne décrit pas les images et ne lit pas les notes du présentateur d’un PowerPoint : si l’explication d’une diapo était à l’oral pendant le cours, l’audio ne la contiendra pas.",
        "Entendus sans leur disposition, les nombres et les formules se comprennent mal : garde-les, avec les exercices, pour ton bureau."
      ]
    },
    {
      id: "temps", title: "3. Combien d’écoute tient dans une soirée",
      paragraphs: [
        "La veille, il est facile de surestimer ce qu’on peut écouter. À partir de nos mesures (188 mots par minute à vitesse normale avec Jessica, 253 à 1,5×), voici quelques repères calculés, pas mesurés sur un vrai cours, en comptant environ 500 mots par page.",
        "Vingt minutes d’écoute représentent donc environ 3 800 mots à 1,0× (7 à 8 pages) ou 5 000 mots à 1,5× (une dizaine de pages). C’est assez pour les passages choisis à l’étape 2, pas pour un syllabus entier. Les durées sont arrondies à la minute et ne comptent que l’écoute : ajoute le temps de te tester après chaque passage."
      ],
      table: {
        caption: "Durée d’écoute calculée avec la voix Jessica",
        head: ["Ce que tu écoutes", "Nombre de mots (environ)", "À 1,0×", "À 1,5×"],
        rows: [
          ["Une page de cours rédigé", "500", "3 min", "2 min"],
          ["Un chapitre de 8 pages", "4 000", "21 min", "16 min"],
          ["Une liste de définitions", "300", "2 min", "1 min"]
        ]
      }
    },
    {
      id: "preparer", title: "4. Prépare ton écoute en quelques minutes",
      paragraphs: [
        "Ouvre speechsynthe.si et importe ton PDF ou ton PowerPoint. Le .pptx est accepté ; un ancien fichier .ppt doit d’abord être enregistré en .pptx. Les .docx ne sont pas lus : enregistre-les en PDF.",
        "Avec un PDF au texte sélectionnable, PAGES te permet de ne garder que les passages repérés à l’étape 2 : touche ou clique le premier mot du passage, puis le dernier. Si la radio repère des numéros de page ou des en-têtes répétés, NETTOYER te propose de les retirer, pour qu’ils ne coupent pas l’écoute.",
        "Tu peux aussi coller directement du texte dans la radio : les définitions que tu as ratées à ton test, recopiées de ton cours, ou ta liste de points à revoir. Une vingtaine de lignes s’écoute en une à deux minutes.",
        "Règle la vitesse : 1,0× pour ce que tu as raté au test, plus vite pour ce que tu reconnais en l’entendant. Puis appuie sur MP3 : le fichier garde la voix et la vitesse choisies. Pour un passage long, la radio peut proposer MP3 RAPIDE, avec une voix proche, qui envoie ton texte à Microsoft Azure ; « Sur mon appareil » le garde chez toi."
      ]
    },
    {
      id: "trajet", title: "5. Le soir et le matin : courts passages, pas de nouveau chapitre",
      paragraphs: [
        "Pendant l’écoute dans la radio, garde l’onglet ouvert et, sur téléphone, évite de verrouiller l’écran. Pour le trajet du matin, le MP3 est plus simple : une fois téléchargé, il s’écoute sans connexion dans ton lecteur audio habituel, l’écran éteint.",
        "Après chaque passage, mets en pause et redis-le à voix haute ou par écrit. Avec le MP3, recule avec ton lecteur audio. Dans la radio, le bouton « ↶ 30 s » recule de trente secondes, et dans COMMANDES tu peux écrire « phrase précédente » ou « reviens 3 phrases en arrière ».",
        "Le matin de l’examen, nous te conseillons de ne rien écouter de neuf : seulement ta courte liste de définitions et de points ratés la veille. Si un passage ne rentre toujours pas après deux écoutes, relis-le une fois sur papier, puis passe à autre chose."
      ]
    },
    {
      id: "limites", title: "Ce que l’écoute ne fera pas la veille",
      paragraphs: [
        "Elle ne vérifie pas que tu sais : seul le test le fait. Et pour un exercice, l’écouter ne t’apprend pas à le résoudre.",
        "La radio lit ton cours tel qu’il est écrit. Elle ne le résume pas, n’explique pas ce qui manque et ne décrit pas les schémas. Elle ne synchronise pas non plus tes cours entre ton ordinateur et ton téléphone : prépare le MP3 sur l’appareil que tu emporteras, ou, depuis le menu ⋯, utilise PARTAGER pour ouvrir le texte sur ton téléphone avec un lien valable 7 jours.",
        "Nous te conseillons vingt minutes d’écoute choisie plutôt qu’une soirée de syllabus en fond sonore, et une vraie nuit de sommeil, [sans cours dans les oreilles](/apprendre-en-dormant/)."
      ]
    }
  ]
}, {
  kind: "article",
  slug: "reviser-avec-un-tdah",
  title: "Réviser avec un TDAH : écouter ses cours, puis se tester",
  h1: "Réviser avec un TDAH : écouter ses cours par petits blocs, puis se tester",
  navLabel: "TDAH",
  description: "Rester assis à lire est difficile ? Découper un cours en blocs audio, écouter en marchant, puis se tester : ce qui peut aider, et les limites.",
  published: "2026-11-30",
  updated: "2026-11-30",
  tocTitle: "Dans cette page",
  intro: "Tu as un TDAH, ou tu te reconnais dans la description, et ton cours t’attend en PDF. Souvent, le problème n’est pas de le comprendre : c’est de rester assis devant, de démarrer, puis de tenir sans décrocher au bout de deux paragraphes. Écouter ce cours pourrait-il t’aider ? speechsynthe.si lit tes PDF et tes PowerPoint à voix haute, gratuitement et sans compte. Ce guide explique ce qu’on sait de l’écoute pour des étudiants avec un trouble de l’attention, comment découper un cours en petits blocs, et ce que la radio ne fera pas pour toi.",
  premise: "Ce guide ne parle ni de diagnostic ni de traitement : pour cela, adresse-toi à un professionnel de santé. Il ne promet pas non plus que l’écoute marche mieux que la lecture. Il propose une façon pratique de réviser par petits blocs, en suivant le texte des yeux puis en bougeant, avec un moment de test après chaque bloc, et il dit franchement ce qu’on ne sait pas.",
  related: [
    { href: "/planning-blocus/", label: "Planning blocus", text: "un exemple sur trois semaines pour six cours : se tester au bureau, écouter dans les temps morts." },
    { href: "/pdf-voix-haute-telephone/", label: "Lire un PDF à voix haute sur son téléphone", text: "choisir les pages du doigt et préparer le MP3 avant de sortir." },
    { href: "/temps-lecture-voix-haute/", label: "Combien de temps dure l’écoute d’un cours ?", text: "nos mesures avec les deux voix, pour savoir combien de mots tiennent dans un bloc." },
    { href: "/outil-lecture-dyslexie/", label: "Outil de lecture dyslexie", text: "si ta difficulté est surtout de déchiffrer le texte, plutôt que d’y rester attentif." },
    { href: "/ecouter-ses-cours/", label: "Écouter ses cours pour réviser", text: "la méthode pas à pas, du PDF ou du PowerPoint jusqu’au MP3." },
    { href: "/apprendre-cours-par-coeur/", label: "Apprendre un cours par cœur", text: "réciter phrase par phrase avec PAUSE, en reprenant tout ce qui précède." }
  ],
  sources: [
    { href: "https://www.tdah.be/tda-h/tda-h-definition", label: "TDA/H Belgique, « TDA/H : définition »", text: "page consultée le 30 novembre 2026." },
    { href: "https://www.has-sante.fr/jcms/p_3302480/fr/trouble-du-neurodeveloppement/-tdah-reperage-diagnostic-et-prise-en-charge-des-adultes-note-de-cadrage", label: "Haute Autorité de santé, « TDAH : repérage, diagnostic et prise en charge des adultes », note de cadrage", text: "validée le 17 novembre 2021." },
    { href: "https://doi.org/10.1007/s11881-002-0015-8", label: "Hecker, Burns, Katz, Elkind et Elkind (2002)", text: "« Benefits of assistive reading software for students with attention disorders », Annals of Dyslexia ; résumé lu dans la notice ERIC EJ657416." },
    { href: "https://uclouvain.be/fr/peps/formulaire-de-premiere-demande-de-statut-peps-htm", label: "UCLouvain, « Formulaire de 1ère demande de statut PEPS-HTM 26-27 »", text: "page consultée le 30 novembre 2026." }
  ],
  sections: [
    {
      id: "attention", title: "1. Pas un manque de concentration : une gestion de l’attention",
      paragraphs: [
        "La Haute Autorité de santé décrit le TDAH de l’adulte comme « l’association de symptômes d’inattention, d’hyperactivité et/ou d’impulsivité ». L’association belge TDA/H Belgique précise un point souvent mal compris : « les personnes atteintes de TDAH ne sont pas incapables de se concentrer. C’est la gestion de leurs ressources attentionnelles qui est problématique. »",
        "Devant un syllabus, cela peut donner trois difficultés distinctes : se mettre au travail, rester assis, et ne pas suivre la première distraction venue. Une méthode qui demande deux heures de lecture immobile les cumule toutes. Ce guide essaie plutôt de rendre chaque étape plus petite : un bloc de quelques minutes, écouté puis vérifié.",
        "Si ta difficulté est surtout de déchiffrer les mots, et pas de rester attentif, le [guide sur la dyslexie](/outil-lecture-dyslexie/) répond mieux à ta situation."
      ]
    },
    {
      id: "etude", title: "2. Ce qu’on sait de l’écoute avec un trouble de l’attention",
      paragraphs: [
        "Les études sont rares. La seule que nous avons trouvée qui porte directement sur des étudiants avec un trouble de l’attention date de 2002 (Hecker et collègues). Elle a suivi 20 étudiants du supérieur qui lisaient leurs textes avec un logiciel d’aide à la lecture, qui lit le texte à voix haute. D’après son résumé, le logiciel leur a permis d’être plus attentifs à leur lecture, d’être moins distraits, de lire avec moins de stress et pendant plus longtemps. En revanche, il n’a pas changé leur compréhension.",
        "C’est une petite étude, ancienne, faite avec un autre logiciel que le nôtre. Les étudiants y lisaient leurs textes avec l’outil ; elle ne dit rien d’une écoute en marchant, sans regarder le texte. Nous en tirons un usage prudent : pour une première écoute, suis le texte des yeux pendant que la radio le lit. Pendant la lecture, l’écran surligne le mot prononcé, ce qui aide à savoir où en est la voix quand ton attention revient.",
        "Écouter sans regarder, en marchant ou dans le bus, sert plutôt à repasser un bloc que tu as déjà travaillé. Le risque, c’est que l’audio devienne un bruit de fond : la voix continue pendant que ton esprit est ailleurs. C’est pourquoi chaque bloc se termine par un test."
      ]
    },
    {
      id: "blocs", title: "3. Découpe ton cours en blocs courts",
      paragraphs: [
        "Choisis d’abord ce qui s’écoute : les passages rédigés et les définitions, pas les formules, les tableaux ni les schémas, que la radio ne décrit pas. Le [tri en trois piles du planning blocus](/planning-blocus/) t’aide à répartir tout un cours. Pour un premier essai, ne prends pas un chapitre entier : une seule notion, quelques paragraphes.",
        "Ouvre speechsynthe.si et glisse ton PDF ou ton PowerPoint (.pptx) sur la radio. Avec un PDF au texte sélectionnable, ouvre PAGES, touche ou clique le premier mot du passage puis le dernier, et touche « Revenir à la radio » : elle ne lira plus que ce passage. Appuie sur MP3 : le fichier ne contient que ce bloc. Tous les MP3 portent le même nom, renomme-le. Pour le bloc suivant, rouvre PAGES, touche « Effacer les marques » et marque le passage suivant ; sinon, les marques s’additionnent.",
        "Avec un PowerPoint, chaque diapo devient un chapitre, que tu retrouves dans le menu des chapitres pendant l’écoute, et les diapos masquées sont sautées. Le MP3 d’un PowerPoint contient toutes ses diapos : pour un bloc plus court, appuie sur EFFACE, puis colle le texte de quelques diapos dans la radio.",
        "Combien de texte par bloc ? Dans nos mesures, la voix Jessica lit environ 188 mots par minute à vitesse normale. Un bloc de 500 mots, environ une page de cours rédigé, dure donc un peu moins de trois minutes. Commence court, et allonge si tu tiens. La vitesse se règle de 0,7× à 1,5× : plus vite pour ce que tu connais déjà, plus lentement pour un passage dense."
      ]
    },
    {
      id: "bouger", title: "4. Écouter en bougeant",
      paragraphs: [
        "Une fois le bloc écouté une première fois en suivant le texte, le MP3 te permet de le repasser debout : en marchant, dans le bus, entre deux cours. Il s’écoute sans connexion dans ton lecteur audio habituel, sans avoir à regarder l’écran. Si les notifications te coupent, active le mode Ne pas déranger de ton téléphone pendant le bloc.",
        "Dès quelques paragraphes, si l’audio n’est pas encore prêt, la radio peut proposer MP3 RAPIDE, avec une voix proche : ton texte est alors envoyé à Microsoft Azure. « Sur mon appareil » le garde chez toi. Tes cours ne se synchronisent pas entre ton ordinateur et ton téléphone : prépare les MP3 sur l’appareil que tu emportes."
      ]
    },
    {
      id: "decrocher", title: "5. Quand tu décroches, et après chaque bloc",
      paragraphs: [
        "Décrocher en route n’est pas un échec, c’est prévisible. Dans la radio, plutôt que de chercher où tu en étais, écris « reviens 3 phrases en arrière » dans COMMANDES, ou touche « ↶ 30 s ». Si tu dois t’interrompre, enregistre le cours dans MES COURS, depuis le menu ⋯ : la radio garde ta position sur ce navigateur, et tu reprends là où tu t’étais arrêté.",
        "À la fin de chaque bloc, arrête l’audio et redis à voix haute, ou écris, ce que tu viens d’entendre, puis vérifie dans ton cours ce qui manque. C’est ce test qui t’apprend si le bloc est passé, ou si tu as décroché sans t’en rendre compte. Le guide blocus détaille ce test de deux minutes. Si un bloc ne revient toujours pas, reprends-le sur papier, en schéma ou en questions."
      ]
    },
    {
      id: "limites", title: "Aménagements, et ce que la radio ne fait pas",
      paragraphs: [
        "Dans les établissements belges, un TDAH peut ouvrir droit à des aménagements pour les examens. À l’UCLouvain, par exemple, la demande de statut PEPS demande une « attestation pour les troubles de l’attention, avec ou sans hyperactivité (TDAH), à faire compléter par un neurologue ». Pour l’année 2026-2027, la date limite des premières demandes était le 15 octobre 2026, et le dépôt rouvre du 15 janvier au 1er mars 2027. Chaque établissement a ses propres règles : renseigne-toi tôt auprès du service d’accompagnement de ton école ou de ton université.",
        "La radio lit, et c’est tout. Elle n’a ni minuteur, ni rappels, ni planning, ne résume pas ton cours et ne te pose pas de questions. Elle n’est ni un diagnostic, ni un soin, ni un aménagement. Elle ne lit pas les .docx (enregistre-les en PDF), un ancien fichier .ppt doit d’abord être enregistré en .pptx, et elle ne lit pas les notes du présentateur.",
        "Ce qu’elle peut t’apporter tient en peu de choses : une autre porte d’entrée dans un cours, par blocs de quelques minutes, le texte sous les yeux la première fois, puis dans les oreilles en bougeant, avec un test à la fin de chacun."
      ]
    }
  ]
}, {
  kind: "article",
  slug: "apprendre-en-dormant",
  title: "Apprendre en dormant : peut-on écouter ses cours la nuit ?",
  h1: "Apprendre en dormant : peut-on réviser en écoutant ses cours la nuit ?",
  navLabel: "En dormant",
  description: "Mettre son cours en audio et dormir avec ? La recherche ne montre pas qu’on retient un cours nouveau en dormant. Ce qui aide : réviser avant, puis dormir.",
  published: "2026-12-02",
  updated: "2026-12-02",
  tocTitle: "Dans cette page",
  intro: "Le blocus approche, et une idée revient chaque année : mettre son cours en audio, lancer la lecture au moment de se coucher, et le retrouver dans sa tête au réveil. speechsynthe.si transforme tes PDF et tes PowerPoint en MP3, gratuitement et sans compte : la question se pose donc vraiment. Ce guide résume ce que dit la recherche sur l’apprentissage pendant le sommeil, ce qu’elle ne dit pas, et comment placer l’écoute le soir sans y perdre ta nuit.",
  premise: "Réponse courte : nous n’avons trouvé aucune étude qui montre qu’on retient un cours entendu pour la première fois en dormant. Ce qui est bien établi, c’est autre chose : le sommeil aide à garder ce qu’on a appris avant de dormir. Ce guide place donc l’écoute avant la nuit, pas pendant.",
  related: [
    { href: "/reviser-veille-examen/", label: "Réviser la veille d’un examen", text: "les quelques passages qui valent encore une écoute, et un MP3 prêt pour le trajet du matin." },
    { href: "/planning-blocus/", label: "Planning blocus", text: "un exemple sur trois semaines pour six cours : se tester au bureau, écouter dans les temps morts." },
    { href: "/temps-lecture-voix-haute/", label: "Combien de temps dure l’écoute d’un cours ?", text: "nos mesures avec les deux voix, et une table de 1 000 à 10 000 mots." },
    { href: "/pdf-voix-haute-telephone/", label: "Lire un PDF à voix haute sur son téléphone", text: "choisir les pages du doigt et préparer le MP3 sur l’appareil que tu emportes." }
  ],
  sources: [
    { href: "https://doi.org/10.1016/j.smrv.2023.101852", label: "Ataei, Simo, Bergers, Schoch, Axmacher et Dresler (2023)", text: "« Learning during sleep in humans – A historical review », Sleep Medicine Reviews." },
    { href: "https://doi.org/10.1152/physrev.00032.2012", label: "Rasch et Born (2013)", text: "« About sleep’s role in memory », Physiological Reviews." },
    { href: "https://doi.org/10.1037/bul0000223", label: "Hu, Cheng, Chiu et Paller (2020)", text: "« Promoting memory consolidation during sleep: A meta-analysis of targeted memory reactivation », Psychological Bulletin." },
    { href: "https://doi.org/10.1038/s41598-020-61183-z", label: "Wilhelm, Schreiner, Beck et Rasch (2020)", text: "« No effect of targeted memory reactivation during sleep on retention of vocabulary in adolescents », Scientific Reports." }
  ],
  sections: [
    {
      id: "recherche", title: "1. Apprendre en dormant : ce que dit la recherche",
      paragraphs: [
        "L’idée a un nom, l’hypnopédie, et on la teste depuis les années 1940. En 2023, une équipe de chercheurs (Ataei et collègues) a passé en revue 51 articles sur l’apprentissage pendant le sommeil chez l’humain. Leur bilan distingue deux choses. Des formes simples d’apprentissage, comme l’habituation et le conditionnement, semblent possibles pendant le sommeil. Pour un apprentissage plus complexe, comme apprendre une nouvelle langue en dormant, les résultats sont plus partagés.",
        "Leur phrase la plus utile pour un étudiant est la suivante : même quand des mesures du cerveau montrent que le son est traité pendant le sommeil, « les preuves comportementales d’un transfert de nouvelles connaissances vers l’éveil restent non concluantes » (notre traduction). Autrement dit, le cerveau réagit parfois à ce qu’il entend, mais on n’a pas montré qu’on se réveille en sachant quelque chose de nouveau.",
        "Un cours de trente pages, avec ses définitions, ses raisonnements et ses noms propres, est bien plus complexe que ce que ces études ont testé. Aucune de celles que nous avons lues ne fait écouter un cours entier pendant une nuit."
      ]
    },
    {
      id: "apres", title: "2. Ce qui marche : dormir après avoir appris",
      paragraphs: [
        "La recherche sur le sommeil et la mémoire dit pourtant quelque chose de très solide, mais dans l’autre sens. Dans une grande revue publiée en 2013, Björn Rasch et Jan Born écrivent que « plus d’un siècle de recherche a établi que le sommeil favorise la rétention de la mémoire » (notre traduction). Selon le modèle qu’ils décrivent, pendant le sommeil lent profond, le cerveau réactive les souvenirs encodés peu avant, et les intègre à la mémoire à long terme.",
        "Le point qui compte, ce sont les mots « encodés peu avant ». Le sommeil consolide ce que tu as travaillé dans la journée et le soir ; il ne fait pas ce travail à ta place. La dernière séance avant d’aller au lit a donc toute sa valeur, à condition d’être active : écouter un passage, puis le redire sans support.",
        "À l’inverse, rogner sur ta nuit pour réviser une heure de plus revient à te priver de ce moment de consolidation. Pendant le blocus, une nuit complète fait partie de la révision, au même titre que les questions et les exercices du [planning blocus](/planning-blocus/)."
      ]
    },
    {
      id: "sons", title: "3. Les sons joués pendant le sommeil : une piste de laboratoire",
      paragraphs: [
        "Il existe bien une technique qui ressemble à l’idée de départ : la réactivation ciblée de la mémoire, souvent appelée TMR. Le soir, des participants apprennent une liste de mots ou d’associations, chacune liée à un son. Pendant la nuit, au laboratoire, on leur rejoue doucement une partie de ces sons, puis on compare au réveil ce qu’ils ont retenu.",
        "En 2020, une méta-analyse (Hu et collègues) a rassemblé 91 expériences et 2 004 participants. Elle trouve un effet réel mais modeste (g de Hedges = 0,29) quand les sons sont joués pendant le sommeil lent, et aucun effet, dans leurs analyses, pendant le sommeil paradoxal ni à l’éveil.",
        "Deux différences avec un cours qui tourne toute la nuit. D’abord, les sons rejoués servent de rappel à des choses apprises le soir même : ils ne contiennent pas un savoir nouveau. Ensuite, ils sont joués seulement pendant certaines phases du sommeil, que le laboratoire repère en suivant le sommeil des participants. Un cours nouveau, lu en continu toute la nuit, ne fait ni l’un ni l’autre.",
        "Et même en laboratoire, cela ne marche pas à chaque fois. Dans une étude de 2020 (Wilhelm et collègues), des adolescents de 11 à 13 ans apprenaient du vocabulaire néerlandais le soir, et la moitié des mots leur était rejouée pendant la nuit. Les chercheurs s’attendaient à un effet ; ils n’en ont trouvé aucun sur ce que les adolescents retenaient au réveil, même si, d’après les mesures de leur cerveau, une partie des mots rejoués avait bien été « réactivée » pendant la nuit."
      ]
    },
    {
      id: "radio", title: "4. Ce que la radio fait, et ne fait pas, le soir",
      paragraphs: [
        "La radio n’a pas de minuteur de sommeil. Dans le navigateur, elle lit ton texte jusqu’au bout, puis s’arrête ; elle ne s’arrête pas à une heure choisie et ne relit pas le cours en boucle. Pendant l’écoute dans la radio, garde l’onglet ouvert et, sur téléphone, évite de verrouiller l’écran.",
        "Pour le soir, le MP3 est plus pratique. Importe ton PDF ou ton PowerPoint (.pptx), choisis la voix et la vitesse, puis appuie sur MP3. Avec un PDF au texte sélectionnable, PAGES te laisse d’abord marquer le passage du jour : touche le premier mot, puis le dernier. Une fois téléchargé, le MP3 s’écoute sans connexion dans ton lecteur audio habituel, l’écran éteint. Le [guide pour le téléphone](/pdf-voix-haute-telephone/) détaille ces étapes sur écran tactile.",
        "Combien de texte prévoir ? Dans [nos mesures](/temps-lecture-voix-haute/), la voix Jessica lit environ 188 mots par minute à vitesse normale. Dix minutes d’écoute représentent donc environ 1 900 mots, soit environ quatre pages de cours rédigé : une taille raisonnable pour la dernière séance du soir.",
        "Si tu aimes t’endormir avec une voix, choisis un passage que tu connais déjà plutôt qu’un chapitre nouveau, et règle le minuteur d’arrêt de ton téléphone ou de ton lecteur audio s’il en a un. D’après ce qui précède, ne compte pas sur ce moment pour apprendre."
      ]
    },
    {
      id: "methode", title: "5. La méthode qui tient : écouter, se tester, puis dormir",
      paragraphs: [
        "Le soir, choisis un ou deux passages travaillés dans la journée, ceux qui te font encore hésiter. Écoute-les une fois en suivant le texte des yeux : pendant la lecture, la radio surligne le mot prononcé.",
        "Puis arrête l’audio et redis l’essentiel à voix haute, ou écris-le sur une feuille. Vérifie dans ton cours ce qui manque, réécoute seulement ce morceau, et va dormir. C’est ce que tu viens de travailler, et de retrouver de mémoire, que la nuit peut aider à consolider ; pas un chapitre qui joue pendant que tu dors.",
        "Le lendemain matin, le même MP3 sert à repasser le passage dans le bus ou en marchant, avant de te tester encore une fois. La veille d’un examen, le [guide de la veille](/reviser-veille-examen/) t’aide à choisir les quelques passages qui valent encore une écoute."
      ]
    },
    {
      id: "limites", title: "Ce que ce guide ne dit pas",
      paragraphs: [
        "Les études citées portent sur des mots, des associations et des tâches simples, apprises en laboratoire. Elles ne disent rien de précis sur un syllabus de droit ou de biologie, et aucune ne compare une nuit avec un cours en fond sonore à une nuit en silence. Ce guide n’est pas un avis médical : si tu dors mal pendant le blocus, parles-en à un médecin ou au service d’aide de ton école.",
        "La radio lit ton cours tel qu’il est écrit. Elle ne le résume pas, ne décrit pas les schémas et ne lit pas les notes du présentateur d’un PowerPoint. Elle n’a ni minuteur, ni lecture en boucle, ni synchronisation entre ton ordinateur et ton téléphone : prépare le MP3 sur l’appareil que tu garderas près de toi.",
        "Ce que nous te conseillons tient en une phrase : écoute ton cours avant de dormir, teste-toi, et laisse la nuit faire sa part en silence."
      ]
    }
  ]
}, {
  kind: "article",
  slug: "apprendre-cours-par-coeur",
  title: "Apprendre un cours par cœur : écouter, réciter, vérifier",
  h1: "Apprendre un cours par cœur : écouter, réciter sans support, vérifier",
  navLabel: "Par cœur",
  description: "Définitions, dates, articles : ce qui s’apprend mot pour mot. Découper son PDF, l’écouter, le réciter sans support, puis recommencer les jours suivants.",
  published: "2026-12-07",
  updated: "2026-12-28",
  tocTitle: "Dans cette page",
  intro: "Ton cours fait quarante pages, et l’examen demande certaines définitions au mot près. Tu les relis, tu as l’impression de les connaître, puis elles s’effacent dès que tu fermes le PDF. Écouter ces passages peut-il aider à les retenir ? speechsynthe.si lit tes PDF et tes PowerPoint à voix haute, gratuitement et sans compte. Ce guide explique ce qui mérite d’être appris par cœur, comment découper un cours dense en passages récitables, et une méthode simple : écouter, réciter sans regarder, vérifier.",
  premise: "Écouter un passage ne suffit pas à le savoir par cœur : c’est une façon de le repasser, comme une relecture. Ce qui fixe un texte mot pour mot, c’est de le redire sans support, de vérifier ce qui manque, et de recommencer les jours suivants. La radio sert à la première partie et à la vérification ; la récitation, c’est toi.",
  related: [
    { href: "/planning-blocus/", label: "Planning blocus", text: "un exemple sur trois semaines pour six cours : se tester au bureau, écouter dans les temps morts." },
    { href: "/ecouter-ses-cours/", label: "Écouter ses cours pour réviser", text: "la méthode pas à pas, du PDF ou du PowerPoint jusqu’au MP3." },
    { href: "/temps-lecture-voix-haute/", label: "Combien de temps dure l’écoute d’un cours ?", text: "nos mesures avec les deux voix, pour savoir combien de minutes dure un passage." },
    { href: "/resume-de-cours/", label: "Comment faire un résumé de cours", text: "trier, écrire de mémoire, compléter, réciter : la méthode en 4 étapes." },
    { href: "/reviser-examen-oral/", label: "Réviser un examen oral", text: "quand il ne suffit pas de réciter : répondre aux questions et aux relances, à voix haute." }
  ],
  sources: [
    { href: "https://doi.org/10.1111/j.1467-9280.2006.01693.x", label: "Roediger et Karpicke (2006)", text: "« Test-enhanced learning: taking memory tests improves long-term retention », Psychological Science." },
    { href: "https://doi.org/10.1037/0033-2909.132.3.354", label: "Cepeda, Pashler, Vul, Wixted et Rohrer (2006)", text: "« Distributed practice in verbal recall tasks: A review and quantitative synthesis », Psychological Bulletin." }
  ],
  sections: [
    {
      id: "quoi", title: "1. Ce qui s’apprend par cœur, et ce qui ne s’apprend pas",
      paragraphs: [
        "Apprendre par cœur n’est pas comprendre, et la plupart d’un cours se comprend plutôt qu’il ne se récite. Mais certains examens demandent vraiment le mot exact : une définition de droit, un article de loi, une liste d’éléments en anatomie, une chronologie, la formulation précise d’un concept que le professeur attend telle quelle.",
        "Ce sont ces passages-là, courts et rédigés en phrases, qui s’écoutent bien. La radio les lit tels qu’ils sont écrits, sans les résumer ni les reformuler ; si ton PDF est en colonnes ou contient des tableaux, vérifie après l’import que le texte est dans le bon ordre. Seuls quelques signes sont dits en mots (une flèche devient « vers », par exemple), et quelques mots anglais courants, comme « dashboard » ou « business », sont prononcés à l’anglaise. Pour un passage plein de symboles, garde le texte sous les yeux.",
        "À l’inverse, n’essaie pas d’apprendre à l’oreille ce qui se comprend ou se pratique : un raisonnement, une démonstration, un exercice, un schéma. Les formules et les tableaux non plus : la radio lit les nombres sans leur disposition, et elle ne décrit pas les images. Ceux-là restent sur papier, comme l’explique le [tri en trois piles du planning blocus](/planning-blocus/)."
      ]
    },
    {
      id: "relire", title: "2. Pourquoi relire ne suffit pas",
      paragraphs: [
        "Relire donne une impression de maîtrise : le texte paraît familier, donc on croit le savoir. Dans les expériences de Roediger et Karpicke (2006), des étudiants qui essayaient d’écrire de mémoire ce qu’ils retenaient d’un texte, sans correction, s’en souvenaient mieux deux jours ou une semaine plus tard que ceux qui l’avaient relu ; l’étude notait les idées retrouvées, pas le mot exact, et la méthode ci-dessous est notre application, pas un protocole testé.",
        "Écouter un passage revient à le relire par l’oreille, et rien ne permet de penser que cela fasse mieux qu’une relecture sur papier. Le [planning blocus](/planning-blocus/) résume ce que dit la recherche sur relire, se tester et étaler ses révisions."
      ]
    },
    {
      id: "decouper", title: "3. Découpe ton cours en passages récitables",
      paragraphs: [
        "Un passage récitable, c’est une définition, une réponse d’examen, une liste : quelque chose que tu peux redire en une minute ou deux. Pas un chapitre. Avant d’écouter quoi que ce soit, repère dans ton cours les passages que tu dois savoir au mot près ; souvent, ce sont ceux qui sont en gras, encadrés ou annoncés comme « à connaître ».",
        "Importe ton PDF dans speechsynthe.si, ouvre PAGES et, en mode « À lire », marque une série de définitions : premier mot, puis dernier mot, pour chacune. Le mode « À sauter » retire un exemple ou un tableau au milieu d’un passage. La radio ne lira plus que ce que tu as gardé. Le [guide TDAH](/reviser-avec-un-tdah/) détaille ces gestes, et la page [Lire un PDF à voix haute](/pdf-en-audio/) explique NETTOYER, qui retire les en-têtes répétés avant qu’ils ne s’intercalent au milieu d’une définition.",
        "Une série de cinq à dix définitions suffit pour une séance. Si tu en marques trente, tu les entendras, mais tu ne les réciteras pas."
      ]
    },
    {
      id: "methode", title: "4. La méthode : écouter, réciter, vérifier",
      paragraphs: [
        "Écoute d’abord toute la série une fois, en suivant le texte des yeux : pendant la lecture, la radio surligne le mot prononcé. Règle la vitesse vers 0,8× pour un passage dense ; le curseur va de 0,7× à 1,5×.",
        "Puis reprends phrase par phrase. Lance la lecture, et appuie sur PAUSE dès que la première phrase est lue. Détourne les yeux et redis-la à voix haute. Reprends la lecture pour la phrase suivante, mets en pause, puis redis les deux phrases d’affilée. Continue ainsi jusqu’à la fin de la définition : à chaque étape, tu récites tout ce qui précède, pas seulement la dernière phrase.",
        "Pour réentendre une phrase ratée, écris « phrase précédente » dans COMMANDES ; pour réentendre toute une définition depuis son début, écris par exemple « reviens 4 phrases en arrière », en adaptant le nombre. Le bouton ↤ renvoie au début du chapitre en cours, qui n’est pas toujours le début de ta définition.",
        "Quand tu peux réciter la définition d’un trait, rouvre le texte et compare mot pour mot : c’est là que tu repères le mot remplacé par un synonyme, celui que l’examinateur attendait. La radio n’a pas de lecture en boucle : chaque retour en arrière se fait à la main."
      ]
    },
    {
      id: "espacer", title: "5. Recommencer les jours suivants, avec un MP3 par passage",
      paragraphs: [
        "Savoir réciter un passage ce soir ne veut pas dire le savoir dans une semaine. Reviens-y le lendemain, puis quelques jours plus tard, et commence chaque fois par réciter avant d’écouter : si le passage revient sans aide, tu peux sauter l’écoute ce jour-là.",
        "Pour emporter tes passages, prépare-les en MP3. Marque une série de définitions dans PAGES, puis appuie sur MP3 : le fichier ne contient que les passages retenus, avec la voix et la vitesse choisies. Dès 1 500 caractères, si l’audio n’est pas encore prêt, la radio peut proposer MP3 RAPIDE : une voix proche, plus vite prête, mais ton texte est alors envoyé à Microsoft Azure. Les MP3 d’une même voix portent tous le même nom (speechsynthe-si-jessica.mp3, ou speechsynthe-si-jessica-rapide.mp3 pour MP3 RAPIDE) ; renomme chacun tout de suite, par exemple « droit-civil-definitions-1 ». Ils s’écoutent ensuite sans connexion, dans le bus ou en marchant, comme expliqué dans le guide [Transformer un cours en audio](/cours-en-podcast/).",
        "Dans un MP3, il n’y a plus de commandes écrites ni de surlignage : c’est le bouton retour de ton lecteur audio qui sert à réentendre. Pour savoir combien de minutes représente une série, compte environ 188 mots par minute avec la voix Jessica à vitesse normale, d’après [nos mesures](/temps-lecture-voix-haute/).",
        "Dans la radio, MES COURS (menu ⋯) garde jusqu’à 20 cours, ta position et tes réglages sur cet appareil ; ils ne se synchronisent pas entre ton ordinateur et ton téléphone. La radio ne t’envoie aucun rappel : note toi-même dans ton planning quand revenir à chaque série."
      ]
    },
    {
      id: "limites", title: "Ce que la radio ne fait pas, et quand changer de méthode",
      paragraphs: [
        "La radio lit, et c’est tout. Elle ne vérifie pas ta récitation, ne pose pas de questions, ne fabrique ni fiches ni flashcards, et ne résume pas ton cours. Elle n’est pas faite pour les notes manuscrites : la reconnaissance des pages scannées vise le texte imprimé, et l’écriture à la main donne peu de texte utilisable, ou un texte faux (voir le guide sur les [PDF scannés](/pdf-scanne-a-voix-haute/)). Après cette reconnaissance, PAGES, NETTOYER et les chapitres ne sont plus disponibles pour ce document : la découpe de la section 3 vaut pour un PDF dont le texte se sélectionne.",
        "Si, après deux ou trois tours d’écoute et de récitation, un passage ne revient toujours pas, change de méthode plutôt que de l’écouter une dixième fois. Par exemple, écris seulement la première lettre de chaque mot de la définition, puis récite-la en t’aidant de ces lettres, et retire-les peu à peu. Et si l’examen est demain, le [guide de la veille](/reviser-veille-examen/) t’aide à choisir les quelques passages qui valent encore une écoute.",
        "Ce que l’écoute t’apporte tient en peu de choses : entendre la formulation exacte, la réentendre sans chercher dans ton PDF, et emporter tes définitions là où tu ne peux pas ouvrir ton cours. Le reste, c’est la récitation."
      ]
    }
  ]
}, {
  kind: "article",
  slug: "reviser-examen-oral",
  title: "Réviser un examen oral : la méthode à voix haute",
  h1: "Réviser un examen oral : la méthode à voix haute",
  navLabel: "Examen oral",
  description: "Tu sais ton cours, mais devant l’examinateur les mots ne viennent pas. Trois temps pour répondre à voix haute, vérifier, puis répéter jusqu’au jour J.",
  published: "2026-12-15",
  updated: "2026-12-23",
  tocTitle: "Dans cette page",
  intro: "Devant le prof, tu ouvres la bouche… et rien ne sort dans le bon ordre. Tu connais ton cours, pourtant : relu trois fois, surligné, résumé.",
  premise: "Ce n’est pas un problème de mémoire. C’est un problème d’entraînement : tu as préparé le contenu, jamais la façon de le dire. Relire donne l’impression de savoir ; l’oral demande de retrouver et de dire, sans le texte.",
  related: [
    { href: "/apprendre-cours-par-coeur/", label: "Apprendre un cours par cœur", text: "pour les définitions à savoir au mot près : écouter, réciter, vérifier." },
    { href: "/planning-blocus/", label: "Planning blocus", text: "un exemple sur trois semaines pour six cours : se tester au bureau, écouter dans les temps morts." },
    { href: "/reviser-en-groupe/", label: "Réviser en groupe ou à deux", text: "expliquer cours fermé et s’interroger à tour de rôle, en 90 minutes." }
  ],
  sources: [
    { href: "https://doi.org/10.1111/j.1467-9280.2006.01693.x", label: "Roediger et Karpicke (2006)", text: "« Test-enhanced learning: taking memory tests improves long-term retention », Psychological Science." },
    { href: "https://doi.org/10.1037/a0018785", label: "MacLeod, Gopie, Hourihan, Neary et Ozubko (2010)", text: "« The production effect: Delineation of a phenomenon », Journal of Experimental Psychology: Learning, Memory, and Cognition." },
    { href: "https://blog.univie.ac.at/en/studies/oral-exam", label: "Université de Vienne, « Preparing for an oral exam »", text: "« Formulate possible questions and practise answering them – in a loud voice, if you want. » (consulté le 11/12/2026)" }
  ],
  sections: [
    {
      id: "methode", title: "La méthode en trois temps, tout de suite",
      paragraphs: [],
      list: {
        intro: "Pour chaque chapitre :",
        ordered: true,
        items: [
          "Écris les questions. Dix à quinze questions que le prof pourrait poser. Les titres du cours, les définitions, les schémas, les « pourquoi ».",
          "Réponds à voix haute, sans tes notes. Une phrase de réponse, puis l’explication, puis un exemple. Même si c’est maladroit. Surtout si c’est maladroit.",
          "Vérifie, puis note ce qui a raté. Rouvre le cours, compare, et mets une croix à côté de la question. Demain, tu recommences par les croix."
        ]
      },
      outro: [
        "C’est tout. Le reste de ce guide explique pourquoi ça marche, et comment le faire tenir dans tes journées de blocus."
      ]
    },
    {
      id: "relire", title: "Pourquoi relire ne prépare pas à l’oral",
      paragraphs: [
        "Quand tu relis, tout te semble familier. Tu reconnais les phrases, tu sais où se trouve le schéma. Cette impression de « je sais » est trompeuse : reconnaître un texte n’est pas la même chose que le retrouver seul, de mémoire, et le formuler.",
        "Or l’oral demande exactement ça. Personne ne te tend le syllabus. On te pose une question, et tu dois aller chercher la réponse, la mettre en ordre et la dire, en même temps, devant quelqu’un."
      ],
      list: {
        intro: "Deux résultats de recherche vont dans ce sens :",
        items: [
          "Se tester fixe mieux que relire. Des étudiants qui ont dû rappeler un texte de mémoire s’en souvenaient mieux une semaine plus tard que ceux qui l’avaient relu plusieurs fois (Roediger et Karpicke, 2006).",
          "Dire à voix haute aide à retenir. Dans des tests de mémoire de mots, ceux lus à voix haute sont mieux reconnus que ceux lus en silence. Les chercheurs appellent ça l’effet de production (MacLeod et ses collègues, 2010)."
        ]
      },
      outro: [
        "La méthode en trois temps combine les deux : tu te testes, et tu le fais à voix haute."
      ]
    },
    {
      id: "relances", title: "Préparer les relances, pas seulement les réponses",
      paragraphs: [
        "À l’oral, la première réponse compte moins que la suite. L’examinateur relance : « pourquoi ? », « donne-moi un exemple », « et si on change ce paramètre ? ». C’est là que beaucoup perdent pied."
      ],
      list: {
        intro: "Pour t’y préparer :",
        items: [
          "Après chaque réponse, demande-toi deux fois « pourquoi ? » et réponds encore, à voix haute.",
          "Garde un exemple concret par notion. Un exemple bien choisi rattrape une définition hésitante.",
          "Si tu bloques, entraîne-toi à le dire proprement : « Je ne me souviens plus du terme exact, mais le principe, c’est… ». Ça s’entraîne aussi."
        ]
      },
      outro: [
        "Le mieux reste quelqu’un qui te pose les questions : un ami du même cours, un colocataire, un parent avec ta liste sous les yeux. Il n’a pas besoin de comprendre la matière pour lire une question et dire « pourquoi ? »."
      ]
    },
    {
      id: "ecouter", title: "Entendre la bonne réponse entre deux essais",
      paragraphs: [
        "Il manque une étape à la plupart des méthodes : après avoir raté une question, comment remettre la bonne réponse dans ta tête sans tout relire ?",
        "La solution : l’écouter. Tu écris ta réponse modèle une fois, proprement, puis tu l’entends autant de fois qu’il faut, dans le bus, en marchant, en faisant la vaisselle. Ton bureau reste pour les essais sans notes.",
        "Sur [speechsynthe.si](/), c’est gratuit et sans compte :"
      ],
      list: {
        items: [
          "Colle tes réponses modèles dans la zone de texte, ou importe ton cours en PDF ou en PowerPoint (.pptx).",
          "Commence chaque réponse par une ligne « Partie 1 : » suivie de la question, puis « Partie 2 : … », et ainsi de suite. Garde « Partie 1 : » et la question sur la même ligne, 120 caractères en tout, sinon le menu n’affiche que « Partie 1 ». Le site en fait des chapitres : tu sautes directement à une question dans le menu des chapitres, et le bouton ↤ la reprend au début.",
          "Mets sur pause avant de répondre. Pendant la lecture, le bouton PARLE devient PAUSE. Tu lances la question, tu appuies sur PAUSE, tu réponds à voix haute, puis tu reprends pour comparer.",
          "Réécoute la phrase ratée. Le bouton ↶ 30 s recule de trente secondes. Dans le panneau COMMANDES, le menu sous le lecteur, tu peux aussi écrire « reviens 3 phrases en arrière ».",
          "Règle la vitesse entre 0,7× et 1,5× : plus lent pour une matière nouvelle, plus rapide quand tu la connais.",
          "Télécharge le MP3 du texte (ou des seules pages choisies dans un PDF) pour l’écouter sans écran."
        ]
      },
      cta: "Écouter mes réponses modèles",
      outro: [
        "Ce que le site ne fait pas, pour que tu ne perdes pas de temps à le chercher : il ne conserve aucun enregistrement de ta voix (le bouton MICRO sert seulement à dicter une commande, comme « pause », et ne marche que si ton navigateur sait reconnaître la voix sur l’appareil), il ne te pose pas de questions, il ne note pas tes réponses et ne fabrique ni fiches ni quiz. Il lit ce que tu lui donnes. Les questions et le « pourquoi ? », c’est toi ou ton binôme."
      ]
    },
    {
      id: "planning", title: "Les deux dernières semaines avant l’oral",
      paragraphs: [
        "Un exemple pour un cours de six chapitres, à adapter :"
      ],
      table: {
        caption: "Préparer un examen oral sur deux semaines", wrap: true,
        head: ["Quand", "Ce que tu fais", "Durée"],
        rows: [
          ["J-14 à J-8", "Un chapitre par jour : écrire les questions, répondre sans notes, vérifier, écrire les réponses modèles", "2 à 3 h"],
          ["J-7 à J-3", "Les questions marquées d’une croix, puis les relances (« pourquoi ? »)", "1 h 30"],
          ["Temps morts", "Écouter les réponses modèles des questions ratées", "20 à 45 min"],
          ["J-2", "Un oral blanc complet, chronométré avec le minuteur de ton téléphone, si possible devant quelqu’un", "1 h"],
          ["J-1", "Relire la liste des questions, pas le cours. Répondre en une phrase à chacune", "1 h"]
        ]
      },
      outro: [
        "Si tu as plusieurs examens à caser, le [planning blocus](/planning-blocus/) montre comment répartir six cours sur trois semaines.",
        "Pour savoir combien de temps prend l’écoute d’un texte, compte environ 5 à 6 minutes pour 1 000 mots à vitesse normale (mesures dans notre [guide sur le temps de lecture à voix haute](/temps-lecture-voix-haute/))."
      ]
    }
  ],
  faq: [
    ["Je n’ai que trois jours. Je fais quoi ?", "Garde seulement les temps 2 et 3 : réponds à voix haute aux questions les plus probables, vérifie, recommence par celles que tu as ratées. Oublie les réponses modèles écrites au propre."],
    ["Faut-il apprendre ses réponses par cœur ?", "Pas mot pour mot. Un examinateur repère vite une réponse récitée, et une relance la fait dérailler. Retiens la structure (réponse, explication, exemple) et les mots-clés. Les définitions et les formules, elles, gagnent à être sues exactement : notre guide pour [apprendre un cours par cœur](/apprendre-cours-par-coeur/) explique comment."],
    ["Le site peut-il m’interroger ?", "Non. Il lit à voix haute le texte que tu lui donnes. Si tu écris la question avant la réponse et que tu mets sur pause entre les deux, tu obtiens un effet proche, mais personne ne vérifie ce que tu dis."],
    ["Est-ce que ça marche pour un oral en anglais ?", "Le site reconnaît un texte en anglais et le lit avec une voix anglaise (accent américain). Il ne corrige pas ta prononciation."],
    ["Mes cours sont-ils envoyés quelque part ?", "Le texte est lu sur ton appareil. Deux exceptions, seulement si tu les choisis : l’option MP3 RAPIDE envoie le texte à Microsoft Azure pour fabriquer le fichier plus vite, et un lien de partage héberge une copie chiffrée du texte pendant 7 jours."]
  ]
}, {
  kind: "article",
  slug: "reviser-partiels-une-semaine",
  title: "Réviser ses partiels en 1 semaine : le plan J-7",
  h1: "Réviser ses partiels en 1 semaine : le plan J-7",
  navLabel: "Partiels en 1 semaine",
  description: "Sept jours avant tes partiels : le plan jour par jour, ce qui se fait au bureau, ce qui s’écoute dans le bus, et la version si tu n’as que 3 jours.",
  published: "2026-12-17",
  updated: "2026-12-17",
  tocTitle: "Dans cette page",
  intro: "Une semaine. Cinq partiels. Et la moitié de tes cours que tu n’as pas encore vraiment ouverts.",
  premise: "Le réflexe, c’est de tout relire une fois, du premier chapitre au dernier, en espérant que ça tienne. C’est précisément ce qui coule une semaine de révision : tu passes sept jours à relire, et tu arrives devant la copie sans t’être testé une seule fois.",
  related: [
    { href: "/planning-blocus/", label: "Planning blocus", text: "la version sur trois semaines, pour six cours." },
    { href: "/reviser-examen-oral/", label: "Réviser un examen oral", text: "la méthode à voix haute." },
    { href: "/apprendre-cours-par-coeur/", label: "Apprendre un cours par cœur", text: "écouter, réciter sans support, vérifier." }
  ],
  sources: [
    { href: "https://doi.org/10.1111/j.1467-9280.2006.01693.x", label: "Roediger et Karpicke (2006)", text: "« Test-enhanced learning: Taking memory tests improves long-term retention », Psychological Science, 17(3), 249-255." },
    { href: "https://doi.org/10.1037/0033-2909.132.3.354", label: "Cepeda, Pashler, Vul, Wixted et Rohrer (2006)", text: "« Distributed practice in verbal recall tasks: A review and quantitative synthesis », Psychological Bulletin, 132(3), 354-380." }
  ],
  sections: [
    {
      id: "plan", title: "Le plan J-7, jour par jour",
      paragraphs: [
        "Le jour J, c’est ton premier partiel. À adapter, mais garde l’ordre."
      ],
      table: {
        caption: "Réviser ses partiels en une semaine", wrap: true,
        head: ["Jour", "Au bureau", "En dehors (trajet, repas, marche)"],
        rows: [
          ["J-7", "Trier chaque cours en trois listes (voir plus bas). Rassembler les anciens examens et les questions données en cours", "Rien d’obligatoire. Si tu veux, écoute un chapitre de la liste « à sauver »"],
          ["J-6 et J-5", "Liste « à sauver » de chaque cours, dans l’ordre des examens : un chapitre à la fois, lu une fois, puis les questions sans tes notes. Une croix à chaque question ratée", "Écoute les chapitres travaillés le jour même"],
          ["J-4", "Un ancien examen du premier partiel, chronométré, puis la correction", "Réécoute seulement les chapitres où tu as mis des croix"],
          ["J-3", "Liste « à rafraîchir » : feuille blanche (écris tout ce dont tu te souviens), puis compare avec le cours", "Écoute en accéléré les chapitres « à rafraîchir »"],
          ["J-2", "Deuxième passage sur toutes les croix depuis J-6", "Réécoute les passages ratés, rien d’autre"],
          ["J-1", "Feuille blanche sur les grandes parties du premier partiel. Coucher à l’heure habituelle", "Un seul MP3 court pour le trajet du matin"]
        ]
      },
      list: {
        intro: "Pas d’ancien examen ? Avant de lire un chapitre, transforme chacun de ses titres en question. Tu y répondras sans notes. Et deux règles tiennent ce plan debout :",
        ordered: true,
        items: [
          "Le bureau sert à comprendre et à te tester, l’écoute sert à revoir.",
          "Chaque chapitre important passe deux fois : une fois à J-6 ou J-5, puis ses points ratés à J-2. Pas trois fois le même soir."
        ]
      },
      outro: [
        "Tes partiels s’étalent sur plusieurs jours ? Le plan ne change pas jusqu’au premier. Ensuite, chaque soirée et chaque jour libre entre deux examens vont au partiel suivant, et seulement à sa liste « à sauver » et à ses croix. Deux partiels coup sur coup ? La soirée entre les deux suffit pour la liste « à sauver » du second ; le reste, tu le revois en l’écoutant, pas en le relisant."
      ]
    },
    {
      id: "trier", title: "Trier : trois listes par cours",
      paragraphs: [
        "Sept jours ne suffisent pas pour tout revoir à fond. Ce n’est pas grave, à condition de choisir avant de commencer, et pas à J-2 dans la panique. Pour chaque cours, fais trois listes de chapitres :"
      ],
      list: {
        items: [
          "À sauver : ce qui pèse le plus dans la note, les chapitres sur lesquels le prof a insisté, ceux qui tombent dans les anciens examens. C’est là que vont tes meilleures heures.",
          "À rafraîchir : ce que tu as déjà travaillé pendant le semestre et qui doit juste revenir.",
          "À mettre de côté : les détails, les annexes, les chapitres que tu ne pourras pas reprendre de zéro en une semaine. Tu y reviens seulement s’il reste du temps."
        ]
      },
      outro: [
        "Écris-les sur une feuille. Ça prend une heure à J-7, et ça t’en fait gagner bien plus ensuite."
      ]
    },
    {
      id: "se-tester", title: "Pourquoi se tester rapporte plus que relire",
      paragraphs: [
        "En relisant, tu vérifies que tu reconnais. Le partiel, lui, demande de produire : une définition, un plan, un exemple, sans le cours sous les yeux."
      ],
      list: {
        intro: "Deux résultats de recherche expliquent la forme du plan :",
        items: [
          "Écrire de mémoire bat la relecture. Une semaine après, les étudiants qui avaient écrit de mémoire ce qu’ils savaient d’un texte en retrouvaient plus que ceux qui l’avaient relu plusieurs fois (Roediger et Karpicke, 2006).",
          "Espacer vaut mieux que répéter d’affilée. Revoir une matière en deux fois, avec quelques jours entre les deux, la fait mieux tenir que la même durée en une seule séance (Cepeda et ses collègues, 2006)."
        ]
      },
      outro: [
        "C’est pour ça que les questions viennent dès J-6, et que les croix reviennent à J-2."
      ]
    },
    {
      id: "temps-morts", title: "Les temps morts : là où la relecture va se loger",
      paragraphs: [
        "Il faut quand même revoir la matière. Mais rien n’oblige à le faire assis. Une semaine de partiels compte plein de minutes creuses : le bus, l’attente du café, le repas seul, le tour du quartier pour souffler. 45 minutes par jour pendant sept jours, c’est un peu plus de 5 heures.",
        "[On a mesuré](/temps-lecture-voix-haute/) le temps d’écoute : environ 188 mots par minute à vitesse normale avec la voix Jessica (175 avec Tom), 253 en accéléré (1,5×). Un cours de 12 000 mots s’écoute donc en un peu plus d’une heure, ou en 47 minutes environ en accéléré. Tes 5 heures de temps morts suffisent, en accéléré, pour cinq cours de cette taille (environ 4 heures) ; à vitesse normale, il en faudrait environ 5 h 20.",
        "Garde sur papier les formules, les schémas et les exercices : le tri détaillé est dans le [planning blocus](/planning-blocus/). Et après chaque écoute, coupe le son et note sur ton téléphone les trois idées qui te restent. C’est ce petit test qui transforme l’écoute en révision."
      ]
    },
    {
      id: "audio", title: "Mettre tes cours en audio ce soir",
      paragraphs: [
        "C’est ce que fait [speechsynthe.si](/) : tu y déposes ton PDF ou ton PowerPoint (.pptx), ou tu colles ton texte, et une voix te le lit. C’est gratuit et il n’y a pas de compte à créer."
      ],
      list: {
        items: [
          "Tu n’écoutes que les chapitres utiles. Dans un PDF dont le texte se sélectionne (pas un scan), le bouton PAGES te laisse marquer les passages à lire et ceux à sauter.",
          "Ton cours tient dans ta poche, même hors réseau. Télécharge-le en MP3 avant de partir.",
          "Tu vas plus vite sur ce que tu connais déjà. La vitesse se règle de 0,7× à 1,5×. À 1,5×, l’écoute prend environ un quart de temps en moins.",
          "Une phrase t’a échappé ? Le bouton ↶ 30 s la repasse.",
          "Tu retrouves ta place le lendemain. MES COURS garde jusqu’à 20 cours sur ton appareil, chacun avec l’endroit où tu t’étais arrêté."
        ]
      },
      cta: "Mettre mon premier cours en audio",
      outro: [
        "Ce que le site ne fait pas : il lit ce que tu lui donnes, il ne résume pas, n’explique pas, ne pose pas de questions et ne fabrique ni fiches ni quiz. Les questions, c’est toi.",
        "Prépare ce soir le premier chapitre de ta liste « à sauver ». Demain matin, dans le bus, ta première relecture de la semaine sera faite."
      ]
    },
    {
      id: "trois-jours", title: "S’il ne te reste que 3 jours",
      paragraphs: [],
      list: {
        intro: "Même logique, en plus serré. Une seule chose par jour :",
        items: [
          "J-3 : tri en dix minutes, puis les questions sur la liste « à sauver » de chaque cours, en commençant par le premier partiel.",
          "J-2 : un ancien examen ou les questions du cours, chronométré, puis un second passage sur les croix.",
          "J-1 : les croix restantes, une feuille blanche, et une nuit complète."
        ]
      },
      outro: [
        "L’écoute se limite aux réponses que tu as ratées, pas au cours entier. Pour la dernière soirée, notre guide pour [réviser la veille d’un examen](/reviser-veille-examen/) détaille ce qui vaut encore la peine d’être écouté."
      ]
    }
  ],
  faq: [
    ["Je n’ai encore rien commencé. C’est fichu ?", "Non, mais tu ne couvriras pas tout, et le tri sert à ça. Mieux vaut maîtriser la liste « à sauver » que survoler tout le programme."],
    ["Combien d’heures réviser par jour ?", "Aucun chiffre ne vaut pour tout le monde. Ce qui compte davantage que le total : des blocs où tu te testes vraiment, des pauses, et tes nuits. Revoir un chapitre juste avant de dormir aide même à le retenir, on l’explique dans notre guide sur [l’apprentissage en dormant](/apprendre-en-dormant/)."],
    ["Est-ce que je peux écouter au lieu de faire des exercices ?", "Non. L’écoute remplace une relecture, pas le fait de te tester. Elle libère du temps de bureau, pour que tu le passes sur les questions et les exercices."],
    ["Mes cours sont scannés. Ça marche quand même ?", "Le site peut reconnaître le texte de pages scannées, en français ou en anglais, jusqu’à 50 pages par import. Ça peut prendre plusieurs minutes et se tromper sur des mots ou des nombres : relis le texte avant de l’écouter."],
    ["Mes cours sont-ils envoyés quelque part ?", "Le texte est lu sur ton appareil. Deux exceptions, seulement si tu les choisis : l’option MP3 RAPIDE envoie le texte à Microsoft Azure pour fabriquer le fichier plus vite, et un lien de partage héberge une copie chiffrée du texte pendant 7 jours."]
  ]
}, {
  kind: "article",
  slug: "se-concentrer-pour-reviser",
  title: "Comment se concentrer pour réviser : 4 règles simples",
  h1: "Comment se concentrer pour réviser : 4 règles simples",
  navLabel: "Se concentrer pour réviser",
  description: "Tu relis la même page depuis une heure ? Blocs à durée fixe, vraies pauses, téléphone, sommeil : 4 règles pour rester concentré pendant ta session.",
  published: "2026-12-21",
  updated: "2026-12-30",
  tocTitle: "Dans cette page",
  intro: "22 h. Tu lis la même page pour la troisième fois, et tu serais incapable de dire ce qu’elle raconte. Ton téléphone est posé à côté du cours, écran vers le bas, et tu sais déjà que tu vas le retourner.",
  premise: "Tu te dis que tu manques de volonté. Le plus souvent, ce n’est pas ça : c’est la façon dont la journée est organisée qui use ton attention, et la volonté ne compense pas longtemps.",
  related: [
    { href: "/planning-blocus/", label: "Planning blocus", text: "trois semaines pour six cours, avec le test de deux minutes." },
    { href: "/reviser-en-ecoutant-de-la-musique/", label: "Réviser en écoutant de la musique", text: "avec ou sans paroles, et quand couper le son." },
    { href: "/apprendre-en-dormant/", label: "Apprendre en dormant", text: "ce que le sommeil fait vraiment pour ta mémoire." }
  ],
  sources: [
    { href: "https://doi.org/10.1111/bjep.12593", label: "Biwer, Wiradhany, Oude Egbrink et de Bruin (2023)", text: "« Understanding effort regulation: Comparing ‘Pomodoro’ breaks and self-regulated breaks », British Journal of Educational Psychology, 93(S2), 353-367." },
    { href: "https://doi.org/10.3389/fcogn.2025.1547295", label: "Drody, Pereira, Danckert et Smilek (2025)", text: "« Inattention over time-on-task: the role of motivation in mitigating temporal increases in media multitasking », Frontiers in Cognition, 4, 1547295." },
    { href: "https://doi.org/10.1037/a0018883", label: "Lim et Dinges (2010)", text: "« A meta-analysis of the impact of short-term sleep deprivation on cognitive variables », Psychological Bulletin, 136(3), 375-389." },
    { href: "https://doi.org/10.1093/sleep/26.2.117", label: "Van Dongen, Maislin, Mullington et Dinges (2003)", text: "« The cumulative cost of additional wakefulness », Sleep, 26(2), 117-126." },
    { href: "https://doi.org/10.1371/journal.pone.0272460", label: "Albulescu et ses collègues (2022)", text: "« \"Give me a break!\" A systematic review and meta-analysis on the efficacy of micro-breaks for increasing well-being and performance », PLoS ONE, 17(8), e0272460." }
  ],
  sections: [
    {
      id: "regles", title: "Les 4 règles",
      paragraphs: [],
      list: {
        ordered: true,
        items: [
          "Des blocs à durée fixe, décidée avant de commencer. Par exemple 24 minutes de travail, puis 6 minutes de pause. Tu ne t’arrêtes pas « quand tu sens que ça décroche » : le minuteur décide.",
          "Une seule tâche active par bloc. Répondre à des questions sans tes notes, refaire un exercice, écrire de mémoire le plan d’un chapitre. Pas « relire le chapitre 4 ».",
          "Le téléphone hors de portée pendant le bloc. Dans une autre pièce, ou dans un sac fermé. Tu le reprends à la pause, si tu veux.",
          "Des nuits complètes, même pendant la session. Pas de semaine à 5 ou 6 heures de sommeil pour gagner du temps."
        ]
      }
    },
    {
      id: "pourquoi", title: "Pourquoi ton attention lâche",
      paragraphs: [
        "Elle baisse avec le temps passé sur la même tâche. C’est l’un des résultats les plus répétés sur l’attention : plus une tâche dure, plus l’attention et la performance baissent, et plus on se laisse distraire (Drody et ses collègues, 2025, qui le rappellent). Dans une expérience d’une vingtaine de minutes, la performance baissait déjà et les participants allaient de plus en plus voir autre chose ; un peu moins quand on leur avait donné une raison de s’appliquer.",
        "Les pauses « au feeling » s’allongent. Dans une étude menée avec 87 étudiants, ceux qui décidaient eux-mêmes quand faire une pause travaillaient par sessions plus longues et prenaient des pauses plus longues. Ils se disaient aussi plus fatigués, plus distraits, moins concentrés et moins motivés que ceux qui suivaient des pauses fixes. Et ils n’avaient pas abattu plus de travail (Biwer et ses collègues, 2023).",
        "Le manque de sommeil frappe d’abord l’attention. Dans une analyse de nombreuses études sur les nuits blanches, l’effet le plus fort portait sur les trous d’attention, bien plus que sur le raisonnement (Lim et Dinges, 2010). Et pas besoin d’une nuit blanche : des adultes limités à 6 heures au lit par nuit pendant deux semaines avaient fini par faire aussi mal, aux tests d’attention, qu’après une nuit entière sans dormir (deux nuits pour ceux limités à 4 heures au lit). Leur somnolence ressentie avait monté les premiers jours, puis presque plus, alors que leurs résultats continuaient de baisser (Van Dongen et ses collègues, 2003)."
      ]
    },
    {
      id: "pauses", title: "Des pauses qui reposent vraiment",
      paragraphs: [
        "Les pauses fixes de l’étude de Biwer duraient 6 minutes après 24 minutes de travail, ou 3 minutes après 12 minutes. L’étude ne dit pas que l’une bat l’autre : ce qui comptait, c’est qu’elles étaient décidées d’avance. Si 24 minutes te paraissent longues au début, commence par 12.",
        "Pendant la pause, lève-toi : bois un verre d’eau, ouvre la fenêtre, marche dans le couloir. Le risque, c’est qu’une pause de 6 minutes sur un réseau social en devienne une de 20.",
        "Les pauses ne te donneront pas de meilleures notes à elles seules : une synthèse de 22 échantillons indépendants (2 335 participants) a trouvé qu’elles redonnent un peu d’énergie et réduisent un peu la fatigue, sans effet net sur la performance (Albulescu et ses collègues, 2022). Elles servent à rester d’attaque pendant la journée."
      ]
    },
    {
      id: "ecouter", title: "Ce qui demande de la concentration, ce qui peut s’écouter",
      paragraphs: [
        "Ta meilleure attention est rare : garde-la pour ce qui l’exige, un chapitre neuf, des exercices, des questions sans tes notes. Revoir un chapitre déjà compris demande moins : ça peut se faire à l’oreille, aux heures où tu ne tiendrais de toute façon plus un bloc. [On a mesuré](/temps-lecture-voix-haute/) qu’un cours de 12 000 mots s’écoute en un peu plus d’une heure, ou environ 47 minutes en accéléré. Écouter ne remplace pas le fait de te tester : le [planning blocus](/planning-blocus/) explique le test de deux minutes à faire après chaque écoute."
      ]
    },
    {
      id: "journee", title: "Une journée type de session",
      paragraphs: [
        "À adapter à tes horaires :"
      ],
      table: {
        caption: "Une journée de révision en blocs", wrap: true,
        head: ["Moment", "Ce que tu fais"],
        rows: [
          ["9 h – 12 h", "6 blocs de 24 min + 6 min de pause : chapitres neufs et exercices, le plus difficile d’abord"],
          ["12 h – 13 h 30", "Repas, puis 20 minutes de marche avec un chapitre déjà vu dans les oreilles"],
          ["13 h 30 – 16 h 30", "6 blocs : questions sans notes, anciens examens, puis correction"],
          ["16 h 30 – 18 h", "Sport, courses, air : rien sur l’écran"],
          ["18 h – 19 h 30", "3 blocs : écris de mémoire ce que tu retiens des chapitres du jour, puis compare avec le cours"],
          ["Soir", "Si tu veux, une écoute courte de ce qui a coincé. Coucher à heure fixe"]
        ]
      },
      outro: [
        "Ça fait 15 blocs, soit 6 heures de travail actif. Si c’est trop pour commencer, garde la forme et enlève des blocs l’après-midi."
      ]
    },
    {
      id: "audio", title: "Préparer les écoutes de la journée",
      paragraphs: [
        "C’est ce que fait [speechsynthe.si](/) : tu y déposes ton PDF ou ton PowerPoint (.pptx), ou tu colles ton texte, et une voix te le lit. C’est gratuit et sans compte.",
        "Le soir, prépare les écoutes du lendemain : dans un PDF dont le texte se sélectionne (pas un scan), marque le début et la fin des chapitres déjà travaillés, puis télécharge le MP3. Le pas à pas complet est dans le guide [écouter ses cours](/ecouter-ses-cours/). Le minuteur et le téléphone, c’est toi qui les gères : le site, lui, lit."
      ],
      cta: "Mettre mon premier cours en audio"
    }
  ],
  faq: [
    ["Je n’arrive même pas à commencer. Je fais quoi ?", "Un seul bloc de 12 minutes, sur la tâche la plus petite possible : une question, un exercice. Le but du premier bloc n’est pas d’avancer beaucoup, c’est de t’y mettre."],
    ["Je peux écouter de la musique en révisant ?", "Fais le test toi-même : un bloc avec, un bloc sans, et compare tes réponses justes au test de fin de bloc. Dans tous les cas, coupe-la quand tu te testes."],
    ["Je reste concentré deux heures d’affilée sans souci. Je dois quand même couper ?", "Si tes tests de fin de séance sont bons, garde ton rythme. Mais vérifie avec un test, pas avec l’impression d’avoir bien travaillé : on se sent souvent plus efficace qu’on ne l’est."],
    ["J’ai un TDAH, ces règles suffisent ?", "Elles peuvent aider, mais notre guide [réviser avec un TDAH](/reviser-avec-un-tdah/) est écrit pour ta situation, et ton service d’accompagnement peut proposer des aménagements."],
    ["Mes cours sont-ils envoyés quelque part ?", "Le texte est lu sur ton appareil. Deux exceptions, seulement si tu les choisis : l’option MP3 RAPIDE envoie le texte à Microsoft Azure pour fabriquer le fichier plus vite, et un lien de partage héberge une copie chiffrée du texte pendant 7 jours."]
  ]
}, {
  kind: "article",
  slug: "reviser-en-groupe",
  title: "Réviser en groupe ou à deux : la méthode en 4 temps",
  h1: "Réviser en groupe ou à deux : la méthode en 4 temps",
  navLabel: "Réviser en groupe",
  description: "Réviser à deux ou en groupe sans que la séance parte en discussion : chacun prépare seul, explique sans notes, interroge, puis note ce qui reste.",
  published: "2026-12-23",
  updated: "2026-12-23",
  tocTitle: "Dans cette page",
  intro: "Deux heures à la bibliothèque avec ton groupe, trois cafés, le cours ouvert au milieu de la table… et en rentrant, tu serais incapable de dire ce que tu as appris de plus que seul.",
  premise: "Le problème n’est pas le groupe. C’est que vous êtes venus découvrir le cours ensemble. À plusieurs, on relit et on discute très bien, mais personne ne vérifie ce qu’il sait vraiment. Un groupe sert à autre chose : à se faire interroger et à expliquer à voix haute. Pour ça, il faut arriver en ayant déjà travaillé seul.",
  related: [
    { href: "/planning-blocus/", label: "Planning blocus", text: "trois semaines pour six cours, jour par jour." },
    { href: "/reviser-partiels-une-semaine/", label: "Réviser ses partiels en 1 semaine", text: "le plan J-7, cours par cours." },
    { href: "/se-concentrer-pour-reviser/", label: "Comment se concentrer pour réviser", text: "4 règles pour tenir la journée." }
  ],
  sources: [
    { href: "https://doi.org/10.1002/acp.3410", label: "Koh, Lee et Lim (2018)", text: "« The learning benefits of teaching: A retrieval practice hypothesis », Applied Cognitive Psychology, 32(3), 401-410." },
    { href: "https://doi.org/10.3758/s13421-014-0416-z", label: "Nestojko, Bui, Kornell et Bjork (2014)", text: "« Expecting to teach enhances learning and organization of knowledge in free recall of text passages », Memory & Cognition, 42(7), 1038-1048." }
  ],
  sections: [
    {
      id: "methode", title: "La méthode en 4 temps",
      paragraphs: [],
      list: {
        ordered: true,
        items: [
          "Avant la séance, chacun prépare seul. Chacun travaille la partie convenue, puis écrit 3 questions dont il connaît la réponse, et note les points qu’il n’a pas compris.",
          "Chacun explique sa partie sans ses notes. Cours fermé, 5 à 10 minutes. Les autres écoutent, coupent quand c’est flou et demandent « pourquoi ? ». Celui qui explique doit pouvoir répondre sans rouvrir le cours.",
          "Quiz croisé. Chacun pose ses questions écrites aux autres. On répond à voix haute, avant de regarder la réponse.",
          "Cinq minutes de rappel écrit, chacun pour soi. Écris ce que tu retiens de la séance, sans rien regarder. Puis fais la liste de ce qui t’a échappé : c’est ton programme pour la prochaine fois."
        ]
      },
      outro: [
        "Deux rôles tournent à chaque séance : le gardien du temps, qui coupe les digressions, et celui qui vérifie dans le cours quand le groupe n’est pas d’accord."
      ]
    },
    {
      id: "pourquoi", title: "Pourquoi expliquer sans notes change tout",
      paragraphs: [
        "Quand tu expliques en lisant tes notes, tu fais de la lecture à voix haute. Quand tu expliques cours fermé, tu dois aller chercher l’information dans ta mémoire, et c’est cet effort qui la fait tenir.",
        "Une étude l’a testé directement. Des étudiants ont étudié dix minutes un texte sur l’effet Doppler. Une semaine plus tard, à un test de compréhension, ceux qui avaient expliqué le texte sans notes devant une caméra, comme ceux qui avaient écrit de mémoire ce dont ils se souvenaient, ont fait mieux que ceux qui avaient lu à voix haute un script fourni et que ceux qui avaient fait des multiplications (Koh et ses collègues, 2018).",
        "Autre effet utile : savoir qu’on va devoir expliquer change déjà la façon de préparer. Dans une autre étude, des participants à qui l’on avait annoncé qu’ils devraient enseigner le texte produisaient un rappel plus complet et mieux organisé que ceux qui attendaient un simple test, alors qu’au final personne n’a enseigné : tous ont été testés (Nestojko et ses collègues, 2014). C’est la raison du temps 1 : quand chacun sait qu’il passera au tableau, tout le monde prépare."
      ]
    },
    {
      id: "pieges", title: "Les pièges qui font perdre une séance",
      paragraphs: [],
      list: {
        items: [
          "La discussion qui dérive. Un cas pratique mène à une anecdote, puis à la soirée de samedi. Le gardien du temps ramène au sujet, sans négocier.",
          "Le passager clandestin. Il n’a rien préparé et compte sur les autres. Règle simple : pas de questions écrites, pas de tour de parole. Il écoute et repart avec la liste de ce qu’il doit faire.",
          "Le débat sans fin sur un détail. Si le point bloque encore après un échange, ouvrez le cours ou notez la question pour le professeur.",
          "« J’ai compris quand elle l’a expliqué. » Comprendre l’explication de quelqu’un d’autre ne veut pas dire que tu saurais la refaire. Le rappel écrit du temps 4 sert à le vérifier.",
          "L’erreur partagée. Si tout le groupe a mal compris la même chose, personne ne la corrige. Ce qui sert à l’examen se vérifie dans le cours ou dans les anciens examens, pas « parce qu’on est tous d’accord »."
        ]
      }
    },
    {
      id: "seance", title: "Une séance type de 90 minutes",
      paragraphs: [
        "À adapter au nombre de personnes :"
      ],
      table: {
        caption: "Une séance de révision en groupe de 90 minutes", wrap: true,
        head: ["Temps", "Ce que vous faites"],
        rows: [
          ["0 – 10 min", "Chacun lit ses points flous ; on décide lesquels on traite aujourd’hui"],
          ["10 – 40 min", "Explications cours fermé, à tour de rôle (5 à 10 min chacun)"],
          ["40 – 50 min", "Pause, loin des écrans"],
          ["50 – 75 min", "Quiz croisé avec les questions écrites"],
          ["75 – 90 min", "Rappel écrit (5 min) chacun, puis la liste de ce qui reste et la date de la prochaine séance"]
        ]
      },
      outro: [
        "À distance, la même séance marche en visio : caméra allumée, cours fermé pendant les explications, et le gardien du temps partage un minuteur à l’écran."
      ]
    },
    {
      id: "audio", title: "Préparer la séance avec l’audio",
      paragraphs: [
        "Le temps 1 demande de connaître sa partie, et pendant le blocus le temps manque. Les trajets et les pauses peuvent servir à ça, à condition d’avoir ton cours en audio.",
        "C’est ce que fait [speechsynthe.si](/) : tu y déposes ton PDF ou ton PowerPoint (.pptx), ou tu colles ton texte, et une voix te le lit, de 0,7× à 1,5× la vitesse normale. Tu peux télécharger le MP3 pour l’écouter hors ligne. C’est gratuit et sans compte. Le pas à pas est dans le guide [écouter ses cours](/ecouter-ses-cours/).",
        "Les questions aussi peuvent passer par là. Écris tes questions et leurs réponses dans un texte, colle-le dans le site, et écoute-le : quand la voix a lu la question, appuie sur PAUSE (le bouton qui remplace PARLE pendant la lecture), réponds à voix haute, puis appuie sur REPRENDRE pour entendre la réponse. Le guide [réviser un examen oral](/reviser-examen-oral/) détaille cette façon de faire.",
        "Et pour le groupe : le bouton PARTAGER, dans le menu ⋯ en haut à droite, crée un lien valable 7 jours. Ton binôme y retrouve le texte de tes questions et tes réglages, et prépare l’audio sur son téléphone. Le site ne fabrique ni les questions ni les réponses : il lit ce que vous avez écrit."
      ],
      cta: "Mettre mon premier cours en audio"
    }
  ],
  faq: [
    ["Je travaille mieux seul. Le groupe vaut-il le coup ?", "Garde le gros du travail seul : c’est le temps 1. Une séance à deux ou à plusieurs par semaine suffit pour te faire interroger et pour expliquer à voix haute, ce que tu ne fais pas bien seul."],
    ["On doit être combien ?", "À deux, chacun parle beaucoup et personne ne se cache. Au-delà de quatre ou cinq, les tours de parole deviennent courts et la séance s’allonge. Si vous êtes plus nombreux, faites des sous-groupes."],
    ["On n’a pas tous le même niveau. C’est un problème ?", "Non, à condition que chacun explique à son tour. Celui qui est en avance apprend en expliquant ; celui qui est en retard repart avec une liste précise."],
    ["Le site peut-il faire les questions, les fiches ou un quiz ?", "Non. Il lit à voix haute ce que tu lui donnes : ton cours, ou les questions que tu as écrites. Les questions, c’est le travail du temps 1."],
    ["Mes cours sont-ils envoyés quelque part ?", "Le texte est lu sur ton appareil. Deux exceptions, seulement si tu les choisis : l’option MP3 RAPIDE envoie le texte à Microsoft Azure pour fabriquer le fichier plus vite, et un lien de partage héberge une copie chiffrée du texte pendant 7 jours. Toute personne qui a le lien complet peut l’ouvrir : partage-le seulement avec ton groupe."]
  ]
}, {
  kind: "article",
  slug: "resume-de-cours",
  title: "Comment faire un résumé de cours : la méthode en 4 étapes",
  h1: "Comment faire un résumé de cours : la méthode en 4 étapes",
  navLabel: "Faire un résumé de cours",
  description: "Ton résumé fait la moitié du cours ? Trier, écrire de mémoire, compléter, réciter : 4 étapes pour un résumé de cours qui sert vraiment à l’examen.",
  published: "2026-12-28",
  updated: "2026-12-28",
  tocTitle: "Dans cette page",
  intro: "Trois heures sur un chapitre, quatre pages de résumé bien propres, et le lendemain tu ne sais plus en dire une phrase sans regarder. Tu n’as pas résumé ton cours : tu l’as recopié en plus court.",
  premise: "Le problème ne vient pas de ton écriture ni de tes couleurs. Un résumé fait le cours ouvert sous les yeux te demande seulement de choisir quoi recopier. À aucun moment tu n’as dû retrouver une idée toi-même. Or c’est ce que l’examen va te demander.",
  related: [
    { href: "/apprendre-cours-par-coeur/", label: "Apprendre un cours par cœur", text: "pour les définitions et les listes à restituer mot pour mot." },
    { href: "/planning-blocus/", label: "Planning blocus", text: "trois semaines pour six cours, avec le test de deux minutes." },
    { href: "/ecouter-ses-cours/", label: "Écouter ses cours", text: "mettre un PDF ou un PowerPoint en audio, pas à pas." }
  ],
  sources: [
    { href: "https://doi.org/10.1111/j.1467-9280.2006.01693.x", label: "Roediger et Karpicke (2006)", text: "« Test-enhanced learning: Taking memory tests improves long-term retention », Psychological Science, 17(3), 249-255." },
    { href: "https://doi.org/10.1037/0278-7393.4.6.592", label: "Slamecka et Graf (1978)", text: "« The generation effect: Delineation of a phenomenon », Journal of Experimental Psychology: Human Learning and Memory, 4(6), 592-604." }
  ],
  sections: [
    {
      id: "methode", title: "La méthode en 4 étapes",
      paragraphs: [],
      list: {
        ordered: true,
        items: [
          "Trier (10 minutes). Parcours le chapitre sans rien écrire. Repère le plan : les titres, les définitions, les listes, ce que le prof a répété ou dit « important ». Note seulement le plan, en une dizaine de lignes.",
          "Écrire de mémoire (15 minutes). Ferme le cours. Sous chaque titre de ton plan, écris ce dont tu te souviens, avec tes mots, même si c’est maigre et faux par endroits. C’est le vrai travail du résumé.",
          "Compléter (15 minutes). Rouvre le cours. Corrige ce qui est faux, ajoute ce qui manque, dans une autre couleur. Ce qui est écrit dans cette couleur, c’est ce que tu ne savais pas : c’est là que tu reviendras en premier.",
          "Réciter (5 minutes). Le lendemain, cache ton résumé et redis-le à voix haute, titre par titre. Ce que tu n’arrives pas à redire, tu le relis, puis tu réessaies."
        ]
      },
      outro: [
        "Compte environ 40 minutes pour un chapitre moyen, puis 5 minutes de récitation le lendemain. C’est plus court que de recopier, et ce temps-là travaille ta mémoire."
      ]
    },
    {
      id: "pourquoi", title: "Pourquoi écrire de mémoire marche mieux",
      paragraphs: [
        "Quand tu relis, tout te paraît connu, mais reconnaître n’est pas retrouver. Roediger et Karpicke (2006) ont fait étudier un texte à des étudiants : certains le relisaient plusieurs fois, d’autres écrivaient aussitôt de mémoire ce qu’ils en retenaient, une ou trois fois, sans voir de correction. Deux jours ou une semaine plus tard, ceux qui avaient écrit de mémoire s’en souvenaient mieux, alors que relire plusieurs fois rendait les étudiants plus sûrs de retenir. Cinq minutes après, c’était l’inverse : relire donne un avantage qui ne tient pas.",
        "Une autre série d’expériences, plus ancienne, va dans le même sens : des mots que les participants devaient trouver eux-mêmes à partir d’un indice (le contraire d’un mot donné, par exemple) étaient mieux retenus que les mêmes mots simplement lus (Slamecka et Graf, 1978). Ces expériences portaient sur des mots isolés : la méthode en 4 étapes en est notre application, pas un protocole testé."
      ]
    },
    {
      id: "garder-couper", title: "Ce qui entre dans le résumé, ce qui reste dehors",
      paragraphs: [],
      table: {
        caption: "Ce qu’on garde et ce qu’on coupe dans un résumé de cours", wrap: true,
        head: ["À garder", "À couper"],
        rows: [
          ["Les définitions, mot pour mot si l’examen les demande", "Les exemples longs (garde-en un, en une ligne)"],
          ["Les listes à connaître en entier, avec leur nombre (« 4 conditions »)", "Les répétitions d’une diapo à l’autre"],
          ["Les étapes d’un raisonnement, dans l’ordre", "Les anecdotes et digressions du cours"],
          ["Les dates, chiffres et formules que tu dois restituer", "Ce que tu sais déjà sans réfléchir"],
          ["Les questions des anciens examens", "Les phrases d’introduction et de transition"]
        ]
      },
      outro: [
        "Un exemple. Dans le cours : « Le contrat de vente est le contrat par lequel une personne s’oblige à livrer une chose et l’autre à la payer. Il s’agit d’un contrat très courant dans la vie quotidienne, que nous concluons plusieurs fois par jour, par exemple en achetant notre pain. » Dans le résumé : « Vente : contrat par lequel une personne s’oblige à livrer une chose et l’autre à la payer (ex. : le pain). » La définition reste entière, l’exemple tient en trois mots.",
        "Bonne longueur : si ton résumé fait plus d’un tiers du chapitre, tu as recopié. Recommence l’étape 2 sur les parties trop longues."
      ]
    },
    {
      id: "pdf-powerpoint", title: "Ton cours est un PDF ou un PowerPoint",
      paragraphs: [
        "Un PowerPoint te donne déjà un plan : un titre par diapo. Mais les diapos ne disent souvent que trois mots par idée, et le reste était dit à l’oral. Pour ces cours, ton résumé doit compléter les diapos avec tes notes de cours, pas les recopier. Pense aussi aux notes du présentateur, sous les diapos, si ton prof en a mis.",
        "Un PDF rédigé (syllabus) est l’inverse : tout y est, trop longuement. Ton travail consiste surtout à couper. Les titres et les mots en gras sont ton plan de l’étape 1.",
        "Un PDF scanné (photos de pages) se lit comme les autres, mais tu ne peux ni copier ni rechercher dedans. Il faudra tout écrire à la main, ce qui tombe bien : c’est l’étape 2."
      ]
    },
    {
      id: "ecoute", title: "Où l’écoute aide, et où elle ne remplace rien",
      paragraphs: [
        "Écouter ne fait pas ton résumé à ta place. Mais l’oreille rend deux services, aux moments où tu ne peux pas écrire.",
        "Avant l’étape 1, dans le bus ou en marchant, écoute le chapitre une fois en entier. Au bureau, tu parcours un chapitre qui ne t’est plus inconnu.",
        "Après l’étape 3, écoute ton résumé. Tape-le, puis fais-le lire : les trous et les phrases bancales s’entendent mieux qu’ils ne se voient. Une page de résumé tapée (300 à 400 mots) dure environ deux minutes à l’oreille, à vitesse normale ; tu peux le réécouter avant la récitation du lendemain.",
        "C’est ce que fait [speechsynthe.si](/) : tu y déposes ton PDF ou ton PowerPoint (.pptx), ou tu colles ton texte, et une voix te le lit, à la vitesse que tu choisis, de 0,7× à 1,5×. C’est gratuit et sans compte. Tu peux télécharger le MP3 pour l’écouter hors ligne, et enregistrer jusqu’à 20 cours sur ton appareil dans MES COURS (menu ⋯ en haut à droite, puis « Enregistrer ce cours »). Le pas à pas pour un cours entier est dans le guide [écouter ses cours](/ecouter-ses-cours/).",
        "Ce que le site ne fait pas : il lit ton texte mot pour mot, sans fabriquer de fiche ni de quiz, et il ne lit pas les notes du présentateur d’un PowerPoint. Le tri et l’écriture de mémoire, c’est toi."
      ],
      cta: "Écouter mon cours avant de le résumer"
    },
    {
      id: "pieges", title: "Les 4 pièges qui annulent le bénéfice",
      paragraphs: [],
      list: {
        ordered: true,
        items: [
          "Le résumé aussi long que le cours. Au-delà d’un tiers, c’est une copie.",
          "Tout surligner. Si toute la page est jaune, rien n’est trié.",
          "Laisser une IA résumer sans vérifier. Un résumé automatique choisit à ta place ce qui compte, et il peut laisser tomber le détail que ton prof juge essentiel. Surtout, tu sautes l’étape 2, celle qui fait retenir.",
          "Relire son résumé au lieu de le réciter. Un résumé relu dix fois redevient un texte familier : cache-le et redis-le."
        ]
      }
    }
  ],
  faq: [
    ["Le site peut-il résumer mon cours à ma place ?", "Non. Il lit le texte tel qu’il est écrit. C’est voulu : une définition reste une définition. Le résumé, c’est l’étape où tu retiens."],
    ["Je n’ai pas le temps de résumer tous mes cours.", "Alors ne résume que les chapitres que tu ne sais pas encore redire, et pour les autres passe directement à la récitation à partir du plan. Le [planning blocus](/planning-blocus/) montre comment répartir le travail sur trois semaines."],
    ["Fiche ou résumé, c’est pareil ?", "Presque. Une fiche est un résumé très court, souvent une page par chapitre. La méthode est la même : plan, écriture de mémoire, complément, récitation."],
    ["Mon PDF est scanné, le site peut le lire ?", "Oui : après l’import, dans l’écran de relecture, ouvre « Texte en désordre ou incomplet ? », coche « Lire aussi les pages scannées », choisis la langue (français ou anglais), puis appuie sur « Relire le PDF ». Jusqu’à 50 pages scannées par import, reconnues sur ton appareil. Relis le texte reconnu, car la reconnaissance peut se tromper sur des mots ou des nombres. Le guide sur les [PDF scannés](/pdf-scanne-a-voix-haute/) explique comment."],
    ["À la main ou à l’ordinateur ?", "Comme tu veux pour l’étape 2, tant que le cours est fermé. Si tu veux écouter ton résumé ensuite, il faudra le taper."]
  ]
}, {
  kind: "article",
  slug: "reviser-en-ecoutant-de-la-musique",
  title: "Réviser en écoutant de la musique : avec ou sans paroles ?",
  h1: "Réviser en écoutant de la musique : avec ou sans paroles ?",
  navLabel: "Réviser en musique",
  description: "Ta playlist t’aide ou te gêne ? Les paroles freinent la lecture et la mémoire, l’instrumental gêne peu. Ce qu’il faut écouter, et quand couper le son.",
  published: "2026-12-30",
  updated: "2027-01-01",
  tocTitle: "Dans cette page",
  intro: "Les écouteurs dans les oreilles, ta playlist en fond, le cours ouvert. Deux heures plus tard, tu as tourné quinze pages et tu connais toutes les paroles par cœur. Le cours, beaucoup moins.",
  premise: "Tu te demandes si c’est la musique ou toi. La réponse courte : ça dépend surtout de ce que tu écoutes et de ce que tu fais pendant ce temps.",
  related: [
    { href: "/se-concentrer-pour-reviser/", label: "Comment se concentrer pour réviser", text: "blocs à durée fixe, vraies pauses, téléphone et sommeil." },
    { href: "/ecouter-ses-cours/", label: "Écouter ses cours", text: "mettre un PDF ou un PowerPoint en audio, pas à pas." },
    { href: "/cours-en-podcast/", label: "Transformer un cours en audio", text: "podcast IA ou cours lu : ce que chacun change pour réviser." }
  ],
  sources: [
    { href: "https://doi.org/10.1080/14640748908402355", label: "Salamé et Baddeley (1989)", text: "« Effects of Background Music on Phonological Short-Term Memory », The Quarterly Journal of Experimental Psychology Section A, 41(1), 107-122." },
    { href: "https://doi.org/10.1002/acp.2994", label: "Perham et Currie (2014)", text: "« Does listening to preferred music improve reading comprehension performance? », Applied Cognitive Psychology, 28(2), 279-284." },
    { href: "https://doi.org/10.5334/joc.273", label: "Souza et Leal Barbosa (2023)", text: "« Should We Turn off the Music? Music with Lyrics Interferes with Cognitive Tasks », Journal of Cognition, 6(1), 24." }
  ],
  sections: [
    {
      id: "tableau", title: "La réponse en un tableau",
      paragraphs: [],
      table: {
        caption: "Quoi écouter selon ce que tu fais pendant tes révisions", wrap: true,
        head: ["Ce que tu écoutes", "Pendant que tu lis, apprends ou te testes", "Pendant une tâche qui ne demande pas de lire"],
        rows: [
          ["Chansons avec paroles", "À éviter : les mots chantés gênent la lecture et la mémoire", "Pas de problème"],
          ["Musique sans paroles (instrumental, lo-fi, classique)", "Gêne peu dans les études ; fais le test sur toi", "Pas de problème"],
          ["Silence", "Le meilleur choix pour un chapitre neuf et pour te tester", "—"],
          ["Ton cours lu à voix haute", "Non : ce sont des mots, comme des paroles", "Oui : c’est là qu’il sert (trajet, marche, rangement)"]
        ]
      },
      outro: [
        "Retiens surtout la première ligne : ce sont les mots qui gênent, pas la musique."
      ]
    },
    {
      id: "pourquoi", title: "Pourquoi les paroles gênent, même dans une chanson que tu aimes",
      paragraphs: [
        "Quand tu lis ou que tu apprends une liste, une partie de ta mémoire garde les mots « en attente », un peu comme si tu te les répétais dans ta tête. Des mots entendus, même sans y faire attention, entrent dans le même espace et brouillent ce que tu essaies de retenir.",
        "C’est ce qu’ont montré Salamé et Baddeley (1989) : des participants devaient retenir des suites de chiffres lus à l’écran, dans le silence ou avec de la musique en fond. La musique chantée gênait plus que la musique instrumentale, et dans une de leurs expériences, l’instrumental ne faisait pas significativement moins bien que le silence. Dans une autre, une voix qui parlait gênait encore plus que la musique instrumentale.",
        "Les études plus proches des révisions vont dans le même sens. Perham et Currie (2014) ont fait passer des tests de compréhension écrite à 30 étudiants de licence : ils réussissaient moins bien avec une chanson à paroles qu’en silence, que la chanson soit l’une de leurs préférées ou un morceau de thrash metal qu’ils n’aimaient pas. Avec de la musique sans paroles, la différence avec le silence n’était pas significative. Souza et Leal Barbosa (2023) ont testé la mémoire de mots, la mémoire d’images, la compréhension de lecture et le calcul : la musique à paroles faisait baisser les trois premiers, un peu mais de façon fiable ; la musique lo-fi sans paroles ne gênait ni n’aidait de façon claire.",
        "Le détail qui compte : dans cette dernière étude, la musique instrumentale était parfois perçue comme une aide, ce que les résultats ne montraient pas. Ton impression ne suffit pas : seul un test le dit."
      ]
    },
    {
      id: "concretement", title: "Ce qu’on peut en faire, concrètement",
      paragraphs: [],
      list: {
        ordered: true,
        items: [
          "Chapitre neuf, exercices, questions sans tes notes : silence, ou bouchons d’oreilles si le lieu est bruyant. C’est le travail qui demande le plus de ta mémoire.",
          "Tu ne tiens pas dans le silence ? Musique sans paroles, volume bas, et une playlist que tu connais déjà, pour ne pas chercher la suivante toutes les deux minutes.",
          "Recopier un plan au propre, faire un schéma, classer tes notes : écoute ce que tu veux. Ces tâches demandent peu de lecture.",
          "Fais le test sur toi. Deux blocs de travail sur un chapitre de même difficulté, l’un avec ta musique, l’autre en silence. À la fin de chaque bloc, écris de mémoire ce que tu as retenu, puis compte. C’est ton résultat qui tranche, pas ton impression.",
          "Coupe le son quand tu te testes. À l’examen, il n’y aura pas ta playlist."
        ]
      }
    },
    {
      id: "ecouter-son-cours", title: "Le seul moment où écouter ton cours remplace la musique",
      paragraphs: [
        "Il reste des heures où tu ne peux ni lire ni écrire : le bus, le train, la marche, la vaisselle, le rangement. D’habitude, c’est là que la playlist tourne. Ce sont aussi les heures où ton cours peut entrer par l’oreille.",
        "L’idée est simple : sur un chapitre que tu as déjà travaillé une fois, tu écoutes le texte lu à voix haute au lieu de ta musique. Tu ne fais rien d’autre qui demande des mots, donc rien ne vient se mettre en travers. Le soir, au bureau, tu te testes sur ce chapitre sans tes notes. L’écoute ne remplace pas ce test : elle te fait revoir la matière à un moment qui, sinon, serait perdu.",
        "Pour le faire, dépose le PDF ou le PowerPoint (.pptx) du chapitre sur [speechsynthe.si](/), ou colle son texte, puis télécharge le MP3 : il s’écoute sans connexion dans ton lecteur audio habituel, à la place d’un album. Choisis la vitesse avant de le télécharger, entre 0,7× et 1,5× : plus lent pour un chapitre dense, plus vite pour un chapitre que tu connais déjà, et le fichier la garde. Le site est gratuit et ne demande aucun compte. Le pas à pas pour un cours entier est dans le guide [écouter ses cours](/ecouter-ses-cours/).",
        "Ce que le site ne fait pas : il lit ton texte mot pour mot, sans musique de fond, sans résumé ni quiz. Et ne l’écoute pas pendant que tu lis autre chose : une voix qui parle, c’est exactement ce qui gêne la lecture."
      ],
      cta: "Écouter mon cours sur le trajet"
    },
    {
      id: "pieges", title: "Les 4 pièges",
      paragraphs: [],
      list: {
        ordered: true,
        items: [
          "Apprendre avec des paroles, puis se tester en silence en se croyant prêt. Tu as révisé avec un handicap que tu ne sentais pas.",
          "Croire que la musique classique rend plus intelligent. Sur la lecture, les études citées plus haut ne trouvent pas d’effet net de la musique sans paroles, ni dans un sens ni dans l’autre ; sur des suites de chiffres, Salamé et Baddeley la trouvent même plus gênante que le silence dans une de leurs expériences.",
          "Passer le temps de révision à choisir la playlist. Prépare-la avant, une fois pour toutes.",
          "Écouter son cours en lisant un autre cours. Deux textes en même temps, c’est le pire des deux mondes."
        ]
      }
    }
  ],
  faq: [
    ["Je n’arrive pas à réviser dans le silence total.", "Alors un fond sans paroles, à bas volume, ou un bruit régulier (pluie, ventilateur). Garde le silence pour le moment où tu te testes."],
    ["Et la musique classique ou le lo-fi ?", "Dans les études citées, la musique sans paroles gênait peu ou pas la lecture, sans l’aider non plus. Si elle t’aide à rester assis, garde-la."],
    ["Même une chanson que j’aime ?", "Oui. Dans l’étude de Perham et Currie, la chanson préférée gênait aussi, sans différence nette avec le morceau que les étudiants n’aimaient pas. Aimer une chanson ne rend pas ses paroles muettes."],
    ["Un podcast ou une vidéo en fond, c’est pareil ?", "Ce sont des mots, comme les paroles d’une chanson. Chez Salamé et Baddeley, une voix qui parlait gênait plus que la musique instrumentale. Garde-les pour les trajets."],
    ["Le site peut-il mettre une musique douce sous la voix ?", "Non. Il lit ton cours, rien d’autre. Si tu veux un fond musical, c’est l’heure de ta playlist, pas de ton cours."]
  ]
}];
