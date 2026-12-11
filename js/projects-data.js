/**
 * PROJECTS DATA — Portfolio Paul Lamouret
 * ─────────────────────────────────────────
 * Chaque projet est un objet avec :
 *   id         : slug utilisé dans l'URL (?id=mon-projet)
 *   number     : numéro affiché (ex: '01')
 *   title      : titre principal (Oswald, affiché en grand)
 *   subtitle   : sous-titre ou tagline
 *   category   : catégorie affichée dans le meta strip
 *   year       : année du projet
 *   role       : rôle de Paul sur ce projet
 *   tools      : outils / logiciels utilisés
 *   heroImage  : image de fond du héros (chemin relatif depuis la racine)
 *   description: résumé court (affiché dans le meta strip)
 *   content    : tableau de blocs de contenu (voir types ci-dessous)
 *
 * TYPES DE BLOCS DISPONIBLES :
 * ─────────────────────────────
 * { type: 'text',    value: '<p>HTML...</p>' }
 * { type: 'image',   src: './uploads/...', caption: '...' }
 * { type: 'gallery', images: [{ src, caption }, ...] }
 *   — ≤ 3 images → grille statique portrait (3 colonnes)
 *   — > 3 images → carrousel avec flèches ← Préc. / Suiv. →
 * { type: 'video',   src: 'https://www.youtube.com/embed/VIDEO_ID', caption: '...' }
 * { type: 'quote',   text: '...', author: '...' }   ← author optionnel
 *
 * ⚠ NE PLUS UTILISER : image-duo → remplacé par gallery
 */

