/* ==========================================================================
   Pinned Media — bilingue EN / FR
   - L'anglais est écrit directement dans index.html (langue par défaut).
   - Le français est ci-dessous, sous la même clé que l'attribut data-i18n.
   - Attributs traduits : data-i18n (contenu), data-i18n-alt, data-i18n-aria-label,
     data-i18n-title, data-i18n-content (meta).
   - Clé absente en FR → le texte anglais reste affiché
     (avertissement console uniquement avec ?preview).
   Pour modifier une traduction : cherchez la clé dans ce fichier.
   ========================================================================== */

(function () {
  "use strict";

  var FR = {
    /* ---------- Meta ---------- */
    "meta.title": "Pinned Media | Production et communication",
    "meta.description": "Films, photographie, storytelling et services de communication en français et en anglais, avec des créatifs locaux en Afrique et dans la diaspora.",

    /* ---------- Interface ---------- */
    "ui.skip": "Aller au contenu",
    "ui.language": "Langue",
    "ui.languages": "Langues",
    "ui.openMenu": "Ouvrir le menu",
    "ui.closeMenu": "Fermer le menu",
    "ui.menu": "Menu",
    "ui.mainNav": "Navigation principale",
    "ui.footerNav": "Navigation de pied de page",
    "ui.enquiries": "Nous écrire",
    "ui.backToTop": "Retour en haut",
    "ui.playVideo": "Lire la vidéo",
    "ui.pauseVideo": "Mettre en pause la vidéo d’arrière-plan",
    "ui.playBgVideo": "Relancer la vidéo d’arrière-plan",
    "ui.headerVideo": "Vidéo de présentation de Pinned Media",
    "ui.viewProject": "Voir le projet",
    "ui.prevProject": "Projet précédent",
    "ui.nextProject": "Projet suivant",
    "ui.projectsNav": "Navigation entre les projets",
    "ui.close": "Fermer",
    "ui.video": "Vidéo",
    "ui.imageViewer": "Visionneuse d’images",
    "ui.prevImage": "Image précédente",
    "ui.nextImage": "Image suivante",
    "ui.readMore": "Lire la suite",
    "ui.readLess": "Réduire",
    "ui.newTab": "(s’ouvre dans un nouvel onglet)",
    "ui.privacy": "Confidentialité",
    "ui.credits": "Crédits",
    "ui.creditsTbc": "[Crédits individuels à confirmer]",
    "ui.creditTbc": "Photo : crédit à confirmer",
    "ui.captionTbc": "[Légende à fournir]",
    "ui.countries": "Pays",
    "ui.originalDev": "Développement original",
    "ui.exploreStory": "Explorer le récit",
    "ui.visitWebsite": "Visiter le site",
    "ui.sampleOfWork": "Aperçu des réalisations",
    "ui.moreCaptures": "Autres captures",
    "ui.addCapture": "Ajouter une capture",
    "ui.addStill": "Ajouter une image validée du film",
    "ui.notCleared": "Non validé pour publication",
    "ui.and": "et",

    /* ---------- Navigation ---------- */
    "nav.whatWeDo": "Nos métiers",
    "nav.services": "Services",
    "nav.process": "Méthode",
    "nav.work": "Réalisations",
    "nav.training": "Formation",
    "nav.clients": "Clients",
    "nav.howWeWork": "Notre méthode",
    "nav.team": "Équipe",
    "nav.contact": "Contact",

    /* ---------- Boutons ---------- */
    "cta.getInTouch": "Nous contacter",
    "cta.exploreWork": "Découvrir nos projets",

    /* ---------- Hero ---------- */
    "hero.eyebrow": "Films · Photographie · Storytelling interactif",
    "hero.title": "Des récits qui comptent",
    "hero.text": "Pinned Media est une agence internationale de production et de communication spécialisée dans le film, la photographie, les expériences numériques et la communication stratégique.",
    "hero.intro": "Présents en Afrique et dans sa diaspora, nous réunissons des talents créatifs locaux et une expertise de production internationale pour aider les organisations, les gouvernements et les marques à communiquer avec profondeur, clarté et sensibilité culturelle.",

    /* ---------- Introduction ---------- */
    "about.label": "Introduction",
    "about.eyebrow": "Notre regard",
    "about.title": "Regards locaux.",
    "about.titleAccent": "Portée mondiale.",
    "about.onLocation": "Sur le terrain / Pinned Media",
    "about.statement": "Les récits les plus forts naissent d’une compréhension des personnes, des lieux et des cultures qu’ils représentent.",
    "about.text": "Chez Pinned Media, nous intégrons ces regards au processus créatif en collaborant avec des réalisateurs, des journalistes, des photographes et des créatifs numériques qui connaissent les environnements dans lesquels ils travaillent. Notre approche donne aux communautés sous-représentées davantage de maîtrise sur la manière dont leurs expériences sont racontées, tout en apportant profondeur et crédibilité à la communication de nos partenaires.",
    "about.imgAlt": "Coulisses d’un tournage Pinned Media",

    /* ---------- Nos métiers ---------- */
    "services.title": "Nos métiers",
    "services.intro": "Nous réunissons stratégie de communication, production et gestion de contenus pour aider les organisations à toucher leurs publics.",
    "services.films.title": "Production de films et de documentaires",
    "services.films.text": "Production complète de documentaires, d’interviews et de films de marque, alliant recherche éditoriale, savoir-faire cinématographique et expertise technique.",
    "services.films.alt": "Tournage documentaire sur le terrain",
    "services.comms.title": "Stratégie et gestion de la communication",
    "services.comms.text": "Messages stratégiques, conception de campagnes, production de contenus, publication et suivi des performances pour les organisations, les institutions et les marques.",
    "services.comms.alt": "Séance de planification de la communication",
    "services.photo.title": "Expériences numériques et récits visuels",
    "services.photo.text": "Développement de sites web, photographie, récits interactifs et expériences multimédias qui rendent l’information accessible, engageante et visuellement marquante.",
    "services.photo.alt": "Photographe au travail",
    "services.talent.title": "Développement des talents et mentorat",
    "services.talent.text": "Formations pratiques, mentorat en production et opportunités de développement professionnel pour les journalistes et créatifs émergents.",
    "services.talent.alt": "Séance de mentorat avec de jeunes créatifs",

    "chip.research": "Recherche",
    "chip.filming": "Tournage",
    "chip.editing": "Montage",
    "chip.sound": "Son",
    "chip.subtitles": "Sous-titrage",
    "chip.motion": "Motion design",
    "chip.strategy": "Stratégie",
    "chip.messaging": "Messages",
    "chip.campaigns": "Campagnes",
    "chip.content": "Contenus",
    "chip.publishing": "Publication numérique",
    "chip.reporting": "Reporting",
    "chip.websites": "Développement web",
    "chip.photography": "Photographie",
    "chip.visualJournalism": "Journalisme visuel",
    "chip.interactive": "Interactif",
    "chip.social": "Réseaux sociaux",
    "chip.training": "Formation",
    "chip.mentorship": "Mentorat",
    "chip.opportunities": "Opportunités créatives",

    /* ---------- Pourquoi nous ---------- */
    "why.title": "Pourquoi nos partenaires choisissent Pinned Media",
    "why.local.title": "Intelligence culturelle",
    "why.local.text": "Une compréhension des contextes, des langues et des publics locaux qui éclaire nos choix créatifs et stratégiques.",
    "why.countries.title": "Expertise de production multi-pays",
    "why.countries.text": "La capacité de coordonner des productions simultanées dans plusieurs pays, grâce à une gestion de projet centralisée et à des équipes locales.",
    "why.flexible.title": "Production sur mesure",
    "why.flexible.text": "Des modèles de production adaptables, qui répondent à des budgets, des calendriers et des exigences organisationnelles variés.",
    "why.real.title": "Rigueur éditoriale et technique",
    "why.real.text": "Recherche professionnelle, entretiens, jugement éditorial et exigences de production au cœur de notre travail.",

    /* ---------- Trois marques ---------- */
    "brands.title": "Une production adossée au journalisme et au développement des talents",
    "brands.text": "Fondées par Benedicte Kalombo, les trois plateformes ont des équipes distinctes et des expertises complémentaires. Leur collaboration relie la production sur commande au regard éditorial et à des opportunités de développement pour les talents locaux.",
    "brands.visit": "Découvrir le site",
    "brands.pm.role": "Production",
    "brands.pm.text": "Production sur commande, expériences numériques et communication stratégique.",
    "brands.pm.alt": "Logo Pinned Media (provisoire)",
    "brands.pa.role": "Héritage éditorial",
    "brands.pa.text": "Un portfolio de journalisme africain indépendant, de récits éditoriaux et de publications.",
    "brands.pa.alt": "Logo Pin Africa (provisoire)",
    "brands.ac.role": "Développement des talents",
    "brands.ac.text": "Formation au journalisme, mentorat et initiatives de développement des médias.",
    "brands.ac.alt": "Logo Acquire by Pin Africa (provisoire)",

    /* ---------- Réalisations (cartes) ---------- */
    "work.title": "Réalisations",
    "work.intro": "Nos réalisations couvrent des productions internationales et des projets régionaux pour la FIFA, USAID via Chemonics, le PNUD Afrique et l’ONU au Sahel, ainsi que des projets numériques.",
    "work.fifa.alt": "Deux joueurs d’Africa Stories en maillot rouge et blanc, vus de dos",
    "work.fifa.summary": "Une série de courts documentaires sur la façon dont le football rassemble les personnes et les communautés à travers l’Afrique.",
    "work.chemonics.title": "Moyens de subsistance et résilience : des histoires de quatre pays africains",
    "work.chemonics.alt": "Une femme portant des colliers de perles superposés prépare du poisson dans un champ",
    "work.chemonics.summary": "Films, journalisme visuel et photographie sur les moyens de subsistance et la résilience au Kenya, en RDC, au Mali et en Ouganda.",
    "work.undp.title": "Solutions numériques pour le développement international",
    "work.undp.alt": "Une soignante portant un masque imprimé d’une carte de l’Afrique",
    "work.undp.summary": "Des projets numériques au service de la communication, du partage des connaissances et de l’engagement des parties prenantes dans le développement international.",
    "work.wif.alt": "Une jeune athlète souriante portant une rangée de médailles",
    /* Selected work : catégories et projets numériques */
    "work.cat.film": "Production audiovisuelle et multimédia",
    "work.cat.digital": "Projets et expériences numériques",
    "work.catNav": "Catégories du portfolio",
    "work.undp.intro": "Des projets numériques au service de la communication, du partage des connaissances et de l’engagement des parties prenantes dans le développement international. Nos travaux pour le PNUD Afrique, la TICAD et les initiatives des Nations unies au Sahel ont associé récits numériques, outils de reporting et formation des équipes.",
    "credit.webDesign": "Design et développement",
    "credit.website": "Site web",
    "work.pa.title": "Média numérique et récits éditoriaux",
    "work.pa.summary": "Une plateforme médiatique numérique qui met en avant les regards africains à travers le journalisme, le film, la photographie et les récits interactifs.",
    "work.pa.intro": "Une plateforme médiatique numérique qui met en avant les regards africains à travers le journalisme, le film, la photographie et les récits interactifs. Le site rassemble une sélection de travaux éditoriaux et de campagnes, et préserve un ensemble de récits qui remettent en question les représentations réductrices de l’Afrique.",
    "work.pa.alt": "Le site de Pin Africa affiché sur un ordinateur portable",
    "pa.slide1": "Les valeurs de Pin Africa en étiquettes : capacité d’agir des Africains, intégrité, dignité, créativité et intérêt public",
    "pa.slide2": "Palette de couleurs de Pin Africa",
    "pa.slide3": "Symbole du logo Pin Africa sur fond corail",
    "pa.slide4": "Logo de Pin Africa",
    "pa.slide5": "Profil Instagram de Pin Africa sur un téléphone",
    "pa.slide6": "Portraits de l’équipe de Pin Africa",
    "pa.slide7": "Police Rubik utilisée pour l’identité de Pin Africa",
    "pa.slide8": "Pages du site de Pin Africa sur ordinateur et mobile",
    "work.ac.title": "Formation numérique et développement des médias",
    "work.ac.summary": "Une plateforme numérique qui présente des formations au journalisme, des ressources pédagogiques et des initiatives de développement des médias pour les jeunes talents africains du récit.",
    "work.ac.intro": "Une plateforme numérique qui présente des formations au journalisme, des ressources pédagogiques et des initiatives de développement des médias pour les jeunes talents africains du récit. Le site présente les formations passées, les partenariats, les projets de reportage et l’impact de son travail de renforcement des compétences.",
    "work.ac.alt": "Le site d’Acquire by Pin Africa affiché sur un ordinateur portable",
    "ac.slide1": "Carte de l’Afrique avec des portraits de participants d’Acquire",
    "ac.slide2": "Palette de couleurs d’Acquire",
    "ac.slide3": "Logo d’Acquire by Pin Africa",
    "ac.slide4": "Logo d’Acquire by Pin Africa sur fond bleu-vert",
    "ac.slide5": "Pages du site d’Acquire sur ordinateur et mobile",
    "ac.slide6": "Police Rubik utilisée pour l’identité d’Acquire",
    "ac.slide7": "Les valeurs d’Acquire : intégrité, capacité d’agir des Africains, accès et inclusion, intérêt public et collaboration",
    "ac.slide8": "Le site d’Acquire affiché sur un ordinateur portable",
    "work.io.title": "Site d’engagement communautaire",
    "work.io.summary": "Une présence numérique pour une initiative chrétienne d’action communautaire basée à Londres.",
    "work.io.intro": "Une présence numérique pour une initiative chrétienne d’action communautaire basée à Londres. Le site présente sa mission et ses activités, et offre des moyens accessibles de participer, de s’engager et de la soutenir.",
    "work.io.alt": "Le site d’Inside Out Mission affiché sur un ordinateur portable",
    "io.slide1": "Emblème en forme de vague d’Inside Out",
    "io.slide2": "Déclinaisons du logo d’Inside Out",
    "io.slide3": "Logo d’Inside Out",
    "io.slide4": "Logos Free Bibles et Your Verse",
    "io.slide5": "Pages du site d’Inside Out sur ordinateur et mobile",
    "io.slide6": "Supports imprimés d’Inside Out : flyer, marque-page et Bible",
    "io.slide7": "Police Montserrat et palette de couleurs d’Inside Out",
    "io.slide8": "Le site d’Inside Out affiché sur un ordinateur portable",
    "work.wif.summary": "Trois courts documentaires sur les femmes et les communautés qui font vivre le football amateur au Royaume-Uni.",

    /* ---------- Intitulés des blocs ---------- */
    "label.brief": "La demande",
    "label.weMade": "Ce que nous avons réalisé",
    "label.weDelivered": "Ce que nous avons réalisé",
    "label.wasDelivered": "Ce qui a été réalisé",
    "label.result": "Le résultat",

    "credit.client": "Client",
    "credit.production": "Production",
    "credit.crew": "Équipe",
    "credit.type": "Type de projet",
    "credit.film": "Film",
    "credit.mentorship": "Mentorat",
    "credit.publication": "Publication",

    "country.kenya": "Kenya",
    "country.nigeria": "Nigeria",
    "country.morocco": "Maroc",
    "country.senegal": "Sénégal",
    "country.drc": "République démocratique du Congo",
    "country.mali": "Mali",
    "country.uganda": "Ouganda",
    "country.drcShort": "RDC",
    "country.uk": "Royaume-Uni",

    /* ---------- Projet : FIFA ---------- */
    "fifa.intro": "Une série de courts documentaires sur la façon dont le football rassemble les personnes, renforce les communautés et reflète les multiples manières dont ce sport est célébré à travers l’Afrique : des terrains de quartier aux rassemblements entre voisins, jusqu’aux moments partagés de fierté, d’appartenance et de changement social.",
    "fifa.brief": "Créer une série de documentaires cinématographiques centrés sur l’humain, qui explorent ce que le football représente pour les personnes et les communautés à travers l’Afrique. Dans la perspective de la Coupe du monde de la FIFA 2022, les films devaient dépasser la couverture des matchs pour montrer comment ce sport façonne l’identité, les opportunités et le sentiment d’appartenance. La FIFA souhaitait des histoires fortes, des images marquantes et d’authentiques voix africaines, capables de résonner localement et de captiver le public du monde entier.",
    "fifa.made": "Nous avons repéré et développé des histoires au Kenya, au Nigeria, au Maroc et au Sénégal, avec des réalisateurs et des intervenants locaux, en assurant toute la production : de la recherche et du tournage jusqu’au montage et à la livraison finale, y compris les déclinaisons pour les réseaux sociaux. Ces films non scénarisés abordent l’émancipation des femmes par le football, l’inclusion à travers une équipe de joueurs atteints d’albinisme, l’engagement communautaire et l’héritage familial d’un club local au rayonnement mondial. Chaque histoire associe des images cinématographiques aux voix et au vécu des personnes qui en sont le cœur.",
    "fifa.result": "La série a été diffusée sur FIFA+.",
    "fifa.trailer": "Notre bande-annonce",
    "fifa.trailerTitle": "Bande-annonce d’Africa Stories",
    "fifa.watchAll": "Voir tous les épisodes d’Africa Stories",
    "fifa.stills": "Images des films",
    "fifa.stillAlt": "Un joueur en maillot rouge et blanc, extrait du film d’Africa Stories sur une équipe de joueurs atteints d’albinisme",
    "fifa.stillCaption": "Image extraite d’Africa Stories",

    /* ---------- Projet : USAID via Chemonics ---------- */
    "chemonics.brief": "Mettre en lumière les histoires humaines derrière les programmes d’agriculture, de sécurité alimentaire et de développement. Chemonics avait besoin de photographies, de vidéos et de récits à hauteur d’humain montrant l’expérience des personnes en matière d’investissement, de moyens de subsistance et de résilience, avec une attention particulière portée aux femmes, aux jeunes et aux communautés sous-représentées.",
    "chemonics.made1": "Nous avons réalisé des films, des récits de journalisme visuel et des photographies dans chacun des quatre pays (Kenya, République démocratique du Congo, Mali et Ouganda), en travaillant dans plusieurs villes et lieux pour rendre visibles les expériences locales des moyens de subsistance, de l’investissement et de la résilience.",
    "chemonics.made2": "Sur ce projet, notre équipe a pris en charge l’ensemble de la production : développement des sujets, entretiens journalistiques, photographie, tournage, montage, animation, graphiques, habillage, traductions, sous-titres et légendes. Nous avons réuni reportage, images et design en récits aboutis, de la première interview au dernier détail animé.",
    "chemonics.result": "Un ensemble de films, de récits de journalisme visuel et de photographies couvrant quatre pays, livré par une seule équipe de production coordonnée. Le travail associe reportage local, images originales, animation et visualisation de données pour rendre des sujets de développement complexes accessibles et captivants.",
    "chemonics.exploreTitle": "Découvrir les réalisations",
    "chemonics.exploreIntro": "Les exemples ci-dessous sont une sélection issue d’un projet plus large. Des films, des récits de journalisme visuel et des photographies ont été produits pour les quatre pays.",
    "chemonics.kenyaFilmTitle": "Voir le film sur le Kenya",
    "chemonics.kenyaFilmText": "Un film qui porte à l’écran les voix et le vécu des communautés.",
    "chemonics.vjTitle": "Explorer le journalisme visuel",
    "chemonics.vjText": "Découvrez un récit de la République démocratique du Congo, mêlant reportage original, photographie, film, animation et graphisme.",
    "chemonics.drcStoryAlt": "Récit sur la RDC : énergie, agriculture et espoir dans l’est du pays",
    "chemonics.photoTitle": "Voir les photographies",
    "chemonics.photoText": "Une sélection de nos photographies originales du Mali et de l’Ouganda.",
    "chemonics.drcStoryTitle": "Énergie, agriculture et espoir dans l’est de la RDC",
    "gallery.mali1": "Une femme arrose des rangs de salades au Mali",
    "gallery.mali2": "Un agriculteur entretient ses cultures dans un champ au Mali",
    "gallery.mali3": "Photographie du Mali 3 (provisoire)",
    "gallery.mali4": "Photographie du Mali 4 (provisoire)",
    "gallery.uganda1": "Une femme porte une bassine rouge sur la tête au milieu des cultures en Ouganda",
    "gallery.uganda2": "Deux employés en charlotte passent devant un mur de caisses colorées empilées, en Ouganda",
    "gallery.uganda3": "Photographie de l’Ouganda 3 (provisoire)",
    "gallery.uganda4": "Photographie de l’Ouganda 4 (provisoire)",

    /* ---------- Projet : UNDP ---------- */
    "undp.brief": "Créer des plateformes numériques accessibles pour mettre en valeur l’innovation africaine, soutenir le reporting sur le développement et aider les équipes des Nations unies à gérer leurs contenus.",
    "undp.made1": "<strong>PNUD Afrique :</strong> un site présentant 50 jeunes innovateurs africains engagés contre la COVID-19, dans le cadre de l’African Influencers for Development Initiative. Il accompagnait un magazine lancé pendant l’Assemblée générale des Nations unies en 2020.",
    "undp.made2": "<strong>TICAD :</strong> un site et un outil de reporting, développés en collaboration avec plusieurs parties prenantes, dont le ministère japonais des Affaires étrangères, la Banque mondiale et l’Union africaine.",
    "undp.made3": "<strong>UN Sahel :</strong> un site pour l’unité Sahel des Nations unies, rattachée au PNUD, accompagné d’une formation des équipes à Dakar pour l’utiliser et le maintenir.",
    "undp.result": "Des plateformes numériques pour valoriser l’innovation et rendre compte du développement, et des équipes Sahel formées pour maintenir et mettre à jour leur site.",
    "undp.site1": "PNUD Afrique : les innovateurs",
    "undp.site2": "Outil de reporting de la TICAD",
    "undp.alt1": "Page d’accueil du site du PNUD Afrique — African Influencers for Development",
    "undp.alt2": "Page d’accueil de l’outil de reporting TICAD Monitor",
    "undp.alt3": "Page d’accueil du site de la Stratégie intégrée des Nations unies pour le Sahel",
    "undp.magazineTitle": "Le magazine des innovateurs",
    "undp.magazineAlt": "Couverture du magazine Africa Innovates",
    "undp.magazineCaption": "Lancé pendant l’Assemblée générale des Nations unies, 2020",

    /* ---------- Projet : Women in Football ---------- */
    "wif.type": "Projet de développement original de Pinned Media",
    "wif.brief": "Développer une série documentaire originale célébrant les femmes et les communautés qui font vivre le football amateur au Royaume-Uni. Conçu comme un format en six épisodes, le projet explorait la pratique au quotidien, la foi, la représentation, ainsi que les personnes et les structures qui ouvrent ce sport aux femmes. L’ambition : toucher au-delà du public habituel du football grâce à des histoires intimes et proches de chacun, sur l’identité, les opportunités et l’appartenance.",
    "wif.made": "Nous avons développé le concept, trouvé les intervenantes et produit trois courts documentaires sur les femmes ordinaires dans le football, l’expérience des femmes musulmanes dans ce sport, et les structures qui créent des opportunités pour les femmes et les filles. Entre entretiens personnels, tournage d’observation et images de jeu, nous avons relié la vie sur le terrain aux personnes et aux communautés qui l’animent.",
    "wif.result": "Trois courts documentaires originaux qui ont suscité l’intérêt de diffuseurs et démontré notre capacité à trouver des intervenants marquants, à développer un format non scénarisé et à porter à l’écran des histoires de football peu représentées.",
    "wif.stillsTitle": "Images extraites des films",
    "wif.stillCaption": "Image extraite de Under Her Feet",
    "wif.keyArtAlt": "Visuel de Women in Football — Under Her Feet",
    "wif.collageAlt": "Collage des intervenantes de Under Her Feet",
    "wif.stillAlt1": "Image 1 extraite de Under Her Feet",
    "wif.stillAlt2": "Image 2 extraite de Under Her Feet",
    "wif.stillAlt3": "Image 3 extraite de Under Her Feet",
    "wif.stillAlt4": "Image 4 extraite de Under Her Feet",
    "wif.stillAlt5": "Image 5 extraite de Under Her Feet",
    "wif.stillAlt6": "Image 6 extraite de Under Her Feet",

    /* ---------- Formation ---------- */
    "training.title": "Formation et développement des talents",
    "training.intro": "Nous aidons chacun à transformer son potentiel créatif en compétences concrètes, en œuvres abouties et en nouvelles opportunités.",
    "training.partnersLabel": "Partenaires :",
    "training.platformsLabel": "Plateformes :",
    "training.cs.alt": "Atelier Creative Start (provisoire)",
    "training.cs.brief": "Ouvrir les métiers des industries créatives aux habitants issus de milieux défavorisés.",
    "training.cs.delivered": "Un programme de storytelling numérique de 10 semaines conçu par Pinned Media, associant apprentissage en ligne, ateliers en présentiel, compétences de production et mentorat individuel.",
    "training.cs.result": "Les participants ont réalisé des projets finaux et reçu un certificat ; leurs évaluations ont appuyé l’attribution de leurs bourses de fin de programme.",
    "training.mame.title": "De la photographie à un premier film publié",
    "training.mame.videoTitle": "Le premier court documentaire de Mame Cheikh Mbaye",
    "training.mame.quote": "Cette plateforme m’a permis de faire découvrir à un public international la réalité quotidienne des Sénégalais ordinaires.",
    "training.mame.watch": "Voir le film de Mame",
    "training.mame.brief": "Aider Mame Cheikh Mbaye, photographe basé à Dakar, à développer ses compétences en réalisation documentaire.",
    "training.mame.delivered": "Le mentorat d’Acquire a accompagné Mame dans le développement, le tournage et le montage de son premier court documentaire.",
    "training.mame.result": "Pin Africa a publié le film et rémunéré Mame pour son travail, reliant ainsi montée en compétences et opportunité professionnelle.",

    /* ---------- Clients ---------- */
    "clients.title": "Ils nous font confiance : ONG, marques, éditeurs et gouvernements",
    "clients.text": "Des productions internationales et des projets régionaux pour la FIFA, USAID via Chemonics, UNDP Africa et UN Sahel.",

    /* ---------- Méthode ---------- */
    "process.title": "Notre méthode",
    "process.intro": "Du premier brief à la livraison finale, une équipe coordonnée accompagne votre projet en quatre étapes claires, dans un ou plusieurs pays.",
    "process.brief.title": "Brief",
    "process.brief.text": "Nous définissons vos objectifs, votre public, votre budget, vos livrables et vos indicateurs de réussite.",
    "process.plan.title": "Préparation",
    "process.plan.text": "Nous élaborons la direction créative, documentons le sujet, constituons l’équipe et coordonnons la logistique de production.",
    "process.produce.title": "Production",
    "process.produce.text": "Nos équipes créatives et techniques mettent en œuvre l’approche convenue, avec un pilotage centralisé et un contrôle qualité à chaque étape.",
    "process.deliver.title": "Livraison",
    "process.deliver.text": "Nous finalisons, préparons et livrons les contenus pour les plateformes convenues, et accompagnons si besoin leur publication et l’évaluation de leurs performances.",

    /* ---------- Trusted by ---------- */
    "trusted.line1": "Ils nous font confiance",
    "trusted.line2": "ONG, marques, éditeurs et gouvernements",

    /* ---------- Équipe ---------- */
    "team.title": "Rencontrez l’équipe",
    "team.intro": "Notre équipe principale réunit des compétences en journalisme, en réalisation, en gestion de production, en design numérique et en technologie. Nous collaborons avec un réseau plus large de professionnels de la création, en constituant des équipes spécialisées selon les besoins de chaque projet.",
    "team.bk.role": "Fondatrice et productrice exécutive",
    "team.bk.bio": "Née au Congo, Benedicte est journaliste multimédia et productrice ; elle a notamment travaillé pour la BBC, ITN/ITV News, The Independent et New African Woman. À travers Pinned Media, Pin Africa et Acquire by Pin Africa, elle défend les voix africaines et sous-représentées. Son approche journalistique fonde notre attachement aux personnes réelles, à la finesse culturelle et à la force du récit visuel.",
    "team.bk.alt": "Portrait de Benedicte Kalombo (provisoire)",
    "team.as.role": "Producteur et chef opérateur",
    "team.as.bio": "Ayo associe image, production et développement éditorial pour créer des films qui touchent le public. À titre individuel, il a travaillé comme chef opérateur et producteur pour la Premier League et DAZN, et a acquis une expérience de terrain lors de la Coupe du monde de la FIFA au Qatar. Il met ce savoir-faire visuel et sa compréhension de la culture football au service de nos récits non scénarisés.",
    "team.as.alt": "Portrait d’Ayo Sanusi (provisoire)",
    "team.lk.role": "Directrice de production et responsable technique",
    "team.lk.bio": "Photographe à l’œil précis pour la lumière, Letitia gère la production sur le terrain et coordonne le dispositif technique. Sa connaissance des caméras et du matériel garantit que chaque équipe dispose des outils et du soutien nécessaires pour donner vie au récit.",
    "team.lk.alt": "Portrait de Letitia Kamayi (provisoire)",
    "team.jd.role": "Responsable des opérations de production",
    "team.jd.bio": "Janette veille à l’organisation des productions en coulisses : budgets, suivi des projets, coordination des lieux, des équipes et des échanges avec les clients. Elle apporte la planification et le pilotage qui permettent à nos équipes de travailler sans accroc d’un lieu à l’autre.",
    "team.jd.alt": "Portrait de Janette Daramy (provisoire)",
    "team.ex.role": "Développeur web et designer numérique",
    "team.ex.bio": "Entre design de marque et développement web, Exaucé accompagne les projets de l’idée initiale à la livraison finale. Depuis 2020, il travaille avec des clients variés, pour qui il conçoit des identités visuelles, des systèmes de marque et des sites web accessibles. Il met cette double expertise, créative et technique, au service de Pinned Media, où il crée des expériences numériques qui allient singularité visuelle, fonctionnalité et performance.",
    "team.ex.alt": "Portrait d’Exaucé",

    /* ---------- Contact ---------- */
    "contact.title": "Construisons un projet qui a du sens.",
    "contact.intro": "Vous préparez une production, une campagne de communication ou un projet numérique ? Parlez-nous de vos objectifs et de la manière dont nous pouvons vous aider à les concrétiser.",
    "contact.cta": "Parlons de votre projet",
    "contact.portfolio": "Découvrir le portfolio de Benedicte",

    /* ---------- Confidentialité ---------- */
    "privacy.placeholder": "[Politique de confidentialité à fournir et à valider]"
  };

  var DICT = { fr: FR };
  var SUPPORTED = ["en", "fr"];
  var STORAGE_KEY = "pm-lang";
  var ATTRS = [
    ["data-i18n-alt", "alt"],
    ["data-i18n-aria-label", "aria-label"],
    ["data-i18n-title", "title"],
    ["data-i18n-content", "content"]
  ];

  var params = new URLSearchParams(window.location.search);
  var isPreview = params.has("preview");
  var current = "en";

  /* Texte anglais d'origine, conservé pour pouvoir revenir à l'anglais */
  var originals = new WeakMap();

  function remember(el, prop, value) {
    var store = originals.get(el);
    if (!store) {
      store = {};
      originals.set(el, store);
    }
    if (!(prop in store)) store[prop] = value;
    return store[prop];
  }

  function lookup(key, lang) {
    if (lang === "en") return null;
    var dict = DICT[lang];
    if (dict && Object.prototype.hasOwnProperty.call(dict, key)) return dict[key];
    if (isPreview) console.warn("[i18n] Clé manquante (" + lang + ") : " + key);
    return null;
  }

  /* Applique la langue à un conteneur (document, modale, contenu cloné…) */
  function apply(root, lang) {
    lang = lang || current;
    root = root || document;

    var nodes = root.querySelectorAll("[data-i18n]");
    nodes.forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var isTitle = el.tagName === "TITLE";
      var en = remember(el, "html", isTitle ? el.textContent : el.innerHTML);
      var value = lookup(key, lang);
      var next = value == null ? en : value;
      if (isTitle) {
        if (el.textContent !== next) el.textContent = next;
      } else if (el.innerHTML !== next) {
        el.innerHTML = next;
      }
    });

    ATTRS.forEach(function (pair) {
      root.querySelectorAll("[" + pair[0] + "]").forEach(function (el) {
        var key = el.getAttribute(pair[0]);
        var en = remember(el, pair[1], el.getAttribute(pair[1]) || "");
        var value = lookup(key, lang);
        el.setAttribute(pair[1], value == null ? en : value);
      });
    });
  }

  /* Renvoie la traduction d'une clé pour du texte généré en JS */
  function t(key, fallback) {
    var value = lookup(key, current);
    return value == null ? fallback : value;
  }

  function updateSwitches() {
    document.querySelectorAll(".lang-switch__btn").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang") === current));
    });
  }

  function setLang(lang, options) {
    options = options || {};
    if (SUPPORTED.indexOf(lang) === -1) lang = "en";
    current = lang;
    document.documentElement.lang = lang;
    apply(document, lang);
    updateSwitches();

    if (options.persist !== false) {
      try {
        window.localStorage.setItem(STORAGE_KEY, lang);
      } catch (e) {
        /* stockage indisponible (navigation privée, file://…) : on ignore */
      }
    }

    document.dispatchEvent(new CustomEvent("pm:langchange", { detail: { lang: lang } }));
  }

  function initialLang() {
    var fromUrl = params.get("lang");
    if (fromUrl && SUPPORTED.indexOf(fromUrl) !== -1) return fromUrl;
    try {
      var stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored && SUPPORTED.indexOf(stored) !== -1) return stored;
    } catch (e) {
      /* ignore */
    }
    return "en";
  }

  /* API publique utilisée par main.js */
  window.PMi18n = {
    apply: function (root) { apply(root, current); },
    t: t,
    setLang: setLang,
    getLang: function () { return current; },
    isPreview: isPreview
  };

  function init() {
    document.addEventListener("click", function (event) {
      var btn = event.target.closest(".lang-switch__btn");
      if (!btn) return;
      setLang(btn.getAttribute("data-lang"));
    });

    var lang = initialLang();
    if (lang !== "en") {
      setLang(lang, { persist: params.has("lang") });
    } else {
      updateSwitches();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
