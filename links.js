// Modifie ce fichier pour mettre à jour ton profil, tes comptes et tes liens.
// Aucun backend ni build requis : enregistre et recharge index.html.

const SITE = {
  name: "Valox",
  bio: "Applications iOS et projets personnels.",
  // avatar: "assets/avatar.jpg", // Optionnel : ajoute une photo de profil

  // Comptes et contact affichés sous le titre (laisse vide [] pour masquer).
  // Icônes disponibles :
  // "github", "x", "linkedin", "instagram", "youtube", "tiktok", "threads", "mail", "globe", "appstore", "code", "link"
  accounts: [
    // { label: "GitHub", url: "https://github.com/ImValox", icon: "github" },
    // { label: "X", url: "https://x.com/ton-pseudo", icon: "x" },
    // { label: "LinkedIn", url: "https://linkedin.com/in/ton-pseudo", icon: "linkedin" },
    // { label: "Instagram", url: "https://instagram.com/ton-pseudo", icon: "instagram" },
    // { label: "Email", url: "mailto:contact@exemple.fr", icon: "mail" },
  ],

  // Sections de liens (applications, projets, sites, ressources, etc.).
  sections: [
    {
      title: "Applications",
      links: [
        {
          title: "Subterfuge !",
          description: "Jeu à rôles cachés pour soirées entre amis.",
          url: "https://apps.apple.com/fr/app/subterfuge/id6787455810",
          tag: "iOS",
          image: "assets/subterfuge.jpg",
        },
        {
          title: "PillCture",
          description: "Rappel contraceptif avec validation par photo.",
          url: "https://apps.apple.com/fr/app/pillcture/id6763128146",
          tag: "iOS",
          image: "assets/pillcture.jpg",
        },
        {
          title: "MonENT",
          description: "Emploi du temps, devoirs et messagerie étudiante.",
          url: "https://apps.apple.com/fr/app/monent/id6844614237",
          tag: "iOS",
          image: "assets/monent.jpg",
        },
      ],
    },

    // Exemple pour ajouter une nouvelle section :
    // {
    //   title: "Projets",
    //   links: [
    //     {
    //       title: "Nom du projet",
    //       description: "Courte description en une ligne.",
    //       url: "https://exemple.fr",
    //       tag: "Web",       // optionnel
    //       icon: "globe",    // optionnel (ou image: "assets/mon-image.png")
    //     },
    //   ],
    // },
  ],
};
