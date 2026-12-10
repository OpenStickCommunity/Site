// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

const lightCodeTheme = require("prism-react-renderer").themes.github;
const darkCodeTheme = require("prism-react-renderer").themes.dracula;

const releaseVersion = "0.8.0";

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: "GP2040-CE",
  tagline: "Community Edition Firmware",
  favicon: "img/favicon.ico",

  url: "https://gp2040-ce.info",
  baseUrl: "/",

  organizationName: "OpenStickCommunity",
  projectName: "GP2040-CE",

  onBrokenLinks: "throw",
  onBrokenMarkdownLinks: "warn",

  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },
  markdown: {
    mermaid: true,
  },
  presets: [
    [
      "classic",
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: require.resolve("./sidebars.js"),
          routeBasePath: "/",
        },
        blog: false,
        theme: {
          customCss: require.resolve("./src/css/custom.css"),
        },
      }),
    ],
  ],
  themes: [
    [
      "@easyops-cn/docusaurus-search-local",
      {
        hashed: true,
        highlightSearchTermsOnTargetPage: true,
        docsRouteBasePath: "/",
        indexBlog: false,
      },
    ],
    "@docusaurus/theme-mermaid",
  ],
  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {
        defaultMode: "light",
        disableSwitch: false,
        respectPrefersColorScheme: true,
      },
      announcementBar: {
        id: "new_release",
        content: `New Version Available! To get the v${releaseVersion} update, go to <a href="https://github.com/OpenStickCommunity/GP2040-CE/releases/tag/v${releaseVersion}" target="_blank">GP2040-CE Releases<a/>`,
        backgroundColor: "#ec008c",
        textColor: "#FFFFFF",
        isCloseable: true,
      },
      navbar: {
        logo: {
          alt: "GP2040-CE Logo",
          src: "img/gp2040-ce-logo.png",
        },
        items: [
          {
            type: "doc",
            position: "right",
            docId: "downloads",
            label: "Downloads",
          },
          {
            type: "doc",
            position: "right",
            docId: "introduction",
            label: "Get Started",
          },
          {
            type: "doc",
            position: "right",
            docId: "web-configurator/web-configurator",
            label: "Configuration",
          },
          {
            type: "doc",
            position: "right",
            docId: "faq/faq-general",
            label: "FAQ",
          },
          {
            type: "doc",
            position: "right",
            docId: "development/contribution-guide",
            label: "Contribute",
          },
          // {
          //   type: "docsVersionDropdown",
          //   position: "left",
          //   dropdownActiveClassDisabled: true,
          // },
          {
            "aria-label": "Discord Invite",
            className: "navbar-discord-link",
            href: "https://discord.gg/k2pxhke7q8",
            position: "right",
          },
          {
            "aria-label": "GitHub Repository",
            className: "navbar-github-link",
            href: "https://github.com/OpenStickCommunity/GP2040-CE",
            position: "right",
          },
        ],
      },
      docs: {
        sidebar: {
          hideable: true,
          autoCollapseCategories: false,
        },
      },
      prism: {
        theme: lightCodeTheme,
        darkTheme: darkCodeTheme,
      },
      image: "img/gp2040-ce-social-card.png",
      metadata: [{ name: "twitter:card", content: "summary" }],
    }),
  plugins: [
    [
      "@docusaurus/plugin-client-redirects",
      {
        redirects: [
          {
            // Redirect for console compatibility update
            to: "/faq/faq-console-compatibility",
            from: ["/faq/faq-ps4-ps5-compatibility"],
          },
          {
            to: "/socd-cleaning",
            from: ["/add-ons/socd-selection-slider"],
          },
          {
            // Web Configuration links its section titles to these slugs
            to: "/add-ons/hall-effect-trigger",
            from: ["/add-ons/he-trigger"],
          },
          {
            to: "/add-ons/keyboard-mouse-host",
            from: ["/add-ons/keyboard-host"],
          },
          {
            // Input history moved to Display Configuration in v0.8.0
            to: "/web-configurator/display-configuration#input-history-layout",
            from: ["/add-ons/input-history"],
          },
          {
            // RGB LED wiring was merged into the wiring page in v0.8.0
            to: "/controller-build/wiring",
            from: ["/controller-build/rgb-led-wiring"],
          },
          // Web Configurator pages moved up from web-configurator/menu-pages in v0.8.0
          {
            to: "/web-configurator/home",
            from: ["/web-configurator/menu-pages/home"],
          },
          {
            to: "/web-configurator/settings",
            from: ["/web-configurator/menu-pages/settings"],
          },
          {
            to: "/web-configurator/gpio-pin-mapping",
            from: ["/web-configurator/menu-pages/gpio-pin-mapping"],
          },
          {
            to: "/web-configurator/peripheral-mapping",
            from: ["/web-configurator/menu-pages/peripheral-mapping"],
          },
          {
            to: "/web-configurator/led-configuration",
            from: ["/web-configurator/menu-pages/led-configuration"],
          },
          {
            to: "/web-configurator/led-configuration",
            from: [
              "/web-configurator/menu-pages/custom-led-theme",
              "/web-configurator/custom-led-theme",
            ],
          },
          {
            to: "/web-configurator/display-configuration",
            from: ["/web-configurator/menu-pages/display-configuration"],
          },
          {
            to: "/web-configurator/add-ons-configuration",
            from: ["/web-configurator/menu-pages/add-ons-configuration"],
          },
          {
            to: "/web-configurator/macros",
            from: ["/web-configurator/menu-pages/macros"],
          },
          {
            to: "/web-configurator/data-backup-restoration",
            from: ["/web-configurator/menu-pages/data-backup-restoration"],
          },
          {
            to: "/web-configurator/reset-settings",
            from: ["/web-configurator/menu-pages/reset-settings"],
          },
        ],
      },
    ],
  ],
};

module.exports = config;
