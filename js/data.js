window.GAME_DATA = {
  heroes: [
    { id: 'guette', nom: 'Clémence Guetté', couleur: '#e74c3c',
      stats: { degats: 16, cadenceTir: 700, vitesse: 300, saut: 820, cooldownSpe: 12000, pv: 165 , portee: 340},
      arguments: [
        'Nous inscrirons dans la Constitution qu’on ne prélève pas sur la nature plus que ce qu’elle peut reconstituer.',
        'Nous relocaliserons les productions essentielles à la vie de notre pays.',
        'Nous lancerons un grand plan d’investissements écologiquement et socialement utiles.'
      ],
      special: { type: 'bloqueAttaque', nom: '✨ Aura', desc: 'L’adversaire ne peut plus attaquer pendant 10 s.' } },
    { id: 'panot', nom: 'Mathilde Panot', couleur: '#9b59b6',
      stats: { degats: 13, cadenceTir: 500, vitesse: 250, saut: 780, cooldownSpe: 16000, pv: 142 , portee: 520},
      arguments: [
        'Nous adopterons des mesures antidumping d’urgence sur les industries stratégiques : sidérurgie, automobile, pharmaceutique.',
        'Nous garantirons, quoi qu’il en coûte, l’accès à l’eau courante potable à tous les habitants des Outre-mer.',
        'Nous créerons un pôle public des transports et de la mobilité.'
      ],
      special: { type: 'soin', nom: '💚 Résilience', desc: 'Récupère 20 % de PV.' } },
    { id: 'balayoko', nom: 'Bally Bagayoko', couleur: '#3498db', echelle: 1.08,
      stats: { degats: 13, cadenceTir: 700, vitesse: 330, saut: 860, cooldownSpe: 10000, pv: 210 , portee: 360},
      arguments: [
        'Nous planifierons le passage à 100 % d’énergies renouvelables grâce à la sobriété et l’efficacité énergétiques.',
        'Nous arrêterons les subventions aux énergies fossiles, y compris à l’étranger.',
        'Nous reviendrons sur les hausses abusives du prix du gaz.'
      ],
      special: { type: 'confus', nom: '👑 La ville des rois', desc: 'L’adversaire est confus 6 s : il ne fait plus rien.' } },
    { id: 'bompard', nom: 'Manuel Bompard', couleur: '#16a085', echelle: 1.08,
      stats: { degats: 14, cadenceTir: 650, vitesse: 270, saut: 800, cooldownSpe: 9000, pv: 180 , portee: 440},
      arguments: [
        'Nous isolerons au moins 700 000 logements par an.',
        'Nous interdirons les fermes-usines.',
        'Nous instaurerons une agriculture relocalisée, diversifiée et écologique et créerons 500 000 emplois agricoles.'
      ],
      special: { type: 'antiReflexe', nom: '🧮 Calculs de maths', desc: 'L’adversaire ne peut plus couper la parole pendant 12 s.' } },
    { id: 'melenchon', nom: 'Jean-Luc Mélenchon', dessin: 'assets/personnages/melenchon/IMG_20261130_084901.jpg', couleur: '#e67e22',
      stats: { degats: 19, cadenceTir: 500, vitesse: 230, saut: 740, cooldownSpe: 6000, pv: 210 , portee: 480},
      arguments: [
        'Nous garantirons aux agricultrices et agriculteurs le droit à une retraite digne.',
        'Nous reviendrons sur les privatisations (aéroports, autoroutes, Française des jeux, etc.).',
        'Nous généraliserons l’économie sociale et solidaire (ESS) et protégerons le secteur associatif.'
      ],
      special: { type: 'gigantisme', nom: '📢 LA RÉPUBLIQUE C’EST MOI', desc: 'Grandit pendant 15 s : toutes ses stats sont améliorées.' } }
  ],

  boss: [
    { id: 'glucksmann', nom: 'Raphaël Glucksmann', dessin: 'assets/personnages/glucksmann/IMG_20261130_084934.jpg', echelle: 1.08, pv: 120, degats: 7, couleur: '#7f8c8d', vitesse: 130, cadence: 2800, reflexe: 0.08,
      portee: 560,
      arguments: [ { t: 'On ne peut pas parler de génocide.', r: 'Ça n’est pas l’avis des experts du domaine.' },
        { t: 'La LFI est méchante avec moi.', r: 'On vous ignore. Désolé que ça vous blesse.' } ] },
    { id: 'marechal', nom: 'Marion Maréchal', pv: 135, degats: 8, couleur: '#8e44ad', vitesse: 150, cadence: 2400, reflexe: 0.5, portee: 600,
      avertissement: '⚠️ Ses punchlines sont cinglantes : esquivez ou renvoyez-les !',
      arguments: [
        { t: 'Les immigrés nous coûtent cher.', r: 'Moins que les détournements de votre famille.' },
        { t: 'Il y a des hordes de sauvages dans les rues.', r: 'Vous parlez de vos amis néo-nazis.' }
      ] },
    { id: 'consigny', nom: 'Charles de Consigny', echelle: 0.92, pv: 150, degats: 9, couleur: '#6c3483', vitesse: 138, cadence: 2500, reflexe: 0.11, portee: 540,
      charge: false,
      arguments: [
        { t: 'Les Français sont des faignants !', r: 'Va travailler à l’usine et on en reparle.' },
        { t: 'Les jeunes des cités vendent de la drogue !', r: 'Et vous, vous en savez quelque chose.' }
      ] },
    { id: 'valet', nom: 'Matthieu Valet', pv: 180, degats: 10, couleur: '#5d6d7e', vitesse: 145, cadence: 2200, reflexe: 0.15,
      portee: 600,
      bulles: { cadence: 1500, degats: 5 },
      avertissement: 'Attention ! Il a mangé du shampoing et peut cracher des bulles.',
      arguments: [ { t: 'Fake news !', r: 'D’accord, mais avouez que votre dernière intox était plus fake que news.' },
        { t: 'Les journalistes sont tous de gauche !', r: 'Tous ? Même ceux qui vous servent de micro ?' },
        { t: 'Il faut moins d’impôts pour les entreprises !', r: 'Surtout pour celles qui délocalisent, bien vu.' } ] },
    { id: 'praud', nom: 'Pascal Praud', pv: 202, degats: 11, couleur: '#8e44ad', vitesse: 160, cadence: 2000, reflexe: 0.20,
      portee: 620,
      arguments: [ { t: 'Il y a trop d’assistés en France !', r: 'Un stéréotype ? Dommage, la réalité fait déjà le travail gratuitement.' },
        { t: 'On ne peut plus rien dire !', r: 'Si, si : vous le faites très bien, justement.' },
        { t: 'La France va mal à cause des immigrés !', r: 'Ah bon ? Et pas à cause de l’évasion fiscale ?' } ] },
    { id: 'philippe', nom: 'Édouard Philippe', dessin: 'assets/personnages/philippe/IMG_20261130_084943.jpg', pv: 225, degats: 13, couleur: '#2e86c1', vitesse: 175, cadence: 1900, reflexe: 0.25,
      portee: 640,
      charge: true,
      arguments: [ { t: 'Il faut réformer le pays en profondeur !', r: 'Tellement injuste qu’elle a surtout… majoritairement des opposants.' },
        { t: 'Il faut travailler plus !', r: 'Oui, surtout ceux qui ont déjà trois emplois.' },
        { t: 'Les 35h, c’est fini !', r: 'Les 35h… et les cadeaux fiscaux, aussi ?' } ] },
    { id: 'retailleau', nom: 'Bruno Retailleau', pv: 255, degats: 14, couleur: '#1a5276', vitesse: 190, cadence: 1800, reflexe: 0.30,
      portee: 660,
      charge: true,
      arguments: [ { t: 'La France vit dans l’insécurité permanente !', r: 'Sécuritaire, oui… contre les pauvres surtout.' },
        { t: 'Il faut expulser les délinquants étrangers !', r: 'Et les délinquants en col blanc, on les garde ?' },
        { t: 'L’écologie, c’est du bobo-écolo !', r: 'Le bobo-écolo… comme les canicules ?' } ] },
    { id: 'saintcricq', nom: 'Nathalie Saint-Cricq', pv: 278, degats: 15, couleur: '#117864', vitesse: 205, cadence: 1700, reflexe: 0.35,
      portee: 680,
      charge: true,
      arguments: [ { t: 'Vous êtes dans la posture, avouez !', r: 'Orienté, peut-être, mais au moins il vise dans le bon sens.' },
        { t: 'Vous n’êtes pas crédible !', r: 'Crédible, non : juste pas audible chez vous.' } ] },
    { id: 'attal', nom: 'Gabriel Attal', pv: 300, degats: 16, couleur: '#b9770e', vitesse: 220, cadence: 1600, reflexe: 0.40,
      portee: 700,
      charge: true,
      arguments: [ { t: 'Vous êtes déconnecté de la réalité !', r: 'Déconnecté, non : juste pas branché sur vos combines.' },
        { t: 'Vous êtes vieux !', r: 'Vieux, mais avec une retraite assurée, contrairement à d’autres.' },
        { t: 'La jeunesse d’abord !', r: 'Votre gouvernement l’a tabassé' } ] },
    { id: 'zemmour', nom: 'Éric Zemmour', echelle: 0.92, pv: 315, degats: 15, couleur: '#2c3e50', vitesse: 235, cadence: 1700, reflexe: 0.42,
      portee: 720,
      charge: true,
      special: { nom: '🤯 Racisme sidérant', delai: 20000, confusion: 9000 },
      avertissement: 'Attention : son racisme est sidérant.',
      arguments: [ { t: ' Il a dit « La ville des noires » !', r: 'Ça rend sourd… comme disait l’autre.' },
        { t: 'Le grand remplacement est en cours !', r: 'Vous savez qu’on voit votre tête ?' },
        { t: 'Il faut défendre nos valeurs chrétiennes !', r: 'Comme l’accueil de l’étranger, donc.' } ] },
    { id: 'bardella', nom: 'Jordan Bardella', echelle: 1.08, pv: 322, degats: 16, couleur: '#1f618d', vitesse: 245, cadence: 1650, reflexe: 0.43,
      portee: 740,
      charge: true,
      arguments: [ { t: 'Mais où trouve-t-il toute cette énergie ?', r: 'J’aurais bien une réponse mais ce serait vulgaire.' },
        { t: 'L’Europe nous vole notre souveraineté !', r: 'Sans l’Europe, on l’aurait retrouvée… où déjà ?' },
        { t: 'Il faut arrêter les éoliennes !', r: 'Oui, le nucléaire… ah non, aussi ?' } ] },
    { id: 'lepen', nom: 'Marine Le Pen', dessin: 'assets/personnages/lepen/IMG_20261130_084927.jpg', pv: 330, degats: 14, couleur: '#922b21', vitesse: 240, cadence: 1700, reflexe: 0.40, echelle: 1.25, bossFinal: true,
      portee: 760,
      charge: true,
      bracelet: { delai: 9000, portee: 360, vitesse: 650, etourdissement: 4000, confusion: 5000, degats: 8 },
      avertissement: '⚠️ Attention : son bracelet électronique à la cheville peut sonner ! Une onde rapide peut vous étourdir 4 secondes si elle vous touche.',
      arguments: [ { t: 'On n’en peut plus des délinquants !', r: 'Le bracelet ne serre pas trop la cheville, Marine ?' },
        { t: 'L’insécurité partout !', r: 'Des millions de Français vivent dans l’insécurité à cause de vos idées.' }] }
  ],

  fantome: { id: 'fantome', nom: 'Le Fantôme de Jean-Marie', pv: 240, degats: 12, couleur: '#3a3a6e', vitesse: 215, cadence: 1500, reflexe: 0.25, portee: 620, echelle: 1.25, vole: true, fantome: true, pasDeBoules: true,
    bombes: { degats: 12, rayon: 95, cadence: 1800 },
    special: { nom: '💀 Jean Marie invoque les esprits de l’OAS', delai: 8000 },
    avertissement: '⚠️ Il vole entre le sol et la hauteur de saut et jette des bombes à dégâts de zone — elles ne peuvent pas être contrées !',
    arguments: [
      { t: 'N’est-ce pas ?!', r: 'Si, carrément.' },
      { t: 'Tu vas goûter de la gégène.', r: 'Je connais déjà, merci.' },
      { t: 'Tu n’es qu’un détail pour moi.', r: 'Comme ton programme.' }
    ] },

  recompenses: [
    'Vous avez gagné : le SMIC à 1 700 € net !',
    'Vous avez gagné : l’égalité réelle femmes-hommes (quotas et sanctions) !',
    'Vous avez gagné : la retraite à 60 ans !',
    'Vous avez gagné : le blocage des prix des produits de première nécessité !',
    'Vous avez gagné : la planification écologique !',
    'Vous avez gagné : la 6ème semaine de congés payés !',
    'Vous avez gagné : l’augmentation générale des salaires !',
    'Vous avez gagné : la taxe Zucman !',
    'Vous avez gagné : la gratuité des transports en commun !',
    'Vous avez gagné : le grand service public de la santé et de l’éducation !',
    'Vous avez gagné : le référendum d’initiative citoyenne (RIC) !',
    'Vous avez gagné : la sortie des énergies fossiles !'
  ]
};
