const GCORE_PREFIX = "https://gcore.jsdelivr.net/gh/wdiojjoi67/Unblocked-Websites@main/";
const RANDOM_CHARACTERS = "abcdefghijklmnopqrstuvwxyz0123456789";

function createRandomHash() {
  const bytes = crypto.getRandomValues(new Uint8Array(10));
  return Array.from(bytes, (byte) => RANDOM_CHARACTERS[byte % RANDOM_CHARACTERS.length]).join("");
}

const status = document.querySelector("#gcore-generator-status");
const generatedLink = document.querySelector("#gcore-generated-link");
const copyButton = document.querySelector("#copy-gcore-link");
const openGcoreSite = document.querySelector("#open-gcore-site");

const link = `${GCORE_PREFIX}public/gcore-site.svg?h=${createRandomHash()}`;
generatedLink.href = link;
generatedLink.textContent = link;
openGcoreSite.href = link;
status.textContent = "Gcore link generated automatically.";

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(generatedLink.href);
    status.textContent = "Link copied to clipboard.";
  } catch {
    status.textContent = "Could not copy the link. Select and copy it manually.";
  }
});
