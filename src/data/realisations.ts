// Toutes les pages réalisations, chacune rattachée à sa ville.
// villeSlug = page « couvreur-[ville] » du site (null si la ville n'a pas encore de page).
export interface Realisation {
  titre: string;
  slug: string;
  ville: string;
  villeSlug: string | null;
  desc: string;
  img: string;
  alt: string;
}

export const REALISATIONS: Realisation[] = [
  {
    titre: "Réfection complète d'une toiture à Châteaufort",
    slug: "/realisations/remplacement-toiture-chateaufort/",
    ville: "Châteaufort",
    villeSlug: "/couvreur-chateaufort/",
    desc: "Une maison de ville du bourg entièrement recouverte : écran sous-toiture, tuiles terre cuite rouge et faîtage ventilé. Du 3 au 19 novembre 2026.",
    img: "/images/refection-toiture-chateaufort-78-09-apres-toiture-refaite-800.webp",
    alt: "Toiture refaite à neuf en tuiles terre cuite rouge à Châteaufort",
  },
  {
    titre: "Remplacement complet d'une toiture à Guyancourt",
    slug: "/realisations/remplacement-toiture-guyancourt/",
    ville: "Guyancourt",
    villeSlug: "/couvreur-guyancourt/",
    desc: "Dépose de l'ancienne couverture, écran sous-toiture et repose à neuf sur une maison ancienne en centre-ville de Guyancourt. Vidéo du chantier.",
    img: "/images/chantier-couvreur-guyancourt-yvelines-001-800.webp",
    alt: "Remplacement de toiture d'une maison ancienne à Guyancourt",
  },
  {
    titre: "Traitement ardoise et étanchéité à Saint-Rémy-lès-Chevreuse",
    slug: "/realisations/traitement-ardoise-saint-remy-les-chevreuse/",
    ville: "Saint-Rémy-lès-Chevreuse",
    villeSlug: "/couvreur-saint-remy-les-chevreuse/",
    desc: "Traitement anti-mousse Dalep PE sans traces sur une toiture ardoise et vérification de l'étanchéité des couvre-joints.",
    img: "/images/toiture-ardoise-saint-remy-yvelines-001-800.webp",
    alt: "Toiture en ardoise sous échafaudage à Saint-Rémy-lès-Chevreuse",
  },
  {
    titre: "Réfection de toiture à Gif-sur-Yvette",
    slug: "/realisations/refection-toiture-gif-sur-yvette/",
    ville: "Gif-sur-Yvette",
    villeSlug: "/couvreur-gif-sur-yvette/",
    desc: "Anciennes tuiles déposées, isolation reprise, écran sous-toiture, liteaux et tuiles neuves livrées à la grue. Printemps 2025.",
    img: "/images/refection-toiture-gif-sur-yvette-91-01-800.webp",
    alt: "Maison sous échafaudage pendant la réfection de sa toiture à Gif-sur-Yvette",
  },
  {
    titre: "Une toiture à plusieurs pans refaite au Pecq",
    slug: "/realisations/refection-toiture-le-pecq/",
    ville: "Le Pecq",
    villeSlug: null,
    desc: "Dépose complète, écran sous-toiture HPV, tuiles neuves en terre cuite Terreal, noue, arêtiers et faîtages repris. Été 2024.",
    img: "/images/refection-toiture-le-pecq-78-34-800.webp",
    alt: "Toiture à plusieurs pans refaite à neuf au Pecq",
  },
  {
    titre: "Noue remplacée au presbytère de Magny-les-Hameaux",
    slug: "/realisations/remplacement-noue-magny-les-hameaux/",
    ville: "Magny-les-Hameaux",
    villeSlug: "/couvreur-magny-les-hameaux/",
    desc: "Ancienne noue déposée, support repris, noue neuve en zinc et tuiles recoupées et reposées. Juillet 2024, en vidéo.",
    img: "/images/zinguerie-magny-les-hameaux-78-06-800.webp",
    alt: "Noue neuve en zinc au presbytère de Magny-les-Hameaux",
  },
  {
    titre: "Faîtages refaits à sec à Montigny-le-Bretonneux",
    slug: "/realisations/faitage-montigny-le-bretonneux/",
    ville: "Montigny-le-Bretonneux",
    villeSlug: "/couvreur-montigny-le-bretonneux/",
    desc: "Faîtières scellées au mortier remplacées par un faîtage à sec avec closoir ventilé, sur plusieurs maisons. Printemps 2024.",
    img: "/images/reparation-faitage-montigny-le-bretonneux-78-15-800.webp",
    alt: "Arêtier en cours de réfection à Montigny-le-Bretonneux",
  },
  {
    titre: "Une extension refaite et une toiture harmonisée aux Ulis",
    slug: "/realisations/toiture-harmonisee-les-ulis/",
    ville: "Les Ulis",
    villeSlug: null,
    desc: "Extension refaite à neuf sous écran HPV, toiture principale nettoyée et colorée anthracite : une maison d'une seule teinte. Septembre 2026.",
    img: "/images/refection-toiture-les-ulis-91-07-apres-800.webp",
    alt: "Maison des Ulis après travaux, toiture et extension en anthracite",
  },
  {
    titre: "Une toiture recolorée à Villebon-sur-Yvette",
    slug: "/realisations/toiture-recoloree-villebon-sur-yvette/",
    ville: "Villebon-sur-Yvette",
    villeSlug: null,
    desc: "Tuiles encore saines nettoyées, faîtières refixées et hydrofuge coloré rouge : l'aspect du neuf sans changer de tuiles. Octobre 2025.",
    img: "/images/refection-toiture-villebon-sur-yvette-91-06-apres-800.webp",
    alt: "Toiture rouge uniforme après coloration à Villebon-sur-Yvette",
  },
  {
    titre: "Démoussage et faîtage à sec à Voisins-le-Bretonneux",
    slug: "/realisations/demoussage-faitage-voisins-le-bretonneux/",
    ville: "Voisins-le-Bretonneux",
    villeSlug: "/couvreur-voisins-le-bretonneux/",
    desc: "Toiture verte de mousse nettoyée, puis faîtage fissuré refait à sec avec closoir ventilé. Été 2024.",
    img: "/images/reparation-faitage-voisins-le-bretonneux-78-04-800.webp",
    alt: "Toiture nettoyée et faîtage refait à Voisins-le-Bretonneux",
  },
  {
    titre: "Une fenêtre de toit et un pan refait à Voisins-le-Bretonneux",
    slug: "/realisations/fenetre-de-toit-voisins-le-bretonneux/",
    ville: "Voisins-le-Bretonneux",
    villeSlug: "/couvreur-voisins-le-bretonneux/",
    desc: "Pan découvert, écran sous-toiture HPV, liteaux neufs, fenêtre de toit posée et tuiles reposées. Janvier 2024.",
    img: "/images/pose-velux-voisins-le-bretonneux-78-04-800.webp",
    alt: "Fenêtre de toit posée sur écran HPV à Voisins-le-Bretonneux",
  },
  {
    titre: "Une toiture en ardoise remise en état à Magny-les-Hameaux",
    slug: "/realisations/toiture-ardoise-magny-les-hameaux/",
    ville: "Magny-les-Hameaux",
    villeSlug: "/couvreur-magny-les-hameaux/",
    desc: "Faîtières rescellées au mortier et traitement Dalep 2100 sur toute la couverture en ardoise. Mars 2026.",
    img: "/images/reparation-faitage-magny-les-hameaux-78-04-800.webp",
    alt: "Faîtages rescellés sur une toiture en ardoise à Magny-les-Hameaux",
  },
];

export const realisationParSlug = (slug: string) => REALISATIONS.find(r => r.slug === slug);
export const realisationsDeVille = (villeSlug: string) => REALISATIONS.filter(r => r.villeSlug === villeSlug);
