export const site = {
  name: 'Bellaphone',
  title: 'Guide de la Bellaphone pour DOFUS 3 (PvM solo)',
  description:
    'Guide de la Bellaphone sur DOFUS 3 en solo : lignées et Bellaura, éléments et sorts, leveling du niveau 1 à 200, stuffs par palier et façon de jouer.',
  asOf: '11 décembre 2026',
  version: '3.8',
};

export type Lien = { href: string; label: string };

export const nav: Lien[] = [
  { href: '/', label: 'Accueil' },
  { href: '/lignees/', label: 'Lignées' },
  { href: '/elements/', label: 'Éléments et sorts' },
  { href: '/leveling/', label: 'Leveling' },
  { href: '/stuff/', label: 'Stuff' },
  { href: '/jouer/', label: 'Jouer' },
  { href: '/sources/', label: 'Sources' },
];
