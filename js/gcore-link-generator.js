const GCORE_PREFIX = "https://gcore.jsdelivr.net/gh/wdiojjoi/Unblocked-Websites@e9a996b/";
const RANDOM_CHARACTERS = "abcdefghijklmnopqrstuvwxyz0123456789";
const SITE_PAGES = [
  { title: "Home", path: "index.html" },
  { title: "Gamesites", path: "gamesites.html" },
  { title: "Proxies", path: "proxies.html" },
  { title: "Browser", path: "browser.html" },
  { title: "Other", path: "other.html" },
  { title: "Tools", path: "tools.html" },
  { title: "Settings", path: "settings.html" },
];

function createRandomHash() {
  const bytes = crypto.getRandomValues(new Uint8Array(10));
  return Array.from(bytes, (byte) => RANDOM_CHARACTERS[byte % RANDOM_CHARACTERS.length]).join("");
}

const status = document.querySelector("#gcore-generator-status");
const linkList = document.querySelector("#gcore-generated-links");
const generateMoreButton = document.querySelector("#generate-more-gcore-links");

function generateLinks() {
  for (const page of SITE_PAGES) {
    const url = new URL(`${GCORE_PREFIX}public/gcore-pages.svg`);
    url.searchParams.set("page", page.path);
    url.searchParams.set("h", createRandomHash());

    const item = document.createElement("li");
    item.className = "gcore-link-item";

    const link = document.createElement("a");
    link.href = url.href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = `${page.title}: ${url.href}`;

    const copyButton = document.createElement("button");
    copyButton.type = "button";
    copyButton.textContent = "Copy";
    copyButton.setAttribute("aria-label", `Copy ${page.title} Gcore link`);
    copyButton.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(url.href);
        status.textContent = `${page.title} link copied.`;
      } catch (error) {
        try {
          const fallback = document.createElement("textarea");
          fallback.value = url.href;
          fallback.setAttribute("readonly", "");
          fallback.className = "copy-fallback";
          document.body.append(fallback);
          fallback.select();
          const copied = document.execCommand("copy");
          fallback.remove();
          status.textContent = copied
            ? `${page.title} link copied.`
            : `Could not copy the ${page.title} link. Select and copy it manually.`;
        } catch (fallbackError) {
          status.textContent = `Could not copy the ${page.title} link: ${fallbackError.message || error.message}`;
        }
      }
    });

    item.append(link, copyButton);
    linkList.append(item);
  }
}

generateLinks();
status.textContent = `Generated Gcore links for ${SITE_PAGES.length} site pages.`;

generateMoreButton.addEventListener("click", () => {
  generateLinks();
  status.textContent = `Generated ${linkList.children.length} Gcore links.`;
});
