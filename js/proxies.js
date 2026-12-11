for (const link of document.querySelectorAll(".proxy-container a.btn[href]")) {
  const browserLink = document.createElement("a");
  browserLink.className = "btn btn-default btn-block scramjet-launch";
  const browserUrl = new URL("browser.html", document.baseURI);
  browserUrl.searchParams.set("url", link.href);

  if (browserUrl.hostname === "gcore.jsdelivr.net") {
    const wrapperUrl = new URL("public/gcore-pages.svg", document.baseURI);
    wrapperUrl.searchParams.set("page", "browser.html");
    wrapperUrl.searchParams.set("url", link.href);
    wrapperUrl.searchParams.set("h", "navigation");
    browserLink.href = wrapperUrl.href;
  } else {
    browserLink.href = browserUrl.href;
  }

  browserLink.textContent = "Open in Scramjet";
  browserLink.setAttribute("aria-label", `Open ${link.textContent.trim()} in Scramjet`);
  link.insertAdjacentElement("afterend", browserLink);
}
