/* Shared community call to action for every page under miameow.ai/resources/.
   To change the community link, name or wording on ALL resource pages:
   edit COMMUNITY below, commit public/resources/_shared/cta.js, push. Nothing else.

   What it does on each page:
   1. Every link to skool.com points to COMMUNITY.url.
   2. Any element with data-community-button gets COMMUNITY.button as its text.
   3. Any element with data-community-line gets COMMUNITY.line as its text.
   4. An empty <div data-community-cta></div> becomes the standard quiet community row.
   Pages keep plain HTML links too, so they still work if this file fails to load.
   Sponsor and affiliate links are NOT handled here: they differ per page. */
(function () {
  var COMMUNITY = {
    url: "https://www.skool.com/ai-creator-labs-2150",
    button: "Join my Skool community",
    line: "Want more prompts like these? I post prompts and experiments I don't always put on YouTube in my free community."
  };

  function run() {
    var i, el, slots = document.querySelectorAll("[data-community-cta]");
    for (i = 0; i < slots.length; i++) {
      el = slots[i];
      if (el.children.length) continue;
      el.className += " mm-community";
      el.innerHTML = '<p data-community-line></p><a data-community-button target="_blank" rel="noopener"></a>';
      if (!document.getElementById("mm-community-css")) {
        var st = document.createElement("style"); st.id = "mm-community-css";
        st.textContent = ".mm-community{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-top:14px;padding:4px 22px}" +
          ".mm-community p{margin:0;max-width:52ch;font-size:.85rem;opacity:.8}" +
          ".mm-community a{display:inline-flex;align-items:center;font:700 .85rem/1 Inter,system-ui,sans-serif;padding:9px 13px;border-radius:12px;color:#5ee6ea;border:1.5px solid rgba(0,196,204,.6);text-decoration:none}" +
          ".mm-community a:hover{background:rgba(0,196,204,.12)}";
        document.head.appendChild(st);
      }
    }
    var links = document.querySelectorAll('a[href*="skool.com"],[data-community-button]');
    for (i = 0; i < links.length; i++) if (links[i].tagName === "A") links[i].href = COMMUNITY.url;
    var b = document.querySelectorAll("[data-community-button]");
    for (i = 0; i < b.length; i++) b[i].textContent = COMMUNITY.button;
    var l = document.querySelectorAll("[data-community-line]");
    for (i = 0; i < l.length; i++) l[i].textContent = COMMUNITY.line;
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
})();