const PROJECTS_DATA = [

  {
    id: 'broken-timepiece',
    number: '14',
    title: 'The Broken Timepiece',
    subtitle: 'Survival Horror',
    category: 'Jeu Vidéo',
    year: '2024',
    role: 'Producer · Directeur Créatif',
    tools: 'Unreal Engine 5 · Photoshop',
    heroImage: './uploads/BrokenTimepiece_hero.webp',
    description: 'The Broken Timepiece est un survival horror psychologique. Vous incarnez un personnage amnésique et vous avancez en explorant, en résolvant des énigmes. J\'en suis producer et directeur créatif, sur Unreal Engine 5.',
    content: [
      {
        type: 'text',
        value: `<p>Dans ce <strong>survival horror</strong>, vous incarnez un personnage amnésique qui se réveille dans une maison abandonnée. Très vite, une entité mystérieuse et menaçante commence à le poursuivre. Elle cherche justice pour des événements passés.</p><p>Pour avancer et survivre, il faut résoudre des énigmes et explorer les secrets cachés dans cette demeure. Chaque découverte vous plonge dans des scènes du passé, et la vérité sur ces événements tragiques se dévoile peu à peu.</p>`
      },
      {
        type: 'image',
        src: './uploads/BrokenTimepiece_hero.webp',
        caption: 'The Broken Timepiece — Direction Artistique'
      },
      {
        type: 'text',
        value: `<h3>À la Recherche de Vos Souvenirs</h3><p>Votre personnage est amnésique et doit survivre dans un monde inquiétant, où chaque recoin cache un nouveau mystère. Vous explorez des lieux <strong>hantés par des souvenirs oubliés</strong> et vous cherchez la vérité, tout en échappant à une entité qui vous traque sans relâche.</p>`
      },
      {
        type: 'text',
        value: `<h3>Exploration & Résolution d'Énigmes</h3><p>Chaque pièce, chaque objet trouvé est un morceau du puzzle. Les énigmes sont liées à des fragments de mémoire : en les résolvant, vous débloquez de nouvelles zones et vous avancez dans l'histoire.</p><p>Vos choix influent sur votre survie et sur le destin du personnage.</p>`
      },
      {
        type: 'text',
        value: `<h3>Production</h3><p><strong>Projet :</strong> Titre indépendant en développement depuis 2023 <br><strong>Équipe :</strong> The Project — 8+ contributeurs <br><strong>Statut :</strong> Développement avancé (2024-2026)</p><p>Sur ce projet, je suis producer et directeur créatif. Je m'occupe de la vision créative, de la direction artistique, du pilotage technique et de la gestion de l'équipe, qui regroupe plusieurs métiers.</p><a href="https://www.asso-theproject.com/the-broken-timepiece.html" target="_blank" rel="noopener noreferrer" class="detail-link"><span>Découvrir le projet</span><i class="fas fa-arrow-right"></i></a>`
      }
    ]
  },

  {
    id: 'conference-tedx',
    number: '01',
    title: 'Conférence',
    subtitle: 'Les Métavers peuvent-ils transformer le Télétravail ?',
    category: 'Vidéo',
    year: '2023',
    role: 'Chef de Projet · Motion Designer',
    tools: 'After Effects · Premiere Pro',
    heroImage: './uploads/Conference-TEDx-7MRl.webp',
    description: 'Une conférence construite avec les codes des TEDx, autour d\'une question : les métavers peuvent-ils transformer notre conception du télétravail ? J\'ai géré le projet et réalisé les animations.',
    content: [
      {
        type: 'text',
        value: `<p>Cette conférence parle de télétravail, vu à travers les environnements immersifs et les métavers. Elle s'appuie sur les théories du management moderne et sur l'évolution des modes de travail, et pose une question : <strong>comment les mondes virtuels redéfinissent-ils l'espace professionnel et la collaboration ?</strong></p><p>La recherche mélange une analyse théorique, fondée sur les principes du management et de l'innovation organisationnelle, et une réflexion sur les infrastructures technologiques qui émergent et sur leur adoption en entreprise.</p>`
      },
      {
        type: 'image',
        src: './uploads/Conference-TEDx-7MRl.webp',
        caption: 'Conférence — Les Métavers et le Télétravail'
      },
      {
        type: 'video',
        src: 'https://www.youtube.com/embed/pHHrabRV73Y',
        caption: 'Conférence TEDx — Les Métavers et le Télétravail'
      },
      {
        type: 'text',
        value: `<h3>Production & Format</h3><p><strong>Contexte :</strong> Mémoire de fin de Bachelor (2023) <br><strong>Format :</strong> Conférence-vidéo inspirée des codes TEDx <br><strong>Captation :</strong> Grymm Visual Storyteller <br><strong>Post-production :</strong> After Effects + Premiere Pro</p><p>Le défi créatif : transformer une recherche théorique en <strong>storytelling immersif</strong> plutôt qu'en présentation académique classique. La vidéo devait répondre à trois défis à la fois : la richesse du contenu, l'engagement du public et l'accessibilité des médias.</p>`
      }
    ]
  },

  {
    id: 'pixelwear',
    number: '02',
    title: 'Pixelwear',
    subtitle: 'Créer, échanger et vendre des tenues pour vos avatars',
    category: 'Web/Digital',
    year: '2023',
    role: 'UI/UX Designer · Chef de Projet',
    tools: 'Figma · Illustrator · After Effects',
    heroImage: './uploads/PixelWear_hero.webp',
    description: 'Pixelwear est une plateforme e-commerce où l\'on crée, échange et vend des tenues numériques pour avatars dans les métavers. J\'y ai travaillé sur l\'UI/UX et la gestion de projet.',
    content: [
      {
        type: 'text',
        value: `<p><strong>PixelWear</strong> est une plateforme e-commerce de biens numériques, plus précisément de vêtements et d'accessoires d'avatar pour les environnements immersifs. Le projet part d'un besoin qui n'était pas couvert : il n'existait pas d'écosystème unifié et interopérable pour les vêtements virtuels.</p><p>La plateforme s'appuie sur l'<strong>API Ready Player Me</strong> pour s'intégrer à quarante métavers majeurs (VRChat, Spatial, HiberWorld, etc.). L'utilisateur peut concevoir, acheter, vendre et porter ses créations numériques sans friction.</p><p>On y trouve un <strong>éditeur graphique 3D intuitif</strong>, utilisable sans connaissances techniques, une garde-robe numérique personnalisée et un système de fidélité qui encourage l'engagement sur la durée.</p>`
      },
      {
        type: 'gallery',
        images: [
          { src: './uploads/Moodboard_PixelWear.webp',  caption: 'Pixelwear — Moodboard' },
          { src: './uploads/PixealWear--portfolio-paul-lamouret-4ulj.webp', caption: 'Pixelwear — Vue 1' },
          { src: './uploads/PixealWear2--portfolio-paul-lamouret-wVlI.webp', caption: 'Pixelwear — Vue finale' }
        ]
      },
      {
        type: 'video',
        src: 'https://www.youtube.com/embed/TsRx0_10LnM',
        caption: 'Pixelwear — Présentation du projet'
      },
      {
        type: 'text',
        value: `<h3>Contexte de Production</h3><p>Pixelwear a été développé en <strong>2023</strong>, dans le cadre d'un projet entrepreneurial qui simulait la création d'une startup innovante.</p><p><strong>Mes responsabilités :</strong> <br>— Conception UX/UI (Figma) et architecture produit <br>— Stratégie de positionnement marché <br>— Direction générale et timeline du projet</p><p>Le projet avait trois enjeux : <strong>identifier</strong> un marché émergent mal servi, <strong>concevoir</strong> une proposition technique viable et <strong>produire</strong> des assets visuels convaincants (prototypes interactifs, animations, présentations).</p>`
      }
    ]
  },

  {
    id: 'e-sentiellle',
    number: '03',
    title: 'E-sentiellle',
    subtitle: 'Le désodorisant connecté qui s\'adapte à votre vie.',
    category: 'Vidéo',
    year: '2021',
    role: 'Réalisateur · Motion Designer',
    tools: 'After Effects · Premiere Pro',
    heroImage: './uploads/E-sentielle-blog-portflio---paul-lamouret-WKd2.webp',
    description: 'Un spot publicitaire pour E-sentiellle, le désodorisant intelligent qui diffuse les parfums de votre choix selon votre mode de vie. J\'en ai assuré la réalisation et le motion design.',
    content: [
      {
        type: 'text',
        value: `<p>Imaginez un intérieur qui sent toujours bon, sans effort. Avec <strong>E-Sentielle</strong>, le désodorisant intelligent, vous choisissez vos parfums préférés depuis votre smartphone et vous programmez leur diffusion selon vos besoins.</p><p>Un dîner improvisé ? Une soirée en amoureux ? Ou encore une erreur de nettoyage ? E-Sentielle ajuste l'ambiance olfactive à chaque moment. Grâce à ses capteurs, il ne s'active que quand vous en avez besoin.</p><p><strong>E-Sentielle : Le Parfum au Naturel.</strong></p>`
      },
      {
        type: 'image',
        src: './uploads/E-sentielle-blog-portflio---paul-lamouret-WKd2.webp',
        caption: 'E-sentiellle — Spot Publicitaire'
      },
      {
        type: 'video',
        src: 'https://www.youtube.com/embed/GGJdQ8L9AHk',
        caption: 'E-sentiellle — Spot Publicitaire'
      },
      {
        type: 'text',
        value: `<h3>Production</h3><p><strong>Année :</strong> 2021 (L3) <br><strong>Format :</strong> Spot publicitaire < 2 min, tournage monolocal <br><strong>Casting :</strong> Natte You, Ludovic Coutaud, Joëlle Haddad, Patrick Dupain, Moussa Kobzili, Laura Cezar</p><p>Le défi était assez particulier : raconter ce que le produit apporte (confort et technologie) en <strong>90 secondes sans dialogue</strong>, uniquement avec la mise en scène et la force de l'image.</p><p>Le résultat est un film de marque fluide et accessible, diffusé dans le cadre académique.</p>`
      }
    ]
  },

  {
    id: 'streeemote',
    number: '04',
    title: 'Streeemote',
    subtitle: 'Extension Twitch — Retransmettre les émotions en génération procédurale',
    category: 'Web/Digital',
    year: '2022',
    role: 'Chef de Projet · UX Designer',
    tools: 'Figma · JavaScript · After Effects',
    heroImage: './uploads/-120877374-gettyimages-1232608943-jYfw.webp',
    description: 'Streeemote retransmet les émotions d\'un live Twitch sous forme d\'emotes en génération procédurale, directement dans le tchat. J\'ai piloté le projet et conçu l\'expérience utilisateur.',
    content: [
      {
        type: 'text',
        value: `<p><strong>Streeemote</strong> est une extension Twitch qui génère des emotes personnalisées à partir du sentiment émotionnel d'un stream en direct. L'idée : transformer les émotions collectives du chat (et du streamer) en ressources visuelles uniques et éphémères.</p><p>L'intérêt est double. Pour Twitch, on parle de rétention d'audience et de différenciation. Pour les streamers et les viewers, c'est une participation en direct plus riche.</p>`
      },
      {
        type: 'text',
        value: `<h3>Mécanisme Technique</h3><p>Un algorithme propriétaire analyse plusieurs signaux en temps réel : le sentiment du texte du chat, les patterns de réaction, l'engagement des viewers et la dynamique du stream. Ces données alimentent un moteur de génération procédurale d'émotes, qui produit en continu de nouvelles variantes.</p><p>Au final, les utilisateurs disposent d'un vocabulaire visuel qui évolue, unique à chaque session, et qui reflète l'atmosphère du direct.</p>`
      },
      {
        type: 'image',
        src: './uploads/-120877374-gettyimages-1232608943-jYfw.webp',
        caption: 'Streeemote — Extension Twitch'
      },
      {
        type: 'text',
        value: `<h3>Conception & Innovation</h3><p><strong>Contexte :</strong> Séminaire M1 (2022) <br><strong>Brief :</strong> Inventer un dispositif inédit pour transmettre l'émotion <br><strong>En partenariat :</strong> Vivien André</p><p>L'intuition de départ : plutôt que de <strong>traduire</strong> l'émotion en symboles figés (les emojis), la <strong>générer dynamiquement</strong> pour qu'elle reste authentique, vivante et liée à chaque moment. Twitch, une plateforme très émotionnelle par nature, était l'application idéale.</p>`
      }
    ]
  },

  {
    id: 'dooh-ready-player',
    number: '05',
    title: 'Campagne DOOH',
    subtitle: 'La campagne DOOH 3.0 pour Ready Player Two',
    category: 'Web/Digital',
    year: '2022',
    role: 'Directeur Artistique',
    tools: 'After Effects · Illustrator · Photoshop',
    heroImage: './uploads/Banniere-emvd.webp',
    description: 'Une campagne 360° transmédia pour la sortie fictive de Ready Player Two : dispositifs DOOH, événement à la Gaîté Lyrique et expérience immersive. J\'en étais directeur artistique.',
    content: [
      {
        type: 'text',
        value: `<p>En réponse à un appel à projet fictif, j'ai conçu une <strong>campagne 360° transmédia</strong> pour le lancement du film <em>Ready Player Two</em>. La stratégie réunit des dispositifs DOOH (affichage numérique urbain), une activation dans des lieux publics (la Gaîté Lyrique) et des actions digitales.</p><p>L'objectif : plonger le public progressivement dans l'univers du film grâce à plusieurs points de contact, du marketing sur les réseaux sociaux aux expériences AR, avec l'Île-de-France comme cible principale.</p>`
      },
      {
        type: 'text',
        value: `<h3>Plan de Campagne</h3><p>La campagne se déroule en trois phases :</p><p><strong>Phase 1 (J-2 semaines)</strong> : teasers sur les réseaux sociaux et campagne print (métros, bus, bornes numériques), pour créer l'attente.</p><p><strong>Phase 2 (J-1 jour)</strong> : événement physique d'avant-première, avec des activations immersives et la distribution d'avatars personnalisés.</p><p><strong>Phase 3 (J+1 à J+30)</strong> : exposition "The OASIS Experience" en galerie, filtres AR Instagram/Snapchat et présence dans les cinémas (affichage interactif).</p><p>Le fil conducteur : faire découvrir l'univers virtuel par une expérience physique progressive, qui aboutit à une expérience numérique immersive.</p>`
      },
      {
        type: 'gallery',
        images: [
          { src: './uploads/Moodboard_DOOH.webp',       caption: 'Moodboard inspirationnel' },
          { src: './uploads/Affiche-Metro-1-qHdG.webp', caption: 'Affiche Métro — Format 1' },
          { src: './uploads/Afiche-Metro-2-JxXA.webp',  caption: 'Affiche Métro — Format 2' },
          { src: './uploads/Afiche-Metro-3-tP82.webp',  caption: 'Affiche Métro — Format 3' },
          { src: './uploads/Bornes-Metro-pJ7y.webp',    caption: 'Bornes Métro' }
        ]
      },
      {
        type: 'text',
        value: `<h3>Contexte & Résultats</h3><p><strong>Projet d'étude :</strong> M1 (2022) <br><strong>Co-direction :</strong> Ludmilla Fiore <br><strong>Exercice :</strong> Réponse RFP (Request For Proposal) complexe en environnement académique</p><p>L'objectif pédagogique : travailler trois compétences majeures, la <strong>stratégie narrative</strong>, le <strong>storytelling transmédia</strong> et la <strong>gestion budgétaire</strong> appliquée.</p><p>Le jury a remarqué le projet, d'où sa place ici comme cas d'école en stratégie marketing 360°.</p>`
      },
      {
        type: 'text',
        value: `<div style="margin-top: 40px; padding-top: 40px; border-top: 1px solid var(--grey-light);"><a href="./uploads/files/DOOH_PDF.pdf" download target="_blank" rel="noopener noreferrer" class="detail-link"><span>Télécharger le brief complet (PDF)</span><i class="fas fa-download" style="font-size:11px;"></i></a></div>`
      }
    ]
  },

  {
    id: 'mob-e',
    number: '06',
    title: 'Möb-e',
    subtitle: 'Le site e-commerce responsable',
    category: 'Web/Digital',
    year: '2023',
    role: 'UI/UX Designer · Chef de Projet',
    tools: 'WordPress · Figma · Photoshop',
    heroImage: './uploads/Mob-e_hero.webp',
    description: 'Möb-e est une plateforme e-commerce éco-responsable, réalisée sous WordPress. Stratégie de communication, gestion de projet, UI/UX et intégration complète : j\'ai suivi le projet de bout en bout.',
    content: [
      {
        type: 'text',
        value: `<p>En réponse à un <strong>appel d'offres fictif</strong>, je devais créer sous WordPress une plateforme e-commerce où différentes start-up ou entreprises <em>Tech for Good</em> pourraient vendre leurs produits. Ma prestation comprenait aussi toute la <strong>stratégie de communication marketing</strong> autour des démarches écoresponsables, ainsi que la gestion de projet.</p>`
      },
      {
        type: 'text',
        value: `<h3>Scénario</h3><p>Notre agence digitale a été contactée par <strong>Nathan KIPASS</strong>, fondateur de Möbius, une entreprise qui veut « changer la façon de penser et de consommer des Français ». Depuis 10 ans, elle conçoit des coffrets pédagogiques pour sensibiliser élèves, étudiants et dirigeants à une consommation plus responsable.</p><p>Les dirigeants de Möbius veulent lancer une nouvelle marque, <strong>Möb-e</strong>, avec une boutique e-commerce qui vend uniquement des produits « utiles » et durables. L'objectif principal : <strong>limiter la consommation d'énergie</strong> et réduire au maximum les déchets produits par les consommateurs.</p><p>Des produits comme <em>Groundfridge, Everloop, Oquari</em> ou <em>Reuse</em> devaient figurer sur le site. Ils ont un point commun : ils sont durables et préservent l'environnement, même si leurs fabricants sont tous différents.</p>`
      },
      {
        type: 'gallery',
        images: [
          { src: './uploads/Moodboard_Mob-e.webp',        caption: 'Moodboard inspirationnel' },
          { src: './uploads/Mockup-Insta2-lbtA.webp',       caption: 'Mockup Instagram — Format 2' },
          { src: './uploads/Mockup-Insta-3yKU.webp',        caption: 'Mockup Instagram' },
          { src: './uploads/maquette-Facebook-clBT.webp',   caption: 'Maquette Facebook' },
          { src: './uploads/maquette-twitter-Cptc.webp',    caption: 'Maquette Twitter' }
        ]
      },
      {
        type: 'text',
        value: `<h3>Responsabilités & Réalisations</h3><p><strong>Scope de projet :</strong> Responsabilité unique, périmètre complet</p><p>J'ai fait l'audit stratégique, la conception UX/UI, la gestion de projet, la création graphique (branding, mockups réseaux) et la stratégie digitale.</p><p><strong>Timeline :</strong> 6 semaines (cadre académique, RNCP 6)</p><p><strong>Livrables :</strong> Book de conception, plan de communication détaillé, présentation écosystème produit, maquettes WordPress, stratégie et mockups réseaux sociaux.</p>`
      },
      {
        type: 'text',
        value: `<div style="margin-top: 40px; padding-top: 40px; border-top: 1px solid var(--grey-light);"><a href="./uploads/files/Mob-e_PDF.pdf" download target="_blank" rel="noopener noreferrer" class="detail-link"><span>Télécharger le brief complet (PDF)</span><i class="fas fa-download" style="font-size:11px;"></i></a></div>`
      }
    ]
  },

  {
    id: 'jdr-zaun',
    number: '07',
    title: 'JDR',
    subtitle: 'Zaun sous Haute Tension',
    category: 'Jeu Vidéo',
    year: '2023',
    role: 'DA · Game Designer · Dev Front-end',
    tools: 'Photoshop · Illustrator · HTML · CSS · JavaScript',
    heroImage: './uploads/BG-Home-N6Eq.webp',
    description: 'Un JDR basé sur l\'univers de League of Legends. En une semaine de workshop, j\'ai réalisé les backgrounds, le game design et la web app front-end.',
    content: [
      {
        type: 'text',
        value: `<p>Un workshop intense d'une semaine (M1), qui mêlait <strong>game design</strong> et <strong>développement front-end</strong> dans l'univers de <strong>League of Legends</strong>. L'équipe comptait 15 personnes, réparties en pôles thématiques.</p><p>Ma contribution : le design complet du JDR de table, l'architecture du gameplay et le développement d'une web app asynchrone (HTML/CSS/JS) pour gérer les personnages et les quêtes en temps réel.</p>`
      },
      {
        type: 'text',
        value: `<h3>Setting : Piltover & Zaun</h3><p><strong>Piltover</strong> est la cité du progrès technologique (Hextech). <strong>Zaun</strong> est une métropole marginalisée qui développe sa propre techno-chimie. Cette dualité crée de la tension politique, des conflits socio-économiques et des occasions dramaturgiques. Les joueurs naviguent entre ces deux univers comme agents de changement, détectives ou révolutionnaires.</p><p>Le système de JDR s'inspire des mécaniques du jeu de rôle traditionnel, adaptées à l'univers de LoL : jets de compétences, narration collaborative, progression de personnage.</p>`
      },
      {
        type: 'gallery',
        images: [
          { src: './uploads/BG-Home-N6Eq.webp',      caption: 'Zaun — Vue principale' },
          { src: './uploads/BG-Piltover-IhT2.webp',  caption: 'Piltover' },
          { src: './uploads/BG-Bar-EHSP.webp',        caption: 'The Bar' },
          { src: './uploads/BG-Zaun-uPQU.webp',       caption: 'Zaun City' },
          { src: './uploads/BG-Home-8Xxa.webp',       caption: 'Zaun — Variante' }
        ]
      },
      {
        type: 'text',
        value: `<h3>Contexte de Production</h3><p><strong>Format :</strong> Séminaire intensif M1 — une semaine de travail continu <br><strong>Brief :</strong> JDR grandeur nature sur campus <br><strong>Équipe :</strong> 15 contributeurs en pôles spécialisés</p><p>Pôles : Game Design · Scénario · UI/UX · Direction Artistique · Gestion de Projet</p><p>L'exercice recrée les conditions d'une vraie production : <strong>une contrainte de temps extrême</strong>, <strong>une équipe hétéroclite</strong> et <strong>une coordination dense</strong>. C'était un intensif de gestion et de créativité.</p>`
      }
    ]
  },

  {
    id: 'charte-graphique',
    number: '08',
    title: 'Charte Graphique',
    subtitle: 'Refonte de l\'identité visuelle — Langage & Intégration',
    category: 'Infographie',
    year: '2021',
    role: 'Graphiste · Directeur Artistique',
    tools: 'InDesign · Illustrator · Photoshop',
    heroImage: './uploads/Langage-Integration-Portfolio-Paul-LAMOURET-Ia1m.webp',
    description: 'Une refonte complète de la charte graphique de l\'association Langage & Intégration (APAJH) : logo, déclinaisons et papeterie pour 7 établissements. J\'étais graphiste et directeur artistique.',
    content: [
      {
        type: 'text',
        value: `<p><strong>Langage & Intégration – APAJH</strong> est une organisation médico-sociale qui accueille plus de 600 enfants et adolescents sourds ou DYS dans 7 établissements d'Île-de-France et Oise.</p>
        <p><strong>Mission :</strong> insertion socio-professionnelle et défense des valeurs citoyennes.</p>
        <p><strong>Mandat :</strong> refondre complètement le système d'identité visuelle existant, devenu obsolète et incomplet. Livrables : un design système complet, des déclinaisons du logo pour les 7 établissements et une papeterie normalisée (carte de visite, en-têtes, correspondance).</p>`
      },
      {
        type: 'gallery',
        images: [
          { src: './uploads/Langage-Integration-Portfolio-Paul-LAMOURET-Ia1m.webp', caption: 'Vue d\'ensemble' },
          { src: './uploads/Charte-Graphique-Page-04-3FXu.webp', caption: 'Page 04' },
          { src: './uploads/Charte-Graphique-Page-06-QW5F.webp', caption: 'Page 06' },
          { src: './uploads/Charte-Graphique-Page-08-lldt.webp', caption: 'Page 08' },
          { src: './uploads/Charte-Graphique-Page-09-d7Y0.webp', caption: 'Page 09' },
          { src: './uploads/Charte-Graphique-Page-10-u9U1.webp', caption: 'Page 10' },
          { src: './uploads/Charte-Graphique-Page-11-8tLO.webp', caption: 'Page 11' }
        ]
      },
      {
        type: 'text',
        value: `<h3>Déploiement</h3>
        <p><strong>Première mission :</strong> Prestataire indépendant graphiste (2021)</p>
        <p><strong>Livrables :</strong> <br>— Logo principal + variantes monochromes (7 établissements) <br>— Charte typographique complète <br>— Applications papeterie (cartes visite, en-têtes, correspondance) <br>— Signalétique interne et badges</p><p>Cette identité visuelle est celle que l'association a gardée pendant les cinq années suivantes.</p>`
      }
    ]
  },

  {
    id: 'r2d2-black-star',
    number: '09',
    title: 'R2D2',
    subtitle: 'Beyond the Black Star',
    category: 'Motion Design',
    year: '2021',
    role: 'Motion Designer · Réalisateur',
    tools: 'After Effects · Premiere Pro · Photoshop',
    heroImage: './uploads/R2D2-Black-Star-afGs.webp',
    description: 'Un trailer en motion design 3D pour la série Disney+ R2D2: Beyond the Black Star. J\'en ai assuré la réalisation et le motion design.',
    content: [
      {
        type: 'text',
        value: `<p>En réponse à un appel d'offres fictif, au 3e trimestre de ma 3e année de licence, j'ai réalisé le <strong>trailer en motion design 3D</strong> de la nouvelle série de <strong>Disney Plus</strong> : <em>R2D2: Beyond the Black Star</em>.</p><p>Je me suis occupé de <strong>toutes les animations des personnages</strong>, du <strong>sound design</strong> et de la <strong>composition graphique</strong>. Seuls les assets 3D utilisés dans ce trailer de 30 secondes m'ont été fournis.</p>`
      },
      {
        type: 'image',
        src: './uploads/R2D2-Black-Star-afGs.webp',
        caption: 'R2D2 — Beyond the Black Star'
      },
      {
        type: 'video',
        src: 'https://www.youtube.com/embed/TF4KJOQkfV4',
        caption: 'R2D2 — Beyond the Black Star (Trailer)'
      },
      {
        type: 'text',
        value: `<h3>Production & Contraintes</h3><p><strong>Contexte :</strong> Projet d'étude L3 — appel fictif studio <br><strong>Outils :</strong> After Effects CC (3D Elements) · Photoshop · Composition post-production</p><p><strong>Contrainte majeure :</strong> 30 secondes d'animation finalisée, avec une deadline exigeante.</p><p>J'ai fait un choix assumé : privilégier des <strong>animations primaires cinématiques</strong> plutôt que des boucles d'effets complexes.</p>`
      }
    ]
  },

  {
    id: 'reliquia',
    number: '10',
    title: 'Reliquia',
    subtitle: 'The Immortality Stone',
    category: 'Jeu Vidéo',
    year: '2023',
    role: 'Producer · Directeur Créatif',
    tools: 'Unity · Photoshop · Illustrator',
    heroImage: './uploads/Reliquia_hero.webp',
    description: 'Reliquia est un jeu d\'aventure et d\'énigmes développé par The Project. Vous incarnez William Winchester et vous percez le mystère de la Pierre de l\'Immortalité. J\'en suis producer et directeur créatif.',
    content: [
      {
        type: 'text',
        value: `<p><strong>Reliquia : The Immortality Stone</strong> est un jeu d'aventure et d'énigmes en low poly. Vous incarnez <strong>William Winchester</strong>, un étudiant en archéologie qui veut découvrir la vérité sur la disparition de ses parents, partis à la recherche de la pierre de l'immortalité.</p><p>Vous explorez les <strong>catacombes de Paris</strong>, vous utilisez votre pierre magique et ses pouvoirs pour percer le mystère. Aux côtés de David et Roxane, vous progressez dans les profondeurs historiques de la capitale.</p>`
      },
      {
        type: 'image',
        src: './uploads/Reliquia_hero.webp',
        caption: 'Reliquia — The Immortality Stone'
      },
      {
        type: 'video',
        src: 'https://www.youtube.com/embed/1nfFoxAAWDY',
        caption: 'Reliquia — The Immortality Stone (Gameplay)'
      },
      {
        type: 'text',
        value: `<h3>Exploration des Catacombes</h3><p>Reliquia vous emmène au cœur des <strong>catacombes souterraines de Paris</strong>. Vous devenez chercheur de la <strong>Fondation Archéologie Winchwood</strong>, vous résolvez des énigmes et vous découvrez les secrets cachés dans ces profondeurs.</p><p>Chaque corridor, chaque chambre apporte une nouvelle pièce du puzzle qui mène à la vérité sur la pierre de l'immortalité.</p>`
      },
      {
        type: 'text',
        value: `<h3>La Magie au Service de l'Exploration</h3><p>La <strong>palette de pouvoirs magiques</strong> est votre principal atout. À vous de choisir le bon sortilège au bon moment : vous défendre, combattre ou vous échapper d'une situation dangereuse. Le gameplay a été pensé pour une prise en main intuitive, avec de l'exploration, des énigmes et de l'action qui se complètent.</p>`
      },
      {
        type: 'text',
        value: `<h3>Production & Disponibilité</h3><p><strong>Statut :</strong> Projet terminé — Version LTS disponible <br><strong>Durée de jeu :</strong> 35 à 45 minutes <br><strong>Équipe :</strong> The Project — 12 contributeurs <br><strong>Développement :</strong> 2020–2023</p><p>Sur ce projet, je suis producer et directeur créatif : je m'occupe de la direction artistique, de la vision design, du pilotage technique et de la gestion de l'équipe.</p><p>Reliquia est une démo jouable qui donne une idée de notre façon de construire des expériences narratives.</p><a href="https://www.asso-theproject.com/Landing-Page-Reliquia-The-Immortality-Stone.html" target="_blank" rel="noopener noreferrer" class="detail-link"><span>Découvrir le projet</span><i class="fas fa-arrow-right"></i></a>`
      }
    ]
  },

  {
    id: 'kinetic-beastars',
    number: '11',
    title: 'Kinetic Typographie',
    subtitle: 'Opening Beastars — Wildside',
    category: 'Motion Design',
    year: '2021',
    role: 'Motion Designer',
    tools: 'After Effects · Illustrator',
    heroImage: './uploads/Beastars_project.webp',
    description: 'Une animation en kinetic typography de 1 min 30 sur Wildside, la chanson de l\'anime Beastars. J\'ai réalisé le motion design.',
    content: [
      {
        type: 'text',
        value: `<p>Lors d'un examen du semestre 1 de ma <strong>3e année de Bachelor</strong>, nous devions choisir une chanson et créer toute l'animation en <strong>kinetic typography</strong> sur 1:30 minute. Par chance, <em>Wildside</em>, de l'anime Beastars, avait déjà exactement cette durée.</p><p>La contrainte principale : réaliser la vidéo en <strong>une semaine</strong>. Comme j'étais en alternance en parallèle, j'ai décidé de tout faire en un week-end. Il m'a fallu environ <strong>24h au total</strong>.</p>`
      },
      {
        type: 'video',
        src: 'https://www.youtube.com/embed/XZ6is40RN7E',
        caption: 'Kinetic Typographie — Wildside (Beastars)'
      },
      {
        type: 'text',
        value: `<h3>Contexte Académique</h3><p><strong>Format :</strong> Examen semestre L3 (2021) <br><strong>Contrainte :</strong> 1:30 min de contenu finalisé en 1 semaine <br><strong>Matière :</strong> Kinetic typographie sur track audio <em>Wildside</em> (anime Beastars)</p><p><strong>Production :</strong> 24h de travail intensif. Avec si peu de temps, j'ai donné la priorité à l'impact visuel et à la synchronisation entre l'audio et la vidéo.</p>`
      }
    ]
  },

  {
    id: 'un-dimanche-de-trop',
    number: '12',
    title: 'Un Dimanche de Trop',
    subtitle: 'Court-métrage',
    category: 'Vidéo',
    year: '2019',
    role: 'Réalisateur · Monteur',
    tools: 'Premiere Pro · After Effects',
    heroImage: './uploads/Un-Dimanche-de-Trop-gTzq.webp',
    description: 'Un court-métrage réalisé dans le cadre d\'un projet académique. J\'en ai assuré la réalisation et le montage.',
    content: [
      {
        type: 'text',
        value: `<p>En première année de Bachelor à Digital Campus Paris, nous avions 6 semaines pour créer de A à Z un court-métrage presque professionnel. Le thème imposé était la colère, et nous avons choisi de le traiter sur le ton de la comédie.</p>`
      },
      {
        type: 'image',
        src: './uploads/Un-Dimanche-de-Trop-gTzq.webp',
        caption: 'Un Dimanche de Trop'
      },
      {
        type: 'video',
        src: 'https://www.youtube.com/embed/Sf25Pexa0LE',
        caption: 'Un Dimanche de Trop — Court Métrage'
      },
      {
        type: 'text',
        value: `<h3>Production</h3><p><strong>Contexte :</strong> Projet L1 court-métrage (2019) <br><strong>Timeline :</strong> 6 semaines de conception à finalisation <br><strong>Thème imposé :</strong> La colère</p><p><strong>Mes rôles :</strong> Scénariste · Réalisateur · Monteur · Responsable casting</p>
        <p><strong>Format :</strong> Comédie de 5 min, avec une approche légère du sujet imposé</p>
        <p><strong>Casting :</strong> Pierre Laclau & Benoît De Gaulejac</p>`
      }
    ]
  },

  {
    id: 'action-pepin',
    number: '13',
    title: 'Action Pépin',
    subtitle: 'Campagne de Sensibilisation Gastronomie',
    category: 'Vidéo',
    year: '2020',
    role: 'Réalisateur · Motion Designer',
    tools: 'Premiere Pro · After Effects',
    heroImage: './uploads/La-pelure-voulant-devenir-un-potage-Action-Pepin-Jet1.webp',
    description: 'Une campagne de sensibilisation au zéro déchet dans la gastronomie française, réalisée en un mois. J\'en ai assuré la réalisation et le motion design.',
    content: [
      {
        type: 'text',
        value: `<p><strong>Action Pépin</strong> est une campagne de sensibilisation à la <strong>gastronomie française</strong>, vue par les jeunes d'aujourd'hui. Nous devions réaliser en 1 mois toute la campagne marketing et digitale autour de l'action. Voici son film promotionnel.</p>`
      },
      {
        type: 'text',
        value: `<h3>La problématique</h3><p>Toute la campagne part d'un constat : le <strong>gaspillage alimentaire</strong>. La problématique qui en découle était donc :</p><p><em>"Comment valoriser la Gastronomie française auprès de consommateurs désirant une démarche éco-responsable et éthique, alors que le gaspillage alimentaire fait partie intégrante de l'image de la gastronomie française ?"</em></p><p>Action Pépin propose un dispositif pour <strong>valoriser le mouvement zéro déchet</strong> de la gastronomie française, en changeant le regard des consommateurs.</p>`
      },
      {
        type: 'image',
        src: './uploads/La-pelure-voulant-devenir-un-potage-Action-Pepin-Jet1.webp',
        caption: 'Action Pépin — Spot Publicitaire'
      },
      {
        type: 'video',
        src: 'https://www.youtube.com/embed/ES1dQewHe68',
        caption: 'Action Pépin — Spot Publicitaire'
      },
      {
        type: 'text',
        value: `<h3>Production & Assets</h3><p><strong>Format :</strong> Spot 60 secondes en stock footage <br><strong>Sans tournage original</strong> <br><strong>Timeline :</strong> 1 mois (conception + production)</p><p><strong>L'enjeu :</strong> construire une narration convaincante sans ressources visuelles originales.</p><p><strong>Approche :</strong> un montage éditorial percutant, un sound design soigné et des motion graphics épurés, pour <strong>élever</strong> la qualité perçue du stock footage.</p>`
      }
    ]
  },

  {
    id: 'fine-makers',
    number: '15',
    title: 'Fine Makers',
    subtitle: 'Agence Beauté & Parfums — Vidéo de Présentation',
    category: 'Vidéo',
    year: '2022',
    role: 'Monteur · Motion Designer',
    tools: 'Premiere Pro · After Effects',
    heroImage: './uploads/FineMakers_card.webp',
    description: 'Du montage vidéo et de l\'animation motion design pour Fine Makers, agence parisienne spécialisée dans le développement complet de marques beauté et parfums.',
    content: [
      {
        type: 'text',
        value: `<p><strong>Fine Makers</strong> est une agence parisienne qui accompagne les marques de beauté et de parfums avec un service complet : design, R&D, formulation, packaging, fabrication et logistique. Elle se positionne comme les <strong>« makers » experts des marques les plus exigeantes</strong>.</p><p>Le projet consistait à créer une <strong>vidéo de présentation dynamique</strong> de cette approche intégrée, du concept au produit fini. J'ai fait le <strong>montage complet</strong> et les <strong>animations motion design</strong>, pour transformer une vision B2B complexe en un récit visuel fluide.</p>`
      },
      {
        type: 'video',
        src: 'https://www.youtube.com/embed/cmmMJihmyDk',
        caption: 'Fine Makers — Vidéo de Présentation'
      },
      {
        type: 'text',
        value: `<h3>Stratégie Créative</h3><p>La vidéo présente les six piliers de Fine Makers : Design, R&D, Réglementaire, Packaging, Fabrication et Logistique. J'ai choisi une approche <strong>progressive et fluide</strong> : montrer comment chaque étape mène vers un produit final de qualité premium.</p><p>Les transitions fluides, les animations de texte élégantes et la colorimétrie raffinée renforcent l'image d'excellence et de précision de l'agence, tout en restant accessibles à un public B2B.</p>`
      },
      {
        type: 'text',
        value: `<h3>Production & Workflow</h3><p>La chaîne de montage : Premiere Pro (structure narrative et assemblage brut), puis After Effects (animations, transitions, color grading), puis le mix audio final.</p><p>La synchronisation du son et de l'image a été le pivot du pacing : elle a guidé le rythme du récit de bout en bout. J'ai travaillé à l'envers : une bande-son temporaire, un montage affiné, puis la finalisation audio.</p>`
      }
    ]
  },

  {
    id: 'land-sea-air',
    number: '16',
    title: 'Land Sea Air',
    subtitle: 'Le Parfum — Trilogie',
    category: 'Vidéo',
    year: '2023',
    role: 'Monteur',
    tools: 'Premiere Pro',
    heroImage: './uploads/LSA_background.webp',
    description: 'Une trilogie sensorielle autour de la terre, de la mer et de l\'air. J\'ai monté le film publicitaire ainsi que le making-of complet.',
    content: [
      {
        type: 'text',
        value: `<p><strong>Land Sea Air</strong> est une trilogie de parfums qui capture l'essence de trois univers : la terre, la mer et l'air. Chaque fragrance raconte une histoire sensorielle, autour du luxe et de l'exploration à travers ces trois éléments naturels.</p>`
      },
      {
        type: 'video',
        src: 'https://www.youtube.com/embed/_XMLNp_l57Q',
        caption: 'Land Sea Air — Film Publicitaire'
      },
      {
        type: 'text',
        value: `<h3>Making Of</h3><p>En plus du film publicitaire diffusé, j'ai fait tout le <strong>montage du making-of</strong> de cette production. Il montre les coulisses de la création, les inspirations artistiques et les détails du projet.</p><p>Je suis parti des rushs bruts pour construire un récit fluide, en structurant les différentes phases de production tout en gardant le côté poétique du projet.</p>`
      },
      {
        type: 'video',
        src: 'https://www.youtube.com/embed/fagUHh9z64A',
        caption: 'Land Sea Air — Making Of'
      },
      {
        type: 'text',
        value: `<h3>Production</h3><p><strong>Deux livrables distincts :</strong></p><p>(1) <em>Film publicitaire</em> — 60-90 secondes pour diffusion brand <br>(2) <em>Making-of</em> — structure narrative (découverte → création → finalisation)</p><p><strong>Le challenge :</strong> tirer deux films d'un même matériel source, avec deux rythmes narratifs opposés.</p><p>La publicité <strong>vend</strong> l'émotion et l'aspiration ; le making-of <strong>montre</strong> le savoir-faire.</p>`
      }
    ]
  },

  {
    id: 'mg-marvel-r',
    number: '17',
    title: 'MG MARVEL R',
    subtitle: 'Événement Automobile — Concert & Retouches Spot',
    category: 'Vidéo',
    year: '2021',
    role: 'Monteur Concert · Finition Post-Production',
    tools: 'Premiere Pro · After Effects',
    heroImage: './uploads/MarvelR_hero.webp',
    description: 'J\'ai monté le concert complet de Gaëtan Roussel, puis participé aux retouches et aux finalisations du spot MG MARVEL R.',
    content: [
      {
        type: 'text',
        value: `<p>Cet événement automobile avait deux volets : la finition du <strong>spot publicitaire MG MARVEL R</strong> et, surtout, le <strong>montage complet du concert live de Gaëtan Roussel</strong>. C'est le cœur de ma contribution.</p><p>J'ai transformé les rushs bruts en expérience musicale, et j'ai aussi assuré les retouches finales du spot publicitaire de la marque.</p>`
      },
      {
        type: 'video',
        src: 'https://www.youtube.com/embed/haUATHp0B6s',
        caption: 'MG MARVEL R — Spot Publicitaire'
      },
      {
        type: 'text',
        value: `<h3>Le Concert — Cœur du Projet</h3><p>Monter le concert de Gaëtan Roussel demandait de la <strong>synchronisation musicale</strong> et un <strong>récit émotionnel</strong>. Chaque transition, chaque cut, chaque effet devait renforcer l'énergie de la performance live, tout en respectant l'intégrité artistique du spectacle.</p><p>J'ai construit la narration autour des moments clés de la musique : les démarrages énergiques, les moments d'intimité, les crescendos. Le but était d'offrir une expérience fluide pour une audience YouTube.</p>`
      },
      {
        type: 'video',
        src: 'https://www.youtube.com/embed/k4V2kLkOw6E',
        caption: 'Concert Gaëtan Roussel — Montage Complet'
      },
      {
        type: 'text',
        value: `<h3>Réalisations</h3><p><strong>Spot publicitaire :</strong> retouches du film principal, color grading, finalisation post-production. <br><strong>Concert lié à l'événement :</strong> montage complet du concert avec Gaëtan Roussel, avec orchestration musicale, transitions et synchronisation vidéo.</p>`
      },
      {
        type: 'text',
        value: `<h3>Production</h3><p><strong>Scope :</strong> Deux livrables distincts issus du même événement automobile.</p><p>(1) <em>Spot 60s :</em> Montage percutant + infographies dynamiques + color grading premium</p><p>(2) <em>Concert :</em> Montage complet du spectacle musical, structure narrative musicale, synchronisation optimisée pour YouTube.</p><p>Ce projet mêlait deux savoir-faire : de la retouche et de la finition pour la pub, du montage éditorial pour le concert.</p>`
      }
    ]
  },

  {
    id: 'village-gastronomique',
    number: '18',
    title: 'Village Gastronomique',
    subtitle: 'Événement Culinaire Français',
    category: 'Vidéo',
    year: '2023',
    role: 'Monteur · Motion Designer',
    tools: 'Premiere Pro · After Effects · Instagram Reels',
    heroImage: './uploads/VillageGastronomique.webp',
    description: 'Un reportage vidéo et la gestion des réseaux sociaux pour l\'événement Village Gastronomique. J\'ai fait le montage et le motion design, y compris pour les Reels Instagram.',
    content: [
      {
        type: 'text',
        value: `<p><strong>Village Gastronomique</strong> est un événement qui célèbre la richesse et la diversité de la <strong>gastronomie française</strong>. Producteurs, restaurateurs et amateurs de bonne cuisine s'y retrouvent pour partager leur passion.</p><p>J'ai fait le <strong>montage de la vidéo de présentation</strong> et géré la production des <strong>contenus Instagram</strong> de l'événement, pour une présence digitale cohérente.</p>`
      },
      {
        type: 'video',
        src: 'https://www.youtube.com/embed/khQZZuujhZY',
        caption: 'Village Gastronomique — Présentation Événement'
      },
      {
        type: 'text',
        value: `<h3>Production & Stratégie Digitale</h3><p><strong>Missions :</strong> <br>— Montage film institutionnel long format <br>— Production de contenus courts (Reels Instagram, 15-60 sec) <br>— Stratégie amplification digitale</p><p><strong>Un format pour chaque usage :</strong> le film long <strong>pose le contexte</strong> et <strong>raconte</strong> ; les Reels <strong>captent</strong> les moments forts, avec un potentiel viral.</p><p>Les contenus courts sont pensés pour l'engagement, le partage et l'algorithme d'Instagram.</p><a href="https://villagegastronomique.fr/" target="_blank" rel="noopener noreferrer" class="detail-link"><span>Site événement</span><i class="fas fa-arrow-right"></i></a>`
      }
    ]
  },

  {
    id: 'experience-webgl',
    number: '19',
    title: 'Expérience WebGL',
    subtitle: 'Immersion Interactive — Maison de Luxe',
    category: 'Web/Digital',
    year: '2026',
    role: 'Chef de Projet',
    tools: 'WebGL · Three.js',
    heroImage: './uploads/WebGL_hero.webp',
    description: 'J\'ai piloté, en binôme, le développement d\'une expérience web immersive en WebGL pour une Maison de luxe. Le projet repose sur WebGL et Three.js.',
    content: [
      {
        type: 'text',
        value: `<p>Travailler pour une <strong>Maison d'exception</strong> demande de l'attention à chaque détail. J'ai piloté le développement d'une <strong>expérience web immersive en WebGL</strong>, en binôme avec un collègue, pour l'une des plus prestigieuses Maisons de luxe parisiennes.</p><p>Mon rôle : faire le lien entre les équipes techniques, cadrer les livrables, animer les points de suivi et entretenir la confiance du client. Je veillais à ce que chaque rendu respecte la vision et l'univers de la Maison.</p><p>L'expérience devait <strong>transporter l'utilisateur dans l'univers rare et poétique</strong> de la marque, directement depuis un navigateur. C'était un défi à la fois technique et artistique.</p>`
      },
      {
        type: 'text',
        value: `<div style="margin-top: 40px; padding-top: 40px; border-top: 1px solid var(--grey-light);"><a href="https://www.vancleefarpels.com/us/en/watches/extraordinary-objects/planetarium-experience.html" target="_blank" rel="noopener noreferrer" class="detail-link"><span>Découvrir l'expérience</span><i class="fas fa-arrow-right"></i></a></div>`
      }
    ]
  },

  {
    id: 'application-montres',
    number: '20',
    title: 'Application Digitale',
    subtitle: 'Interface Horlogère — Maison de Prestige',
    category: 'Web/Digital',
    year: '2025',
    role: 'Chef de Projet',
    tools: 'Application Web · Mobile',
    heroImage: './uploads/Application_hero.webp',
    description: 'J\'étais chef de projet, en binôme, sur une application digitale horlogère pour une Maison de prestige. Elle existe en version web et mobile.',
    content: [
      {
        type: 'text',
        value: `<p>Ce projet a marqué un tournant dans ma compréhension du secteur du luxe et de ses exigences. J'ai piloté le développement d'une <strong>application digitale pour l'univers horloger</strong> d'une Maison dont les pièces sont portées par des collectionneurs à travers le monde.</p><p>Mon rôle : cadrer les besoins du client, structurer les sprints, animer les ateliers collaboratifs et suivre le côté technique au quotidien. Nous avons travaillé main dans la main avec un partenaire, et géré ensemble tout le cycle de production.</p><p>Le défi : concevoir une interface <strong>aussi précise et raffinée que les objets qu'elle représente</strong>. Il n'y avait pas de place pour le compromis.</p>`
      }
    ]
  },

  {
    id: 'jumeau-numerique',
    number: '21',
    title: 'Jumeau Numérique',
    subtitle: 'Pièce d\'Exception — Maison de Renommée Mondiale',
    category: 'Web/Digital',
    year: '2024',
    role: 'Chef de Projet · Suivi & Relation Client',
    tools: 'Unreal Engine 5 · Fichiers Source 3D',
    heroImage: './uploads/JumeauNumerique_hero.webp',
    description: 'J\'ai piloté la création complète d\'une expérience immersive autour d\'une pièce d\'exception, sur Unreal Engine 5. Mon rôle couvrait aussi le suivi et la relation client.',
    content: [
      {
        type: 'text',
        value: `<p>Transposer numériquement une pièce d'exception pour une Maison de prestige mondial, c'est plus qu'un défi technique. La Maison nous a fourni les <strong>fichiers source 3D</strong> de la pièce. Ma mission : coordonner toute la chaîne de production pour en faire une vraie expérience immersive sous Unreal Engine 5.</p>`
      },
      {
        type: 'text',
        value: `<h3>Le Rôle</h3><p>J'ai piloté à la fois l'<strong>organisation interne</strong> et la <strong>relation client</strong>. Côté équipe, j'ai réparti les tâches entre nos ressources internes et les freelances spécialisés, géré les sprints et suivi l'intégration des assets jour après jour. Côté client, j'ai assuré une communication fluide : des weekly meetings pour présenter l'avancement, des explications claires sur les difficultés rencontrées et les solutions apportées, et des ajustements continus selon leurs retours.</p><p>En binôme, nous avons transformé les données brutes en <strong>expérience interactive immersive</strong>, qui respecte à la fois l'objet physique et la vision créative de la Maison.</p>`
      }
    ]
  }

];
