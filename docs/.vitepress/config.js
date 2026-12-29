import { defineConfig } from 'vitepress'
import { createRequire } from 'module'
const require = createRequire(import.meta.url)
const vitepressPkg = require('vitepress/package.json')
const vuePkg = require('vue/package.json')

// Sidebar shared by every locale: `prefix` is '' for English and '/fr' for French.
function sidebar(prefix, t) {
  return [
    {
      text: t.generalProg,
      collapsed: false,
      items: [
        { text: t.home, link: `${prefix}/generalProg/generalProg` },
      ],
    },
    {
      text: "VS",
      collapsed: false,
      items: [
        { text: 'Visual Studio', link: `${prefix}/visualStudio/visualStudio` },
      ],
    },
    {
      text: "UnrealEngine",
      collapsed: false,
      items: [
        { text: t.home, link: `${prefix}/UnrealEngine/unrealengine`},
        { text: 'Global', link: `${prefix}/UnrealEngine/global/global`},
        { text: 'UE4', link: `${prefix}/UnrealEngine/UE4/UE4`},
        { text: 'UE5', link: `${prefix}/UnrealEngine/UE5/UE5`},
      ],
    },
    {
      text: "Unity",
      collapsed: false,
      items: [
        { text: "Unity", link: `${prefix}/unity/Unity` },
      ],
    },
    {
      text: t.versionning,
      collapsed: true,
      items: [
        { text: t.home, link: `${prefix}/versionning/versionning` },
        { text: "Perforce", link: `${prefix}/versionning/perforce/perforce` },
        { text: "Git", link: `${prefix}/versionning/git` },
      ],
    },
    {
      text: "IT",
      collapsed: true,
      items: [
        { text: t.home, link: `${prefix}/it/it` },
        { text: "Dotnet", link: `${prefix}/it/dotnet` },
        { text: "NPM", link: `${prefix}/it/npm/npm` },
        { text: "SQL", link: `${prefix}/it/sql/sql` },
        { text: 'Linux', link: `${prefix}/it/linux/linux` },
        { text: 'Docker', link: `${prefix}/it/docker/docker` },
      ],
    },
    {
      text: "Web",
      collapsed: true,
      items: [
        { text: t.home, link: `${prefix}/web/web` },
        { text: "Vue", link: `${prefix}/web/vue` },
        { text: "React", link: `${prefix}/web/react/react` },
        { text: "Symfony", link: `${prefix}/web/symfony/symfony` },
      ],
    },
  ]
}

const editLinkPattern = 'https://github.com/ThomasPiessat/ThomasPiessat.github.io/edit/master/docs/:path'
const lastUpdatedFormat = { dateStyle: 'short', timeStyle: 'short' }
const portfolio = { text: 'Portfolio', link: 'https://thomaspiessat.github.io/Portfolio/' }

const enTheme = {
  nav: [
    { text: 'Home', link: '/' },
    { text: 'About', link: '/aboutMe' },
    portfolio
  ],
  sidebar: sidebar('', { home: 'Home', generalProg: 'GeneralProg', versionning: 'Versionning' }),
  editLink: { pattern: editLinkPattern, text: 'Edit this page on GitHub' },
  lastUpdated: { text: 'Updated at', formatOptions: lastUpdatedFormat },
  footer: {
    message: 'Released under the MIT License.',
    copyright: 'Copyright © 2023-present Thomas Piessat'
  }
}

const frTheme = {
  nav: [
    { text: 'Accueil', link: '/fr/' },
    { text: 'À propos', link: '/fr/aboutMe' },
    portfolio
  ],
  sidebar: sidebar('/fr', { home: 'Accueil', generalProg: 'Programmation', versionning: 'Gestion de versions' }),
  editLink: { pattern: editLinkPattern, text: 'Modifier cette page sur GitHub' },
  // forceLocale: format dates in French whatever the browser language
  lastUpdated: { text: 'Mis à jour le', formatOptions: { ...lastUpdatedFormat, forceLocale: true } },
  footer: {
    message: 'Publié sous licence MIT.',
    copyright: 'Copyright © 2023-présent Thomas Piessat'
  },
  outline: { label: 'Sur cette page' },
  docFooter: { prev: 'Page précédente', next: 'Page suivante' },
  langMenuLabel: 'Changer de langue',
  returnToTopLabel: 'Retour en haut',
  sidebarMenuLabel: 'Menu',
  darkModeSwitchLabel: 'Apparence',
  lightModeSwitchTitle: 'Passer au thème clair',
  darkModeSwitchTitle: 'Passer au thème sombre',
  skipToContentLabel: 'Aller au contenu',
  notFound: {
    title: 'PAGE INTROUVABLE',
    quote: "Cette page n'existe pas ou a été déplacée.",
    linkLabel: "Retour à l'accueil",
    linkText: "Retour à l'accueil"
  }
}

const frSearch = {
  translations: {
    button: { buttonText: 'Rechercher', buttonAriaLabel: 'Rechercher' },
    modal: {
      displayDetails: 'Afficher la liste détaillée',
      resetButtonTitle: 'Effacer la recherche',
      backButtonTitle: 'Fermer la recherche',
      noResultsText: 'Aucun résultat pour',
      footer: {
        selectText: 'sélectionner',
        selectKeyAriaLabel: 'entrée',
        navigateText: 'naviguer',
        navigateUpKeyAriaLabel: 'flèche haut',
        navigateDownKeyAriaLabel: 'flèche bas',
        closeText: 'fermer',
        closeKeyAriaLabel: 'échap'
      }
    }
  }
}

export default defineConfig({
  title: 'NoteBook',
  description: "Thomas Piessat's personal notebook of software engineering, game dev, and IT notes.",
  lastUpdated: true,
  ignoreDeadLinks: true,
  locales: {
    root: { label: 'English', lang: 'en-US', themeConfig: enTheme },
    fr: {
      label: 'Français',
      lang: 'fr-FR',
      link: '/fr/',
      description: "Carnet de notes personnel de Thomas Piessat : génie logiciel, développement de jeux et informatique.",
      themeConfig: frTheme
    }
  },
  themeConfig: {
    siteTitle: 'NoteBook',
    logo: '/logo.svg',
    search: {
      provider: 'local',
      options: { locales: { fr: frSearch } }
    },
    socialLinks: [
      { icon: "github", link: "https://github.com/ThomasPiessat" },
      { icon: "linkedin", link: "https://www.linkedin.com/in/thomas-piessat/" },
    ],
  },
  vite: {
    define: {
      __VITEPRESS_VERSION__: JSON.stringify(vitepressPkg.version),
      __VUE_VERSION__: JSON.stringify(vuePkg.version)
    }
  },
});

