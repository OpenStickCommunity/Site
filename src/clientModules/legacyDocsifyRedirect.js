// Links to the old Docsify docs site look like https://gp2040-ce.info/#/web-configurator?id=some-section.
// The part after the # never reaches a server, so the redirect plugin cannot catch them.
// This sends them to the matching page on this site.
import ExecutionEnvironment from "@docusaurus/ExecutionEnvironment";

// Old Docsify page names that do not match a path on this site.
// Every other name is tried as a path, where the redirect plugin picks up pages that have moved.
const PAGES = {
  "": "/",
  README: "/",
  download: "/downloads",
  faq: "/faq/faq-general",
  "faq-ps4-ps5-compatibility": "/faq/faq-console-compatibility",
  "web-configurator": "/web-configurator/",
  macros: "/web-configurator/macros",
  wiring: "/controller-build/wiring",
  development: "/development/build-environment",
  "contribution-guide": "/development/contribution-guide",
  templates: "/development/templates",
  "community-splash-screens": "/web-configurator/display-configuration#custom-splash-screen",
  "add-ons/usb-host-based-add-ons": "/controller-build/usb-host",
};

if (ExecutionEnvironment.canUseDOM && window.location.pathname === "/") {
  const match = window.location.hash.match(/^#\/([^?]*)(?:\?id=([^&]*))?/);
  if (match) {
    const page = match[1].replace(/\.md$/, "").replace(/\/$/, "");
    let target = PAGES[page] ?? `/${page}`;
    if (match[2] && !target.includes("#")) target += `#${match[2]}`;
    window.location.replace(target);
  }
}
